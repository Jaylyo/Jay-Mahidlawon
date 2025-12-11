
import React, { useState, useEffect } from 'react';
import { User, Heart, Settings, LogOut, Save, ArrowLeft, Shield, Briefcase, BadgeCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const ProfilePage: React.FC = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    
    // Local state for editing form, initialized with context data
    const [editData, setEditData] = useState({
        name: '',
        email: '',
        bloodType: '',
        emergencyContact: '',
        agency: '',
        unit: ''
    });

    useEffect(() => {
        if (user) {
            setEditData({
                name: user.name,
                email: user.email,
                bloodType: user.bloodType || 'Not Set',
                emergencyContact: user.emergencyContact || '',
                agency: user.agency || '',
                unit: user.unit || ''
            });
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleBack = () => {
        if (user?.role === 'admin') navigate('/admin');
        else if (user?.role === 'respondent') navigate('/respondent');
        else if (user?.role === 'staff') navigate('/staff');
        else navigate(-1);
    };

    if (!user) return null;

    const isTourist = user.role === 'tourist';

    return (
        <div className="pb-24 pt-6 px-4 min-h-screen bg-slate-50">
            <header className="mb-8 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    {!isTourist && (
                        <button onClick={handleBack} className="p-2 -ml-2 rounded-full hover:bg-slate-200">
                            <ArrowLeft size={20} className="text-slate-700" />
                        </button>
                    )}
                    <h1 className="text-2xl font-bold text-slate-900">
                        {user.role === 'admin' ? 'Admin Profile' : 
                         user.role === 'respondent' ? 'Responder Profile' : 
                         user.role === 'staff' ? 'Staff Profile' : 'Profile'}
                    </h1>
                </div>
                <button onClick={() => setIsEditing(!isEditing)} className="text-brand-600 font-medium text-sm">
                    {isEditing ? 'Cancel' : 'Edit'}
                </button>
            </header>

            <div className="flex flex-col items-center mb-8">
                <div className={`w-24 h-24 rounded-full mb-3 overflow-hidden border-4 shadow-lg ${
                    user.role === 'admin' ? 'border-slate-800' : 
                    user.role === 'respondent' ? 'border-red-600' : 
                    user.role === 'staff' ? 'border-brand-600' :
                    'border-white'
                }`}>
                    <img src={`https://ui-avatars.com/api/?name=${user.name}&background=${
                        user.role === 'respondent' ? 'dc2626' : 
                        user.role === 'admin' ? '1e293b' : 
                        user.role === 'staff' ? '0284c7' : '0ea5e9'
                    }&color=fff`} alt="Profile" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        user.role === 'admin' ? 'bg-slate-200 text-slate-700' :
                        user.role === 'respondent' ? 'bg-red-100 text-red-700' :
                        user.role === 'staff' ? 'bg-brand-100 text-brand-700' :
                        'bg-blue-100 text-blue-700'
                    }`}>
                        {user.role}
                    </span>
                    {user.status && (
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                            {user.status}
                        </span>
                    )}
                </div>
                <p className="text-slate-500 text-sm mt-1">{user.email}</p>
            </div>

            {/* Role Specific Info Card */}
            {!isTourist && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
                    <h3 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                        <Briefcase size={18} /> Official Information
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Agency / Department</label>
                            <p className="text-slate-700 font-medium">{editData.agency || 'Not Assigned'}</p>
                        </div>
                        {user.role === 'respondent' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Unit ID</label>
                                <p className="text-slate-700 font-medium flex items-center gap-2">
                                    <BadgeCheck size={16} className="text-brand-500" />
                                    {editData.unit || 'Unassigned'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Medical ID - Only for Tourist or Respondent (personal safety) */}
            {(isTourist || user.role === 'respondent') && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
                    <h3 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                        <Shield size={18} /> Medical ID
                    </h3>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                            {isEditing ? (
                                <input type="text" value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} className="w-full border-b border-brand-500 py-1 focus:outline-none" />
                            ) : (
                                <p className="text-slate-700 font-medium">{editData.name}</p>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Blood Type</label>
                                {isEditing ? (
                                    <input type="text" value={editData.bloodType} onChange={e => setEditData({...editData, bloodType: e.target.value})} className="w-full border-b border-brand-500 py-1 focus:outline-none" />
                                ) : (
                                    <p className="text-slate-700 font-medium">{editData.bloodType}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Emergency #</label>
                                 {isEditing ? (
                                    <input type="text" value={editData.emergencyContact} onChange={e => setEditData({...editData, emergencyContact: e.target.value})} className="w-full border-b border-brand-500 py-1 focus:outline-none" />
                                ) : (
                                    <p className="text-slate-700 font-medium">{editData.emergencyContact}</p>
                                )}
                            </div>
                        </div>
                    </div>
                    {isEditing && (
                        <button onClick={() => setIsEditing(false)} className="w-full mt-6 bg-brand-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                            <Save size={18} /> Save Changes
                        </button>
                    )}
                </div>
            )}

            <div className="space-y-2">
                {isTourist && (
                    <MenuItem 
                        icon={<Heart size={20} />} 
                        label="Favorites" 
                        onClick={() => navigate('/favorites')}
                    />
                )}
                <MenuItem icon={<Settings size={20} />} label="App Settings" />
                <MenuItem 
                    icon={<LogOut size={20} />} 
                    label="Log Out" 
                    className="text-red-600" 
                    onClick={handleLogout}
                />
            </div>
            
            <p className="text-center text-xs text-slate-300 mt-8">CebuSafeTour v1.3.0</p>
        </div>
    );
};

const MenuItem: React.FC<{icon: React.ReactNode, label: string, className?: string, onClick?: () => void}> = ({ icon, label, className = "text-slate-700", onClick }) => (
    <button onClick={onClick} className={`w-full bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3 active:bg-slate-50 transition-colors ${className}`}>
        {icon}
        <span className="font-medium">{label}</span>
    </button>
);
