import psycopg2
from datetime import datetime, timedelta

DB_URL = "postgresql://neondb_owner:npg_SI7VAmoqTa1y@ep-silent-truth-axbcnnni-pooler.c-4.us-east-2.aws.neon.tech/neondb?sslmode=require"

def seed_database():
    print("Connecting to Neon PostgreSQL...")
    conn = psycopg2.connect(DB_URL)
    cur = conn.cursor()

    # Read and apply schema.sql
    with open("database/schema.sql", "r", encoding="utf-8") as f:
        schema_sql = f.read()
    
    print("Executing schema DDL...")
    cur.execute(schema_sql)
    conn.commit()

    # Clear existing data safely
    tables = ["automations", "meeting_transcripts", "document_embeddings", "contracts", "invoices", "tasks", "projects", "leads", "clients", "users", "agencies"]
    for t in tables:
        cur.execute(f"TRUNCATE TABLE {t} CASCADE;")
    conn.commit()

    print("Seeding multi-tenant test data...")

    # Valid 36-char UUIDs
    agency_a_id = "11111111-1111-1111-1111-111111111111"
    agency_b_id = "22222222-2222-2222-2222-222222222222"

    # 1. Agencies
    cur.execute("""
        INSERT INTO agencies (id, name, domain, plan) VALUES
        (%s, 'Alpha Creative Agency', 'alphacreative.io', 'SCALE'),
        (%s, 'Vertex Media Tech', 'vertexmedia.com', 'GROWTH');
    """, (agency_a_id, agency_b_id))

    # 2. Users
    user_a_owner = "a1111111-1111-1111-1111-111111111111"
    user_a_pm = "a2222222-2222-2222-2222-222222222222"
    user_b_owner = "b1111111-1111-1111-1111-111111111111"

    cur.execute("""
        INSERT INTO users (id, agency_id, name, email, password_hash, role) VALUES
        (%s, %s, 'Kareem Mansour', 'kareem@alphacreative.io', 'pbkdf2_hashed_pass', 'OWNER'),
        (%s, %s, 'Sarah Jenkins', 'sarah@alphacreative.io', 'pbkdf2_hashed_pass', 'MANAGER'),
        (%s, %s, 'Omar Farooq', 'omar@vertexmedia.com', 'pbkdf2_hashed_pass', 'OWNER');
    """, (user_a_owner, agency_a_id, user_a_pm, agency_a_id, user_b_owner, agency_b_id))

    # 3. Clients
    client_a1 = "c1111111-1111-1111-1111-111111111111"
    client_a2 = "c2222222-2222-2222-2222-222222222222"
    client_b1 = "c3333333-3333-3333-3333-333333333333"

    cur.execute("""
        INSERT INTO clients (id, agency_id, name, company, email, phone) VALUES
        (%s, %s, 'John Miller', 'Acme E-Commerce', 'john@acme.com', '+1-555-0192'),
        (%s, %s, 'Elena Rostova', 'Luxuria Perfumes', 'elena@luxuria.fr', '+33-1-4268'),
        (%s, %s, 'David Chen', 'Fintech Dynamics', 'david@fintechdyn.com', '+1-555-8831');
    """, (client_a1, agency_a_id, client_a2, agency_a_id, client_b1, agency_b_id))

    # 4. Leads
    cur.execute("""
        INSERT INTO leads (agency_id, name, company, email, value, status, owner_id) VALUES
        (%s, 'Michael Scott', 'Dunder Mifflin', 'mscott@dundermifflin.com', 25000.00, 'PROPOSAL_SENT', %s),
        (%s, 'Bruce Wayne', 'Wayne Enterprises', 'bruce@wayne.com', 120000.00, 'NEW', %s),
        (%s, 'Tony Stark', 'Stark Industries', 'tony@stark.com', 85000.00, 'WON', %s);
    """, (agency_a_id, user_a_owner, agency_a_id, user_a_owner, agency_b_id, user_b_owner))

    # 5. Projects
    project_a1 = "99999999-1111-1111-1111-111111111111"
    project_a2 = "99999999-2222-2222-2222-222222222222"
    project_b1 = "99999999-3333-3333-3333-333333333333"

    now = datetime.now()
    cur.execute("""
        INSERT INTO projects (id, agency_id, client_id, name, description, status, budget, deadline, pm_id) VALUES
        (%s, %s, %s, 'Acme Website Redesign', 'Complete Next.js redesign & Shopify integration', 'DELAYED', 35000.00, %s, %s),
        (%s, %s, %s, 'Luxuria Luxury Rebrand', 'Brand identity, 3D bottle modeling & luxury UX', 'ACTIVE', 50000.00, %s, %s),
        (%s, %s, %s, 'Fintech Mobile App', 'React Native mobile banking application', 'COMPLETED', 65000.00, %s, %s);
    """, (
        project_a1, agency_a_id, client_a1, now - timedelta(days=2), user_a_pm,
        project_a2, agency_a_id, client_a2, now + timedelta(days=30), user_a_pm,
        project_b1, agency_b_id, client_b1, now - timedelta(days=10), user_b_owner
    ))

    # 6. Tasks
    cur.execute("""
        INSERT INTO tasks (agency_id, project_id, title, description, status, priority, assignee_id, due_date, estimated_hours, actual_hours) VALUES
        (%s, %s, 'Finalize Checkout Flow UX', 'Fix cart calculation & Stripe payment modal', 'IN_PROGRESS', 'URGENT', %s, %s, 16.0, 22.0),
        (%s, %s, 'Mobile Responsiveness QA', 'Audit grid on iPhone 15 & iPad Pro', 'TODO', 'HIGH', %s, %s, 8.0, 0.0),
        (%s, %s, '3D Perfume Bottle Shader', 'Blender glass refraction shader setup', 'DONE', 'MEDIUM', %s, %s, 24.0, 20.0);
    """, (
        agency_a_id, project_a1, user_a_pm, now - timedelta(days=3),
        agency_a_id, project_a1, user_a_pm, now + timedelta(days=2),
        agency_a_id, project_a2, user_a_pm, now - timedelta(days=5)
    ))

    # 7. Invoices
    cur.execute("""
        INSERT INTO invoices (agency_id, client_id, project_id, invoice_number, amount, tax, status, due_date, paid_at) VALUES
        (%s, %s, %s, 'INV-2026-001', 15000.00, 2100.00, 'PAID', %s, %s),
        (%s, %s, %s, 'INV-2026-002', 20000.00, 2800.00, 'OVERDUE', %s, NULL),
        (%s, %s, %s, 'INV-VRTX-101', 30000.00, 0.00, 'PAID', %s, %s);
    """, (
        agency_a_id, client_a1, project_a1, now - timedelta(days=15), now - timedelta(days=10),
        agency_a_id, client_a2, project_a2, now - timedelta(days=5),
        agency_b_id, client_b1, project_b1, now - timedelta(days=20), now - timedelta(days=18)
    ))

    # 8. Contracts
    cur.execute("""
        INSERT INTO contracts (agency_id, client_id, title, content, status, value, signed_at) VALUES
        (%s, %s, 'Acme E-Commerce Master Service Agreement', 'This agreement governs web development services for Acme Inc including SLA guarantees and 30-day bug fix warranty.', 'SIGNED', 35000.00, %s),
        (%s, %s, 'Fintech Mobile App Contract', 'Development of iOS/Android fintech application with strict zero data retention clauses.', 'SIGNED', 65000.00, %s);
    """, (
        agency_a_id, client_a1, now - timedelta(days=45),
        agency_b_id, client_b1, now - timedelta(days=60)
    ))

    # 9. Meeting Transcripts
    cur.execute("""
        INSERT INTO meeting_transcripts (agency_id, project_id, title, transcript_text, summary, action_items) VALUES
        (%s, %s, 'Acme Sprint 4 Review', 'John Miller requested delaying launch date by 1 week due to backend API migration. Kareem confirmed checkout fixes will be ready by Friday.', 'Client requested launch adjustment. Team committed to checkout fix by Friday.', '[{"owner": "Sarah", "task": "Update Checkout UX", "due": "Friday"}]'),
        (%s, %s, 'Vertex Fintech Kickoff', 'David Chen highlighted security compliance requirements for banking app.', 'Kickoff meeting completed with security compliance focus.', '[]');
    """, (
        agency_a_id, project_a1,
        agency_b_id, project_b1
    ))

    # 10. Automations
    cur.execute("""
        INSERT INTO automations (agency_id, name, trigger_event, action_type, config, is_active) VALUES
        (%s, 'Auto-Notify Client on Invoice Paid', 'INVOICE_PAID', 'SEND_NOTIFICATION', '{"channel": "EMAIL", "template": "INVOICE_RECEIPT"}', true),
        (%s, 'AI PM Task Delay Warning', 'TASK_DELAYED', 'TRIGGER_AI_AGENT', '{"agent": "CrewAI_PM", "channel": "SLACK"}', true);
    """, (agency_a_id, agency_a_id))

    conn.commit()
    conn.close()
    print("Database seeding completed successfully!")

if __name__ == "__main__":
    seed_database()
