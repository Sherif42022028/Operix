export type UserRole = "OWNER" | "ADMIN" | "MANAGER" | "TEAM" | "ACCOUNTANT" | "CLIENT";

export interface Agency {
  id: string;
  name: string;
  domain: string;
  plan: "STARTER" | "GROWTH" | "SCALE";
}

export interface Project {
  id: string;
  name: string;
  client_name: string;
  budget: number;
  deadline: string;
  status: "PLANNING" | "ACTIVE" | "DELAYED" | "COMPLETED";
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  value: number;
  status: "NEW" | "CONTACTED" | "PROPOSAL" | "WON" | "LOST";
}

export interface CopilotQueryResult {
  question: string;
  agency_id: string;
  generated_sql: string;
  results: Record<string, unknown>[];
  summary: string;
}
