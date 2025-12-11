
import React, { useState } from 'react';
import { Search, Filter, Star, ShieldCheck, Info, Heart, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Attraction } from '../types';
import { useFavorites } from '../hooks/useFavorites';
import { useAttractions } from '../contexts/AttractionContext';

export const AttractionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [quickInfo, setQuickInfo] = useState<Attraction | null>(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { attractions } = useAttractions();

  const categories = ['All', 'Nature', 'Historical', 'Beach', 'Urban'];

  const filtered = attractions.filter(a => 
    (selectedCategory === 'All' || a.category === selectedCategory) &&
    (a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.location.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleViewDetails = (attractionId: string) => {
    navigate(`/attraction/${attractionId}`);
  };

  return (
    <div className="pb-24 pt-6 px-4 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Explore Cebu</h1>
          <p className="text-slate-500 text-sm">Discover safe places to visit</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search attractions..." 
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="bg-white border border-slate-200 rounded-xl p-2.5 text-slate-600">
          <Filter size={20} />
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat 
                ? 'bg-brand-600 text-white' 
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map(attraction => (
          <div 
            key={attraction.id} 
            onClick={() => handleViewDetails(attraction.id)}
            className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex gap-4 active:scale-[0.98] transition-transform cursor-pointer relative"
          >
            <img 
              src={attraction.image} 
              alt={attraction.name} 
              className="w-24 h-24 rounded-xl object-cover flex-shrink-0 bg-slate-200"
            />
            
            {/* Card Actions */}
            <div className="absolute top-3 right-3 flex gap-2 z-10">
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        setQuickInfo(attraction);
                    }}
                    className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-slate-100 hover:bg-white transition-colors"
                >
                    <Info size={16} className="text-blue-500" />
                </button>
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(attraction.id);
                    }}
                    className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-slate-100 hover:bg-white transition-colors"
                >
                    <Heart size={16} className={isFavorite(attraction.id) ? "fill-red-500 text-red-500" : "text-slate-400"} />
                </button>
            </div>

            <div className="flex-1 py-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-1 pr-20">
                    <h3 className="font-bold text-slate-900 leading-tight line-clamp-1">{attraction.name}</h3>
                </div>
                <div className="mb-1">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                        attraction.safetyLevel === 'Safe' ? 'bg-green-50 text-green-700 border-green-200' :
                        attraction.safetyLevel === 'Caution' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                        'bg-red-50 text-red-700 border-red-200'
                    }`}>
                        {attraction.safetyLevel}
                    </span>
                </div>
                <p className="text-xs text-slate-500 mb-2">{attraction.location}</p>
                <div className="flex items-center text-xs text-yellow-500 mb-2">
                    <Star size={12} fill="currentColor" className="mr-1" />
                    <span className="font-bold text-slate-700">{attraction.rating}</span>
                </div>
              </div>
              
              <button 
                onClick={(e) => {
                    e.stopPropagation();
                    handleViewDetails(attraction.id);
                }}
                className="self-start text-xs font-bold text-brand-600 flex items-center hover:text-brand-700"
              >
                View Details <ArrowRight size={12} className="ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Info Modal */}
      {quickInfo && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 animate-fade-in">
             <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setQuickInfo(null)}></div>
             <div className="bg-white rounded-2xl p-6 w-full max-w-sm relative shadow-xl transform scale-100 transition-all animate-scale-in">
                 <button 
                    onClick={() => setQuickInfo(null)}
                    className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200"
                 >
                    <X size={18} />
                 </button>

                 <h3 className="text-xl font-bold text-slate-900 mb-3 pr-8">{quickInfo.name}</h3>
                 
                 <div className="inline-block mb-4">
                     <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border ${
                        quickInfo.safetyLevel === 'Safe' ? 'bg-green-50 text-green-700 border-green-200' :
                        quickInfo.safetyLevel === 'Caution' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                        'bg-red-50 text-red-700 border-red-200'
                     }`}>
                        <ShieldCheck size={14} />
                        Safety Status: {quickInfo.safetyLevel}
                    </span>
                 </div>

                 <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {quickInfo.description}
                 </p>

                 <div className="flex gap-3">
                     <button
                        onClick={() => setQuickInfo(null)}
                        className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50"
                     >
                        Close
                     </button>
                     <button
                        onClick={() => {
                            setQuickInfo(null);
                            handleViewDetails(quickInfo.id);
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-sm hover:bg-brand-700"
                     >
                        View Details
                     </button>
                 </div>
             </div>
        </div>
      )}
    </div>
  );
};
