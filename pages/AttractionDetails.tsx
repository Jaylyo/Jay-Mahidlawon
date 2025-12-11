
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShieldCheck, Heart, MapPin, Share2, Navigation as NavIcon } from 'lucide-react';
import { getAttractionSafetyInfo } from '../services/geminiService';
import { useFavorites } from '../hooks/useFavorites';
import { Attraction } from '../types';
import { useAttractions } from '../contexts/AttractionContext';

export const AttractionDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { attractions } = useAttractions();
  
  const [attraction, setAttraction] = useState<Attraction | null>(null);
  const [aiSafetyTip, setAiSafetyTip] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const found = attractions.find(a => a.id === id);
    if (found) {
      setAttraction(found);
      loadSafetyInfo(found.name);
    } else {
      // If not found, it might be because context isn't ready or invalid ID
      // For now, redirect to list
      if (attractions.length > 0) {
        navigate('/attractions');
      }
    }
  }, [id, navigate, attractions]);

  const loadSafetyInfo = async (name: string) => {
    setLoadingAi(true);
    const tip = await getAttractionSafetyInfo(name);
    setAiSafetyTip(tip);
    setLoadingAi(false);
  };

  const handleNavigate = () => {
    if (attraction) {
        navigate('/navigation', {
            state: { target: attraction }
        });
    }
  };

  if (!attraction) return null;

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Hero Image Header */}
      <div className="relative h-72 w-full">
        <img 
            src={attraction.image} 
            alt={attraction.name} 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start pt-6">
            <button 
                onClick={() => navigate(-1)}
                className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
                <ArrowLeft size={20} />
            </button>
            <button 
                className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
                <Share2 size={20} />
            </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h1 className="text-3xl font-bold mb-2 leading-tight">{attraction.name}</h1>
            <div className="flex items-center space-x-3 text-sm font-medium">
                <div className="flex items-center text-yellow-400">
                    <Star size={16} fill="currentColor" className="mr-1" />
                    <span>{attraction.rating} (500+ reviews)</span>
                </div>
                <div className="flex items-center opacity-90">
                    <MapPin size={16} className="mr-1" />
                    <span>{attraction.location}</span>
                </div>
            </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="px-6 py-6 -mt-6 rounded-t-3xl bg-slate-50 relative z-10 space-y-6">
        
        {/* Category & Status */}
        <div className="flex justify-between items-center">
             <span className="bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                {attraction.category}
             </span>
             <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                attraction.safetyLevel === 'Safe' ? 'bg-green-50 text-green-700 border-green-200' :
                attraction.safetyLevel === 'Caution' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                'bg-red-50 text-red-700 border-red-200'
             }`}>
                <ShieldCheck size={14} />
                {attraction.safetyLevel}
            </span>
        </div>

        {/* Description */}
        <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">About</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
                {attraction.description}
            </p>
        </div>

        {/* AI Safety Advisory */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center mb-3 text-orange-600">
                <ShieldCheck size={20} className="mr-2" />
                <h3 className="font-bold">Safety Advisory</h3>
            </div>
            {loadingAi ? (
                <div className="space-y-2">
                    <div className="h-2 bg-slate-100 rounded w-full animate-pulse"></div>
                    <div className="h-2 bg-slate-100 rounded w-3/4 animate-pulse"></div>
                </div>
            ) : (
                <div className="text-sm text-slate-600 prose prose-sm max-w-none">
                    {aiSafetyTip.split('\n').map((line, i) => (
                        <p key={i} className="mb-1">{line}</p>
                    ))}
                </div>
            )}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex gap-3">
             <button 
                onClick={() => toggleFavorite(attraction.id)}
                className={`flex-1 py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 border ${
                    isFavorite(attraction.id) 
                    ? 'bg-red-50 text-red-600 border-red-200' 
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
             >
                <Heart size={20} className={isFavorite(attraction.id) ? "fill-current" : ""} />
                {isFavorite(attraction.id) ? 'Saved' : 'Save'}
             </button>

             <button 
                onClick={handleNavigate}
                className="flex-[2] py-4 rounded-xl bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-200 hover:bg-brand-700 flex items-center justify-center gap-2"
             >
                <NavIcon size={20} />
                Get Directions
             </button>
        </div>
      </div>
    </div>
  );
};
