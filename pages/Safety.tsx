import React, { useState, useEffect } from 'react';
import { CloudRain, Wind, AlertOctagon, Send, Bot, Info, Bell, Sun, Cloud, CloudLightning, Droplets } from 'lucide-react';
import { chatWithSafetyBot, getSafetyAdvisory } from '../services/geminiService';
import { useAdvisories } from '../contexts/AdvisoryContext';
import { getWeatherForecast } from '../services/weatherService';
import { WeatherForecast } from '../types';

export const SafetyPage: React.FC = () => {
  const [chatQuery, setChatQuery] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const [dailyAdvisory, setDailyAdvisory] = useState('');
  const [forecast, setForecast] = useState<WeatherForecast[]>([]);
  
  // Use global advisories context
  const { advisories } = useAdvisories();
  
  // Notification Preferences State
  const [notifications, setNotifications] = useState(() => {
    try {
        const saved = localStorage.getItem('cebu_safe_tour_notifs');
        return saved ? JSON.parse(saved) : { weather: true, security: true, traffic: false };
    } catch {
        return { weather: true, security: true, traffic: false };
    }
  });

  useEffect(() => {
    localStorage.setItem('cebu_safe_tour_notifs', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    const loadData = async () => {
        // 1. Get Weather
        const weatherData = getWeatherForecast();
        setForecast(weatherData);

        // 2. Get AI Advisory based on today's weather
        const todayWeather = weatherData[0];
        const conditionString = `${todayWeather.condition}, ${todayWeather.temp}°C`;
        const text = await getSafetyAdvisory("Cebu City", conditionString);
        setDailyAdvisory(text);
    };
    loadData();
  }, []);

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuery.trim()) return;
    
    setIsChatting(true);
    setChatResponse(''); // clear previous
    const response = await chatWithSafetyBot(chatQuery);
    setChatResponse(response);
    setIsChatting(false);
  };

  const toggleNotify = (key: 'weather' | 'security' | 'traffic') => {
    setNotifications((prev: any) => ({ ...prev, [key]: !prev[key] }));
  };

  const getWeatherIcon = (condition: string, size: number = 24, className: string = "") => {
    switch (condition) {
        case 'Sunny': return <Sun size={size} className={className} />;
        case 'Rainy': return <CloudRain size={size} className={className} />;
        case 'Stormy': return <CloudLightning size={size} className={className} />;
        default: return <Cloud size={size} className={className} />;
    }
  };

  const today = forecast.length > 0 ? forecast[0] : null;

  return (
    <div className="pb-24 pt-6 px-4 min-h-screen bg-slate-50">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Safety Center</h1>
        <p className="text-slate-500 text-sm">Real-time updates & advisories</p>
      </header>

      {/* Weather Widget */}
      {today && (
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-6 text-white shadow-lg shadow-blue-200 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
            
            <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                    <p className="text-blue-100 font-bold uppercase tracking-wider text-xs mb-1">{today.dayName}, {today.date}</p>
                    <h2 className="text-5xl font-bold mb-1">{today.temp}°</h2>
                    <p className="text-blue-50 font-medium text-lg flex items-center gap-2">
                        {today.condition} in Cebu City
                    </p>
                </div>
                {getWeatherIcon(today.condition, 64, "text-blue-100 drop-shadow-lg")}
            </div>
            
            <div className="flex space-x-6 text-sm font-medium text-blue-50 border-t border-white/20 pt-4 relative z-10">
                <div className="flex items-center"><Wind size={18} className="mr-2 opacity-70"/> {today.windSpeed} km/h</div>
                <div className="flex items-center"><Droplets size={18} className="mr-2 opacity-70"/> {today.humidity}%</div>
            </div>

            {/* Forecast Row */}
            <div className="mt-6 flex justify-between gap-2">
                {forecast.slice(1, 4).map((day, idx) => (
                    <div key={idx} className="flex-1 bg-white/10 backdrop-blur-sm rounded-xl p-3 flex flex-col items-center text-center">
                        <span className="text-xs text-blue-100 mb-1 font-medium">{day.dayName.slice(0, 3)}</span>
                        {getWeatherIcon(day.condition, 24, "text-white mb-1")}
                        <span className="text-sm font-bold">{day.temp}°</span>
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* AI Advisory */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm mb-6">
        <div className="flex items-center gap-2 mb-2">
            <Bot size={20} className="text-purple-600" />
            <h3 className="font-bold text-slate-800">AI Daily Briefing</h3>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed italic">
            "{dailyAdvisory || 'Loading daily safety briefing based on weather conditions...'}"
        </p>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm mb-6">
        <div className="flex items-center gap-2 mb-4">
            <Bell size={20} className="text-brand-600" />
            <h3 className="font-bold text-slate-800">Alert Preferences</h3>
        </div>
        <div className="space-y-4">
            <ToggleRow 
                label="Weather Alerts" 
                desc="Typhoons, rainfall, heat index"
                active={notifications.weather} 
                onClick={() => toggleNotify('weather')} 
            />
            <ToggleRow 
                label="Security Alerts" 
                desc="Crime, public disturbance"
                active={notifications.security} 
                onClick={() => toggleNotify('security')} 
            />
            <ToggleRow 
                label="Traffic Updates" 
                desc="Road blocks, heavy congestion"
                active={notifications.traffic} 
                onClick={() => toggleNotify('traffic')} 
            />
        </div>
      </div>

      {/* Official Alerts */}
      <h3 className="font-bold text-slate-900 mb-3">Official Alerts</h3>
      <div className="space-y-3 mb-8">
        {advisories.length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-4">No active advisories.</p>
        ) : (
          advisories.map(advisory => (
            <div key={advisory.id} className="bg-white rounded-xl p-4 border-l-4 border-yellow-400 shadow-sm">
                <div className="flex justify-between items-start">
                    <div className="flex items-center text-yellow-600 text-xs font-bold uppercase tracking-wider mb-1">
                        <AlertOctagon size={12} className="mr-1" /> {advisory.type}
                    </div>
                    <span className="text-xs text-slate-400">{advisory.timestamp}</span>
                </div>
                <h4 className="font-bold text-slate-800 mb-1">{advisory.title}</h4>
                <p className="text-sm text-slate-600">{advisory.message}</p>
            </div>
          ))
        )}
      </div>

      {/* Safety Bot Chat */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 p-4 flex items-center">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white mr-3">
                <Bot size={18} />
            </div>
            <div>
                <h3 className="text-white font-bold text-sm">Travel Safety Assistant</h3>
                <p className="text-slate-400 text-xs">Ask about safety, rules, or tips</p>
            </div>
        </div>
        <div className="p-4 bg-slate-50 min-h-[100px] max-h-[200px] overflow-y-auto">
            {chatResponse ? (
                <div className="flex gap-3">
                     <div className="w-8 h-8 rounded-full bg-green-100 flex-shrink-0 flex items-center justify-center text-green-700 font-bold text-xs">AI</div>
                     <div className="bg-white p-3 rounded-r-xl rounded-bl-xl text-sm text-slate-700 shadow-sm border border-slate-100">
                        {chatResponse}
                     </div>
                </div>
            ) : (
                <p className="text-center text-slate-400 text-sm mt-4">Ask me: "Is it safe to walk at night in Colon St?"</p>
            )}
        </div>
        <form onSubmit={handleChat} className="p-2 border-t border-slate-200 bg-white flex gap-2">
            <input 
                type="text" 
                value={chatQuery}
                onChange={(e) => setChatQuery(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 bg-slate-100 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <button 
                type="submit" 
                disabled={isChatting}
                className="bg-brand-600 text-white p-2 rounded-lg disabled:opacity-50"
            >
                <Send size={18} />
            </button>
        </form>
      </div>

    </div>
  );
};

const ToggleRow: React.FC<{ label: string, desc: string, active: boolean, onClick: () => void }> = ({ label, desc, active, onClick }) => (
    <div className="flex justify-between items-center cursor-pointer" onClick={onClick}>
        <div>
            <p className="text-sm font-bold text-slate-700">{label}</p>
            <p className="text-xs text-slate-400">{desc}</p>
        </div>
        <div className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${active ? 'bg-brand-500' : 'bg-slate-200'}`}>
            <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-200 ${active ? 'translate-x-5' : ''}`} />
        </div>
    </div>
);
