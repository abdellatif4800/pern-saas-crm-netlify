export type ReassignRecordType = "lead" | "deal";

export interface ReassignInput {
  recordId: string;
  recordType: ReassignRecordType;
  newUserId: string;
}

export interface ReassignResult {
  success: boolean;
  message: string;
}
