export interface Deal {
  id: string;
  name: string;
  value: number;
  stage: string;
  tenantId: string;
  assignedToId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDealInput {
  name: string;
  value: number;
  stage?: string;
}

export interface UpdateDealInput {
  name?: string;
  value?: number;
  stage?: string;
  assignedToId?: string;
}

export interface DealFilters {
  tenantId: string;
  assignedToId?: string;
}
