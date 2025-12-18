
export interface UpgradeParams {
  currentVersion: string;
  targetVersion: string;
  systemId: string;
  landscapeSize: 'Small (Dev/Prd)' | 'Medium (Dev/QaS/Prd)' | 'Large (N+1 Landscape)';
  includeFiori: boolean;
  parallelPayroll: boolean;
  parallelTimeManagement: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  role: string;
  criticality: 'High' | 'Medium' | 'Low';
}

export interface Phase {
  name: string;
  totalDuration: number;
  tasks: Task[];
}

export interface Risk {
  category: string;
  description: string;
  probability: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium' | 'Low';
  mitigation: string;
}

export interface HcmSpecific {
  topic: string; // e.g., Payroll, Time Management, Org Mgmt
  details: string;
  sapNotes: string[];
}

export interface UpgradePlan {
  projectName: string;
  executiveSummary: string;
  phases: Phase[];
  risks: Risk[];
  hcmSpecifics: HcmSpecific[];
}
