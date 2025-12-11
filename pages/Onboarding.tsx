
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, Siren, ArrowRight, ChevronRight } from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: "Welcome to CebuSafeTour",
      desc: "Your ultimate companion for safe and enjoyable travel in the Queen City of the South.",
      icon: <ShieldCheck size={80} className="text-brand-600" />,
      color: "bg-brand-50"
    },
    {
      id: 2,
      title: "Safety & SOS Assistance",
      desc: "One-touch emergency response and real-time safety advisories to keep you secure.",
      icon: <Siren size={80} className="text-red-500" />,
      color: "bg-red-50"
    },
    {
      id: 3,
      title: "Explore Cebu Attractions",
      desc: "Discover hidden gems, historical sites, and nature spots with confidence.",
      icon: <MapPin size={80} className="text-blue-500" />,
      color: "bg-blue-50"
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeOnboarding();
    }
  };

  const completeOnboarding = () => {
    localStorage.setItem('cebu_safe_tour_onboarding', 'true');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between pb-10 pt-20 px-6 relative overflow-hidden">
      {/* Background Blobs */}
      <div className={`absolute top-0 right-0 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob ${currentStep === 1 ? 'bg-red-200' : 'bg-brand-200'} transition-colors duration-500`}></div>
      <div className={`absolute -bottom-8 -left-8 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 ${currentStep === 1 ? 'bg-orange-200' : 'bg-purple-200'} transition-colors duration-500`}></div>

      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-20">
        <button 
            onClick={completeOnboarding}
            className="text-slate-400 font-bold text-sm hover:text-slate-600"
        >
            Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center z-10">
        <div className={`w-40 h-40 rounded-full flex items-center justify-center mb-8 shadow-xl transition-colors duration-500 ${steps[currentStep].color}`}>
            {steps[currentStep].icon}
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-4 leading-tight animate-fade-in">
            {steps[currentStep].title}
        </h1>
        <p className="text-slate-500 text-lg leading-relaxed max-w-xs mx-auto animate-fade-in">
            {steps[currentStep].desc}
        </p>
      </div>

      {/* Controls */}
      <div className="z-10">
        {/* Indicators */}
        <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, idx) => (
                <div 
                    key={idx}
                    className={`h-2 rounded-full transition-all duration-300 ${
                        idx === currentStep ? 'w-8 bg-brand-600' : 'w-2 bg-slate-200'
                    }`}
                />
            ))}
        </div>

        {/* Buttons */}
        <button 
            onClick={handleNext}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
            {currentStep === steps.length - 1 ? (
                <>Get Started <ArrowRight size={20} /></>
            ) : (
                <>Next <ChevronRight size={20} /></>
            )}
        </button>
      </div>
    </div>
  );
};
