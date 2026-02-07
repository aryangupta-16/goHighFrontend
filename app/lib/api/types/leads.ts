export type LeadStatus =
  | 'NEW'
  | 'CONTACTED'
  | 'INTERESTED'
  | 'NOT_INTERESTED'
  | 'BOOKED'

export type LeadSource =
  | 'CALL'
  | 'WHATSAPP'
  | 'WEBSITE'
  | 'INSTAGRAM'
  | 'WALK_IN'
  | 'OTHER'

export interface SubmitTravellerLeadDto {
  name: string
  email: string
  phone: string
  offeringId: string
  source: LeadSource
  remarks?: string
  followUpDate?: string // YYYY-MM-DD format
}

export interface SubmitTravellerLeadResponseDto {
  message: string
  leadId: string
}

export interface CreateLeadDto {
  name: string
  phone: string
  email?: string
  trekId?: string
  source: LeadSource
  remarks?: string
  followUpDate?: string // YYYY-MM-DD format
}

export interface UpdateLeadDto {
  name?: string
  phone?: string
  email?: string | null
  trekId?: string | null
  source?: LeadSource
}

export interface UpdateLeadStatusDto {
  status: LeadStatus
}

export interface UpdateLeadRemarksDto {
  remarks: string
}

export interface UpdateLeadFollowUpDto {
  followUpDate: string | null // YYYY-MM-DD format or null to clear
}

export interface Trek {
  id: string
  title: string
  location: string
  difficulty?: string
}

export interface LeadResponseDto {
  id: string
  operatorId: string
  name: string
  phone: string
  email: string | null
  trekId: string | null
  source: LeadSource
  status: LeadStatus
  remarks: string | null
  followUpDate: string | null // ISO date string
  createdAt: string
  updatedAt: string
  trek?: Trek | null
}

export interface TodayFollowUpsResponseDto {
  message: string
  data: LeadResponseDto[]
  count: number
}

export interface GetLeadsParams {
  name?: string
  status?: LeadStatus
  trekId?: string
  source?: LeadSource
  followUpDate?: string // YYYY-MM-DD format
}
