export type Severity = "low" | "medium" | "high";

export interface Cause {
  title: string;
  description: string;
  severity: Severity;
}

export interface Action {
  type: "service" | "replace" | "check" | "urgent";
  title: string;
  description: string;
  priority: "segera" | "minggu ini" | "bulan ini";
}

export interface AffectedComponent {
  name: string;
  status: "kritis" | "perlu perhatian" | "waspada";
  description: string;
}

export interface RiskInsight {
  component: string;
  risk: string;
  consequence: string;
}

export interface DiagnosisResult {
  summary: string;
  causes: Cause[];
  actions: Action[];
  affected_components: AffectedComponent[];
  risk_insights: RiskInsight[];
  overall_severity: Severity | "critical";
}