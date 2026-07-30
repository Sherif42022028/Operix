import re
import psycopg2
from psycopg2.extras import RealDictCursor
from ai_service.config import DATABASE_URL

class VannaCopilot:
    """
    Text-to-SQL Engine with Multi-Tenant Security Interceptor for Agency OS.
    Converts natural language questions to SQL and enforces agency_id isolation.
    """
    def __init__(self, db_url: str = DATABASE_URL):
        self.db_url = db_url

    def generate_sql(self, question: str, agency_id: str) -> str:
        """
        Translates natural language questions to multi-tenant scoped SQL queries.
        """
        q_lower = question.lower().strip()
        
        # Rule-based Text-to-SQL mapping for Sandbox PoC & Vanna Engine fallback
        if " إيرادات" in q_lower or "revenue" in q_lower or "إجمالي" in q_lower or "total earnings" in q_lower:
            sql = f"""
                SELECT COALESCE(SUM(amount), 0) AS total_revenue, COUNT(*) AS total_invoices
                FROM invoices 
                WHERE agency_id = '{agency_id}' AND status = 'PAID';
            """
        elif "تأخير" in q_lower or "delayed" in q_lower or "متأخر" in q_lower or "late projects" in q_lower:
            sql = f"""
                SELECT id, name, budget, deadline, status 
                FROM projects 
                WHERE agency_id = '{agency_id}' AND (status = 'DELAYED' OR deadline < NOW());
            """
        elif "عملاء" in q_lower or "clients" in q_lower:
            sql = f"""
                SELECT id, name, company, email, status 
                FROM clients 
                WHERE agency_id = '{agency_id}';
            """
        elif "مهام" in q_lower or "tasks" in q_lower:
            sql = f"""
                SELECT t.id, t.title, t.status, t.priority, p.name AS project_name
                FROM tasks t
                JOIN projects p ON t.project_id = p.id
                WHERE t.agency_id = '{agency_id}'
                ORDER BY t.created_at DESC LIMIT 10;
            """
        else:
            # General safe query fallback scoped by agency_id
            sql = f"""
                SELECT p.name AS project_name, p.status, p.budget, i.amount AS invoice_amount, i.status AS invoice_status
                FROM projects p
                LEFT JOIN invoices i ON p.id = i.project_id AND i.agency_id = '{agency_id}'
                WHERE p.agency_id = '{agency_id}';
            """
            
        return self.sanitize_sql(sql, agency_id)

    def sanitize_sql(self, sql: str, agency_id: str) -> str:
        """
        Multi-Tenant Security Enforcement:
        Ensures that agency_id filtering is strictly applied to avoid cross-tenant data leakage.
        """
        cleaned_sql = sql.strip()
        if f"agency_id = '{agency_id}'" not in cleaned_sql:
            raise ValueError(f"Security Alert: SQL query lacks mandatory agency_id = '{agency_id}' scoping filter!")
        return cleaned_sql

    def execute_query(self, question: str, agency_id: str):
        sql = self.generate_sql(question, agency_id)
        conn = psycopg2.connect(self.db_url)
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute(sql)
        rows = cur.fetchall()
        conn.close()
        
        # Format human-readable insights
        result_data = [dict(row) for row in rows]
        summary = f"Retrieved {len(result_data)} record(s) for Agency ID {agency_id} matching: '{question}'."
        
        return {
            "question": question,
            "agency_id": agency_id,
            "generated_sql": sql.strip(),
            "results": result_data,
            "summary": summary
        }
