export interface PhishingTemplate {
  subject: string;
  body: string;
  scenario: string;
  difficulty: 'Low' | 'Medium' | 'High';
}

export enum ScenarioType {
  URGENT_ACTION = 'Urgent Action Required',
  ACCOUNT_VERIFICATION = 'Account Verification',
  INTERNAL_MEMO = 'Internal HR Memo',
  PRIZE_WINNER = 'Prize/Gift',
  SECURITY_ALERT = 'Security Alert',
}

export interface GenerationRequest {
  targetEmail: string;
  senderName: string;
  scenarioType: ScenarioType;
  customContext?: string;
}
