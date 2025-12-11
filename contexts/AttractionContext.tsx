
import React, { createContext, useContext, useState } from 'react';
import { Attraction } from '../types';

const INITIAL_ATTRACTIONS: Attraction[] = [
  {
    id: '1',
    name: "Magellan's Cross",
    category: 'Historical',
    image: 'https://picsum.photos/800/600?random=1',
    description: "Christian cross planted by Portuguese and Spanish explorers as ordered by Ferdinand Magellan.",
    location: 'Cebu City',
    rating: 4.5,
    latitude: 10.293,
    longitude: 123.901,
    safetyLevel: 'Safe'
  },
  {
    id: '2',
    name: 'Kawasan Falls',
    category: 'Nature',
    image: 'https://picsum.photos/800/600?random=2',
    description: "Famous for its turquoise waters, a multi-layered waterfall system in Badian.",
    location: 'Badian',
    rating: 4.8,
    latitude: 9.804,
    longitude: 123.375,
    safetyLevel: 'Caution'
  },
  {
    id: '3',
    name: 'Temple of Leah',
    category: 'Urban',
    image: 'https://picsum.photos/800/600?random=3',
    description: "A Roman-style temple built as a symbol of undying love.",
    location: 'Busay',
    rating: 4.3,
    latitude: 10.366,
    longitude: 123.895,
    safetyLevel: 'Safe'
  },
  {
    id: '4',
    name: 'Malapascua Island',
    category: 'Beach',
    image: 'https://picsum.photos/800/600?random=4',
    description: "Known for its world-class diving spots and thresher sharks.",
    location: 'Daanbantayan',
    rating: 4.7,
    latitude: 11.332,
    longitude: 124.116,
    safetyLevel: 'Caution'
  }
];

interface AttractionContextType {
  attractions: Attraction[];
  addAttraction: (attraction: Omit<Attraction, 'id'>) => void;
  deleteAttraction: (id: string) => void;
}

const AttractionContext = createContext<AttractionContextType | undefined>(undefined);

export const AttractionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [attractions, setAttractions] = useState<Attraction[]>(INITIAL_ATTRACTIONS);

  const addAttraction = (data: Omit<Attraction, 'id'>) => {
    const newAttraction = { ...data, id: Date.now().toString() };
    setAttractions([newAttraction, ...attractions]);
  };

  const deleteAttraction = (id: string) => {
    setAttractions(prev => prev.filter(a => a.id !== id));
  };

  return (
    <AttractionContext.Provider value={{ attractions, addAttraction, deleteAttraction }}>
      {children}
    </AttractionContext.Provider>
  );
};

export const useAttractions = () => {
  const context = useContext(AttractionContext);
  if (!context) throw new Error('useAttractions must be used within AttractionProvider');
  return context;
};
