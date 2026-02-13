import { createContext, useContext, useState, ReactNode } from 'react';
import { Activity, Challenge } from '../types';
import { activities as initialActivities, challenges as initialChallenges } from '../data/mockData';

interface DataContextType {
  activities: Activity[];
  challenges: Challenge[];
  approveActivity: (id: string, reviewedBy: string) => void;
  rejectActivity: (id: string, reviewedBy: string, reason: string) => void;
  approveChallenge: (id: string, reviewedBy: string) => void;
  rejectChallenge: (id: string, reviewedBy: string, reason: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);

  const approveActivity = (id: string, reviewedBy: string) => {
    setActivities(prev => prev.map(activity => 
      activity.id === id 
        ? { 
            ...activity, 
            status: 'approved' as const,
            reviewedDate: new Date().toISOString(),
            reviewedBy,
          }
        : activity
    ));
  };

  const rejectActivity = (id: string, reviewedBy: string, reason: string) => {
    setActivities(prev => prev.map(activity => 
      activity.id === id 
        ? { 
            ...activity, 
            status: 'rejected' as const,
            reviewedDate: new Date().toISOString(),
            reviewedBy,
            rejectionReason: reason,
          }
        : activity
    ));
  };

  const approveChallenge = (id: string, reviewedBy: string) => {
    setChallenges(prev => prev.map(challenge => 
      challenge.id === id 
        ? { 
            ...challenge, 
            status: 'approved' as const,
            reviewedDate: new Date().toISOString(),
            reviewedBy,
          }
        : challenge
    ));
  };

  const rejectChallenge = (id: string, reviewedBy: string, reason: string) => {
    setChallenges(prev => prev.map(challenge => 
      challenge.id === id 
        ? { 
            ...challenge, 
            status: 'rejected' as const,
            reviewedDate: new Date().toISOString(),
            reviewedBy,
            rejectionReason: reason,
          }
        : challenge
    ));
  };

  return (
    <DataContext.Provider 
      value={{ 
        activities, 
        challenges, 
        approveActivity, 
        rejectActivity,
        approveChallenge,
        rejectChallenge,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
