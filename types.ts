
export interface Attraction {
  id: string;
  name: string;
  category: 'Nature' | 'Historical' | 'Beach' | 'Urban';
  image: string;
  description: string;
  location: string;
  rating: number;
  latitude: number;
  longitude: number;
  safetyLevel: 'Safe' | 'Caution' | 'High Risk';
}

export interface EmergencyContact {
  id: string;
  name: string;
  type: 'Police' | 'Medical' | 'Fire' | 'CoastGuard';
  phone: string;
  location: string;
  distance?: string; // Calculated at runtime
}

export interface Advisory {
  id: string;
  title: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  message: string;
  timestamp: string;
  type: 'Weather' | 'Traffic' | 'Health' | 'Security';
}

export type UserRole = 'tourist' | 'admin' | 'respondent' | 'staff';

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  emergencyContact: string;
  bloodType: string;
  medications: string;
  status?: 'Active' | 'Suspended';
  agency?: string;
  unit?: string;
}

export interface Incident {
  id: string;
  type: 'SOS' | 'Medical' | 'Accident';
  location: string;
  reporter: string;
  timestamp: string;
  status: 'Pending' | 'Acknowledged' | 'Resolved';
  coordinates: { lat: number, lng: number };
}

export interface WeatherForecast {
  date: string;
  dayName: string;
  temp: number;
  condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Stormy';
  windSpeed: number;
  humidity: number;
}
