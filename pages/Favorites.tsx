
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Star, MapPin } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { useAttractions } from '../contexts/AttractionContext';

export const FavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavorites();
  const { attractions } = useAttractions();

  const favoriteAttractions = attractions.filter(attraction => 
    favorites.includes(attraction.id)
  );

  return (
    <div className="pb-24 pt-6 px-4 bg-slate-50 min-h-screen">
      <header className="flex items-center gap-3 mb-8">
        <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
            <ArrowLeft size={20} />
        </button>
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Saved Places</h1>
            <p className="text-slate-500 text-sm">{favoriteAttractions.length} attractions collected</p>
        </div>
      </header>

      {favoriteAttractions.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-300">
                <Heart size={40} />
            </div>
            <h3 className="text-slate-900 font-bold text-lg mb-2">No favorites yet</h3>
            <p className="text-slate-500 text-sm max-w-[200px] mb-6">Start exploring and save the places you want to visit!</p>
            <button 
                onClick={() => navigate('/attractions')}
                className="bg-brand-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-brand-200"
            >
                Explore Attractions
            </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
            {favoriteAttractions.map(attraction => (
                <div 
                    key={attraction.id}
                    onClick={() => navigate(`/attraction/${attraction.id}`)} 
                    className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex gap-4 active:scale-[0.98] transition-transform cursor-pointer relative"
                >
                    <img 
                        src={attraction.image} 
                        alt={attraction.name} 
                        className="w-24 h-24 rounded-xl object-cover flex-shrink-0 bg-slate-200"
                    />
                     <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(attraction.id);
                        }}
                        className="absolute top-3 right-3 w-8 h-8 bg-red-50 rounded-full flex items-center justify-center shadow-sm z-10"
                    >
                        <Heart size={16} className="fill-red-500 text-red-500" />
                    </button>
                    <div className="flex-1 py-1">
                        <div className="flex justify-between items-start mb-1 pr-8">
                            <h3 className="font-bold text-slate-900 leading-tight">{attraction.name}</h3>
                        </div>
                        <div className="flex items-center text-xs text-slate-500 mb-2">
                             <MapPin size={12} className="mr-1" />
                             {attraction.location}
                        </div>
                        <div className="flex items-center gap-3">
                             <div className="flex items-center text-xs text-yellow-500">
                                <Star size={12} fill="currentColor" className="mr-1" />
                                <span className="font-bold text-slate-700">{attraction.rating}</span>
                             </div>
                             <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                                attraction.safetyLevel === 'Safe' ? 'bg-green-50 text-green-700 border-green-200' :
                                attraction.safetyLevel === 'Caution' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                'bg-red-50 text-red-700 border-red-200'
                            }`}>
                                {attraction.safetyLevel}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};
