import type { CaseStage, EvidenceChecklist, IncidentDetails } from "./types";

export function generateSummary(incident: IncidentDetails): string {
  const dateStr = incident.dateTime ? new Date(incident.dateTime).toLocaleDateString() : "(not provided)";
  const timeStr = incident.dateTime ? new Date(incident.dateTime).toLocaleTimeString() : "(not provided)";
  const amountStr = incident.amount ? `₹${incident.amount}` : "(not provided)";
  const channelStr = incident.channel ? incident.channel.toUpperCase() : "(not provided)";
  
  return `On ${dateStr} at approximately ${timeStr}, an unauthorized ${channelStr} transaction of ${amountStr} was made from the user's account. ` +
    `The transaction ID reported is ${incident.transactionId || "(not provided)"}. ` +
    `The suspect's identifier (UPI/Phone) is ${incident.suspectIdentifier || "(not provided)"}. ` +
    `The involved bank or service provider is ${incident.bankOrProvider || "(not provided)"}.`;
}

export function calculateReadiness(incident: IncidentDetails, evidence: EvidenceChecklist): number {
  let filledCount = 0;
  let totalRequiredCount = 0;

  // Incident fields check
  const incidentFields = [
    incident.dateTime,
    incident.amount,
    incident.channel,
    incident.transactionId,
    incident.suspectIdentifier,
    incident.bankOrProvider
  ];
  
  for (const field of incidentFields) {
    totalRequiredCount++;
    if (field !== null && field !== "") {
      filledCount++;
    }
  }

  // Evidence fields check
  const evidenceFields = Object.values(evidence);
  for (const field of evidenceFields) {
    totalRequiredCount++;
    if (field) {
      filledCount++;
    }
  }

  if (totalRequiredCount === 0) return 0;
  return Math.round((filledCount / totalRequiredCount) * 100);
}

export function generateAckNumber(): string {
  const randomAlphanumeric = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `NCRP-26-${randomAlphanumeric}`;
}

const STAGES: CaseStage[] = [
  "submitted",
  "received",
  "reviewed",
  "assigned",
  "investigation",
  "resolution"
];

export function advanceStage(current: CaseStage): CaseStage {
  const currentIndex = STAGES.indexOf(current);
  if (currentIndex === -1 || currentIndex === STAGES.length - 1) {
    return current;
  }
  return STAGES[currentIndex + 1];
}
