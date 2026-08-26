import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { IncidentDetails, EvidenceChecklist, CaseState, TriageCategory } from './types';
import { generateAckNumber } from './logic';

interface AppState {
  incident: IncidentDetails;
  setIncident: React.Dispatch<React.SetStateAction<IncidentDetails>>;
  evidence: EvidenceChecklist;
  setEvidence: React.Dispatch<React.SetStateAction<EvidenceChecklist>>;
  caseState: CaseState | null;
  setCaseState: React.Dispatch<React.SetStateAction<CaseState | null>>;
  submitCase: () => void;
}

const defaultIncident: IncidentDetails = {
  category: 'not_sure' as TriageCategory,
  dateTime: '',
  amount: null,
  channel: null,
  transactionId: '',
  suspectIdentifier: '',
  bankOrProvider: ''
};

const defaultEvidence: EvidenceChecklist = {
  transactionScreenshot: false,
  bankSms: false,
  upiReceipt: false,
  conversationScreenshot: false,
  suspectUpiId: false
};

const AppStateContext = createContext<AppState | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [incident, setIncident] = useState<IncidentDetails>(defaultIncident);
  const [evidence, setEvidence] = useState<EvidenceChecklist>(defaultEvidence);
  const [caseState, setCaseState] = useState<CaseState | null>(null);

  const submitCase = () => {
    if (!caseState) {
      setCaseState({
        acknowledgementNumber: generateAckNumber(),
        currentStage: 'submitted',
        stageHistory: [{ stage: 'submitted', timestamp: new Date().toISOString() }]
      });
    }
  };

  return (
    <AppStateContext.Provider
      value={{
        incident,
        setIncident,
        evidence,
        setEvidence,
        caseState,
        setCaseState,
        submitCase
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = (): AppState => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
