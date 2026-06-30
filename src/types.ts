export type UserRole = 'applicant' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  organization: string;
  role: UserRole;
  createdAt: string;
}

export type GrantStatus = 
  | 'Draft' 
  | 'Submitted' 
  | 'Under Review' 
  | 'Revision Required' 
  | 'Approved' 
  | 'Rejected';

export interface ReviewHistoryEntry {
  id: string;
  reviewerId: string;
  reviewerName: string;
  previousStatus: GrantStatus;
  newStatus: GrantStatus;
  comment: string;
  createdAt: string;
}

export interface GrantSubmission {
  id: string;
  applicantId: string;
  applicantName: string;
  applicantOrg: string;
  title: string;
  trackId: string;
  description: string;
  budgetRequested: number;
  timelineMonths: number;
  expectedImpact: string;
  technicalArchitecture: string;
  status: GrantStatus;
  createdAt: string;
  updatedAt: string;
  reviews: ReviewHistoryEntry[];
}

export interface GrantTrack {
  id: string;
  title: string;
  description: string;
  maxFunding: number;
  icon: string;
  requirements: string[];
}
