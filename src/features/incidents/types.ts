export const incidentStatuses = ['open', 'investigating', 'blocked', 'resolved'] as const;
export const incidentSeverities = ['low', 'medium', 'high', 'critical'] as const;
export const incidentTeams = ['mobile', 'backend', 'mid-tier', 'creative', 'infra'] as const;

export type IncidentStatus = (typeof incidentStatuses)[number];
export type IncidentSeverity = (typeof incidentSeverities)[number];
export type IncidentTeam = (typeof incidentTeams)[number];
export type IncidentSource = 'internal' | 'third-party';

export type IncidentActivity = {
  actor: string;
  at: string;
  id: string;
  label: string;
  note: string;
};

export type Incident = {
  activity: IncidentActivity[];
  createdAt: string;
  id: string;
  impact: string;
  owner: string;
  releaseTag: string;
  severity: IncidentSeverity;
  source: IncidentSource;
  status: IncidentStatus;
  summary: string;
  team: IncidentTeam;
  title: string;
  updatedAt: string;
};
