
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAdvisories } from '../contexts/AdvisoryContext';
import { Plus, Trash2, ShieldAlert, Users, Activity, User as UserIcon, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { advisories, addAdvisory, removeAdvisory } = useAdvisories();
  const navigate = useNavigate();

  const [newAdvisory, setNewAdvisory] = useState({
    title: '',
    message: '',
    type: 'Weather' as const,
    severity: 'Low' as const
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAdvisory(newAdvisory);
    setNewAdvisory({ title: '', message: '', type: 'Weather', severity: 'Low' });
    setIsFormOpen(false);
    
    // Show success feedback
    setSuccessMessage('Alert posted successfully! Users will be notified.');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-12">
      {/* Admin Header */}
      <div className="bg-slate-900 text-white p-6 rounded-b-3xl shadow-lg mb-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Admin Console</h1>
            <p className="text-slate-400 text-sm">CebuSafeTour Management</p>
          </div>
          <button 
            onClick={() => navigate('/profile')}
            className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors flex items-center gap-2"
          >
            <span className="text-xs font-bold text-slate-300 hidden sm:block">{user?.name}</span>
            <UserIcon size={20} />
          </button>
        </div>
        
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-800 p-3 rounded-xl">
            <Users className="text-blue-400 mb-2" size={20} />
            <h3 className="text-2xl font-bold">1.2k</h3>
            <p className="text-xs text-slate-400">Active Users</p>
          </div>
          <div className="bg-slate-800 p-3 rounded-xl">
            <ShieldAlert className="text-orange-400 mb-2" size={20} />
            <h3 className="text-2xl font-bold">{advisories.length}</h3>
            <p className="text-xs text-slate-400">Active Alerts</p>
          </div>
          <div className="bg-slate-800 p-3 rounded-xl">
            <Activity className="text-green-400 mb-2" size={20} />
            <h3 className="text-2xl font-bold">98%</h3>
            <p className="text-xs text-slate-400">System Uptime</p>
          </div>
        </div>
      </div>

      <div className="px-4">
        {/* Advisories Management */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">Safety Advisories</h2>
          <button 
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="flex items-center gap-1 text-sm font-bold text-brand-600 bg-white px-3 py-2 rounded-lg shadow-sm border border-slate-200"
          >
            <Plus size={16} /> New Alert
          </button>
        </div>

        {/* Success Feedback */}
        {successMessage && (
            <div className="bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-4 flex items-center animate-fade-in">
                <CheckCircle size={18} className="mr-2" />
                <span className="text-sm font-bold">{successMessage}</span>
            </div>
        )}

        {isFormOpen && (
          <div className="bg-white p-4 rounded-xl shadow-md mb-6 animate-fade-in">
            <h3 className="font-bold text-slate-700 mb-3">Create New Advisory</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input 
                type="text" 
                placeholder="Alert Title (e.g., Flash Flood Warning)" 
                className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                required
                value={newAdvisory.title}
                onChange={e => setNewAdvisory({...newAdvisory, title: e.target.value})}
              />
              <textarea 
                placeholder="Detailed message..." 
                className="w-full border border-slate-200 rounded-lg p-2 text-sm h-24"
                required
                value={newAdvisory.message}
                onChange={e => setNewAdvisory({...newAdvisory, message: e.target.value})}
              />
              <div className="flex gap-2">
                <select 
                  className="flex-1 border border-slate-200 rounded-lg p-2 text-sm bg-white"
                  value={newAdvisory.type}
                  onChange={e => setNewAdvisory({...newAdvisory, type: e.target.value as any})}
                >
                  <option value="Weather">Weather</option>
                  <option value="Security">Security</option>
                  <option value="Traffic">Traffic</option>
                  <option value="Health">Health</option>
                </select>
                <select 
                  className="flex-1 border border-slate-200 rounded-lg p-2 text-sm bg-white"
                  value={newAdvisory.severity}
                  onChange={e => setNewAdvisory({...newAdvisory, severity: e.target.value as any})}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1 py-2 text-slate-500 font-bold text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-slate-900 text-white py-2 rounded-lg font-bold text-sm"
                >
                  Post Alert
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-3">
          {advisories.map(advisory => (
            <div key={advisory.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 relative group">
              <div className="flex justify-between items-start mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  advisory.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                  advisory.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                  advisory.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {advisory.type} • {advisory.severity}
                </span>
                <span className="text-xs text-slate-400">{advisory.timestamp}</span>
              </div>
              <h3 className="font-bold text-slate-800">{advisory.title}</h3>
              <p className="text-sm text-slate-500">{advisory.message}</p>
              
              <button 
                onClick={() => removeAdvisory(advisory.id)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors p-1"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
