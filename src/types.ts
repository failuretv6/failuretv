export type UserRole = 'freelancer' | 'client' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  bio?: string;
  skills: string[];
  rating: number;
  createdAt: number;
  avatarUrl?: string;
  verified: boolean;
  whatsapp?: string;
}

export type JobStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: number;
  category: string;
  postedBy: string; // userId
  status: JobStatus;
  createdAt: number;
  clientName?: string;
}

export type ProposalStatus = 'pending' | 'accepted' | 'rejected';

export interface Proposal {
  id: string;
  jobId: string;
  freelancerId: string;
  freelancerName?: string;
  bidAmount: number;
  coverLetter: string;
  status: ProposalStatus;
  createdAt: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: string;
  updatedAt: number;
}
