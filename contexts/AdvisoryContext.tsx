import React, { createContext, useContext, useState } from 'react';
import { Advisory } from '../types';

interface AdvisoryContextType {
  advisories: Advisory[];
  addAdvisory: (advisory: Omit<Advisory, 'id' | 'timestamp'>) => void;
  removeAdvisory: (id: string) => void;
}

const AdvisoryContext = createContext<AdvisoryContextType | undefined>(undefined);

const INITIAL_ADVISORIES: Advisory[] = [
  { id: '1', title: 'Heavy Rainfall Warning', severity: 'Medium', message: 'Moderate to heavy rains expected in Metro Cebu. Watch out for street flooding.', timestamp: '2h ago', type: 'Weather' },
  { id: '2', title: 'Traffic Congestion', severity: 'Low', message: 'Heavy traffic reported at SRP due to ongoing construction.', timestamp: '4h ago', type: 'Traffic' },
];

export const AdvisoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [advisories, setAdvisories] = useState<Advisory[]>(INITIAL_ADVISORIES);

  const addAdvisory = (advisoryData: Omit<Advisory, 'id' | 'timestamp'>) => {
    const newAdvisory: Advisory = {
      ...advisoryData,
      id: Date.now().toString(),
      timestamp: 'Just now'
    };
    setAdvisories([newAdvisory, ...advisories]);
  };

  const removeAdvisory = (id: string) => {
    setAdvisories(prev => prev.filter(a => a.id !== id));
  };

  return (
    <AdvisoryContext.Provider value={{ advisories, addAdvisory, removeAdvisory }}>
      {children}
    </AdvisoryContext.Provider>
  );
};

export const useAdvisories = () => {
  const context = useContext(AdvisoryContext);
  if (context === undefined) {
    throw new Error('useAdvisories must be used within an AdvisoryProvider');
  }
  return context;
};
