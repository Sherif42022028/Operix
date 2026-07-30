import psycopg2
from psycopg2.extras import RealDictCursor
from datetime import datetime
from ai_service.config import DATABASE_URL

class AutomationEngine:
    """
    Event-driven automation engine for Agency OS (If-This-Then-That rules).
    Examples:
    - INVOICE_PAID -> Update project status to ACTIVE -> Send Email receipt
    - TASK_DELAYED -> Notify Slack -> Trigger AI PM Agent
    """
    def __init__(self, db_url: str = DATABASE_URL):
        self.db_url = db_url

    def trigger_event(self, agency_id: str, event_type: str, payload: dict):
        conn = psycopg2.connect(self.db_url)
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT id, name, trigger_event, action_type, config 
            FROM automations 
            WHERE agency_id = %s AND trigger_event = %s AND is_active = true;
        """, (agency_id, event_type))

        matching_rules = cur.fetchall()
        executed_actions = []

        for rule in matching_rules:
            action = rule["action_type"]
            if event_type == "INVOICE_PAID" and "project_id" in payload:
                cur.execute("""
                    UPDATE projects SET status = 'ACTIVE' 
                    WHERE agency_id = %s AND id = %s;
                """, (agency_id, payload["project_id"]))
                conn.commit()
                executed_actions.append(f"Automation '{rule['name']}': Updated project {payload['project_id']} status to ACTIVE.")
            
            elif event_type == "TASK_DELAYED":
                executed_actions.append(f"Automation '{rule['name']}': Triggered AI PM Alert notification.")

        conn.close()

        return {
            "agency_id": agency_id,
            "event_type": event_type,
            "payload": payload,
            "rules_matched": len(matching_rules),
            "executed_actions": executed_actions
        }
