
import React, { createContext, useContext, useState } from 'react';
import { Incident } from '../types';

interface IncidentContextType {
  incidents: Incident[];
  addIncident: (incident: Omit<Incident, 'id' | 'timestamp' | 'status'>) => void;
  updateIncidentStatus: (id: string, status: Incident['status']) => void;
}

const IncidentContext = createContext<IncidentContextType | undefined>(undefined);

// Initial mock data for demonstration
const INITIAL_INCIDENTS: Incident[] = [
  { id: '101', type: 'Medical', location: 'Kawasan Falls Entrance', reporter: 'Jane Smith', timestamp: '15 mins ago', status: 'Acknowledged', coordinates: { lat: 9.804, lng: 123.375 } },
  { id: '102', type: 'Accident', location: 'SRP Coastal Road', reporter: 'Mike Tan', timestamp: '1 hour ago', status: 'Resolved', coordinates: { lat: 10.25, lng: 123.88 } },
];

export const IncidentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);

  const addIncident = (incidentData: Omit<Incident, 'id' | 'timestamp' | 'status'>) => {
    const newIncident: Incident = {
      ...incidentData,
      id: Date.now().toString(),
      timestamp: 'Just now',
      status: 'Pending'
    };
    // Add new incidents to the top of the list
    setIncidents(prev => [newIncident, ...prev]);
  };

  const updateIncidentStatus = (id: string, status: Incident['status']) => {
    setIncidents(prev => prev.map(inc => 
      inc.id === id ? { ...inc, status } : inc
    ));
  };

  return (
    <IncidentContext.Provider value={{ incidents, addIncident, updateIncidentStatus }}>
      {children}
    </IncidentContext.Provider>
  );
};

export const useIncidents = () => {
  const context = useContext(IncidentContext);
  if (context === undefined) {
    throw new Error('useIncidents must be used within an IncidentProvider');
  }
  return context;
};
