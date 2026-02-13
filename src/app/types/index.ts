export interface User {
  id: string;
  name: string;
  avatar: string;
  points: number;
  level: number;
  badges: Badge[];
  joinedDate: string;
  bio?: string;
}

export type ValidationStatus = 'pending' | 'approved' | 'rejected';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedDate: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  points: number;
  participants: number;
  maxParticipants: number;
  date: string;
  time: string;
  location: string;
  organizer: string;
  organizerId: string;
  imageUrl?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  status: ValidationStatus;
  submittedDate: string;
  reviewedDate?: string;
  reviewedBy?: string;
  rejectionReason?: string;
}

export type ActivityCategory = 
  | 'sport' 
  | 'culture' 
  | 'cuisine' 
  | 'jeux' 
  | 'social' 
  | 'créatif' 
  | 'apprentissage';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  type: 'daily' | 'weekly' | 'monthly' | 'special';
  progress: number;
  target: number;
  deadline: string;
  completed: boolean;
  category: ActivityCategory;
  createdBy: string;
  creatorId: string;
  status: ValidationStatus;
  submittedDate: string;
  reviewedDate?: string;
  reviewedBy?: string;
  rejectionReason?: string;
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  points: number;
  weeklyPoints: number;
  monthlyPoints: number;
}