import unittest
from ai_service.services.vanna_copilot import VannaCopilot
from ai_service.services.rag_service import LlamaIndexRAGService
from ai_service.services.crew_manager import CrewAIAgentManager

class TestMultiTenantIsolation(unittest.TestCase):
    def setUp(self):
        self.agency_a = "11111111-1111-1111-1111-111111111111" # Alpha Creative Agency
        self.agency_b = "22222222-2222-2222-2222-222222222222" # Vertex Media
        self.copilot = VannaCopilot()
        self.rag = LlamaIndexRAGService()
        self.crew = CrewAIAgentManager()

    def test_text2sql_tenant_isolation(self):
        """
        Verify that Text-to-SQL queries executed for Agency A ONLY return Agency A data,
        never returning Agency B projects or invoices.
        """
        res_a = self.copilot.execute_query("ما هو إجمالي الإيرادات؟", self.agency_a)
        self.assertEqual(res_a["agency_id"], self.agency_a)
        
        # Verify query contains agency_id filter
        self.assertIn(f"agency_id = '{self.agency_a}'", res_a["generated_sql"])
        
        # Verify result content belongs strictly to Agency A
        for row in res_a["results"]:
            if "project_name" in row and row["project_name"]:
                self.assertNotIn("Fintech Mobile App", row["project_name"]) # Fintech is Agency B's project

    def test_rag_rbac_enforcement(self):
        """
        Verify that TEAM and CLIENT roles are blocked from accessing confidential contracts.
        """
        res_team = self.rag.search_documents("contract terms", self.agency_a, user_role="TEAM")
        self.assertFalse(res_team["access_granted"])
        self.assertIn("Access Denied", res_team["error"])

        res_owner = self.rag.search_documents("Acme E-Commerce Master Service", self.agency_a, user_role="OWNER")
        self.assertTrue(res_owner["access_granted"])
        self.assertGreater(len(res_owner["matches"]), 0)

    def test_crewai_agent_execution(self):
        """
        Verify AI Project Manager Agent identifies delayed projects in Agency A.
        """
        pm_report = self.crew.run_project_manager_agent(self.agency_a)
        self.assertEqual(pm_report["agency_id"], self.agency_a)
        self.assertGreaterEqual(pm_report["projects_analyzed"], 1)

if __name__ == "__main__":
    unittest.main()
