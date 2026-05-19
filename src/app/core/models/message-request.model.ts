export type ContentType = 'email' | 'message' | 'custom';
export type Recipient  = 'client' | 'company' | 'teacher' | 'friend' | 'support' | 'other';
export type Tone       = 'formal' | 'informal' | 'professional' | 'friendly' | 'persuasive' | 'warm';

export interface WritingRequest {
  contentType: ContentType;
  recipient: Recipient;
  tone: Tone;
  objective: string;
}

export interface WritingResponse {
  result: string;
  tokensUsed?: number;
}