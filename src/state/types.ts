export type TriageCategory =
  | "money_taken"
  | "scammed"
  | "hacked"
  | "impersonation"
  | "harassment"
  | "suspicious_site"
  | "not_sure";

export interface IncidentDetails {
  category: TriageCategory;
  dateTime: string;
  amount: number | null;
  channel: "upi" | "bank" | "card" | "wallet" | "other" | null;
  transactionId: string;
  suspectIdentifier: string;
  bankOrProvider: string;
}

export interface EvidenceChecklist {
  transactionScreenshot: boolean;
  bankSms: boolean;
  upiReceipt: boolean;
  conversationScreenshot: boolean;
  suspectUpiId: boolean;
}

export type CaseStage =
  | "submitted"
  | "received"
  | "reviewed"
  | "assigned"
  | "investigation"
  | "resolution";

export interface CaseState {
  acknowledgementNumber: string;
  currentStage: CaseStage;
  stageHistory: { stage: CaseStage; timestamp: string }[];
}
