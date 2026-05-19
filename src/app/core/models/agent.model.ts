export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: AgentCategory;
  available: boolean;
  badge?: string;
}

export type AgentCategory = 'writing' | 'research' | 'coding' | 'analysis';