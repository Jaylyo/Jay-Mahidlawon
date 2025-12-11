
import React from 'react';
import { Home, MapPin, ShieldAlert, User, Compass } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // Hide navigation on login page
  if (location.pathname === '/login') return null;

  // Hide navigation for non-tourist roles
  if (user && (user.role === 'admin' || user.role === 'respondent' || user.role === 'staff')) return null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe pt-2 px-6 h-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50 flex justify-between items-start max-w-md mx-auto">
      <NavButton 
        icon={<Home size={24} />} 
        label="Home" 
        active={isActive('/')} 
        onClick={() => navigate('/')} 
      />
      <NavButton 
        icon={<Compass size={24} />} 
        label="Explore" 
        active={isActive('/attractions')} 
        onClick={() => navigate('/attractions')} 
      />
      <div className="-mt-8">
        <button 
            onClick={() => navigate('/emergency')}
            className={`flex flex-col items-center justify-center w-16 h-16 rounded-full shadow-lg transition-transform active:scale-95 ${
                isActive('/emergency') ? 'bg-red-600 ring-4 ring-red-200' : 'bg-brand-500'
            }`}
        >
            <ShieldAlert size={32} className="text-white" />
        </button>
      </div>
      <NavButton 
        icon={<MapPin size={24} />} 
        label="Safety" 
        active={isActive('/safety')} 
        onClick={() => navigate('/safety')} 
      />
      <NavButton 
        icon={<User size={24} />} 
        label="Profile" 
        active={isActive('/profile')} 
        onClick={() => navigate('/profile')} 
      />
    </div>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick} 
    className={`flex flex-col items-center space-y-1 w-12 ${active ? 'text-brand-600' : 'text-gray-400'}`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);
