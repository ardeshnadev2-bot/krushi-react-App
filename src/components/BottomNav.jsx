import React from 'react';
import { Home, Sprout, Users, TrendingUp, UserCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'crops', icon: Sprout, label: 'Crops' },
    { id: 'community', icon: Users, label: 'Community' },
    { id: 'market', icon: TrendingUp, label: 'Market' },
    { id: 'profile', icon: UserCircle, label: 'Profile' },
  ];

  return (
    <div className="bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center pb-safe">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex flex-col items-center justify-center relative w-16 h-12"
          >
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute inset-0 bg-secondary/30 rounded-xl"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <Icon 
              size={24} 
              className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-primary' : 'text-gray-400'}`} 
            />
            <span 
              className={`text-[10px] mt-1 relative z-10 font-medium transition-colors duration-200 ${isActive ? 'text-primary' : 'text-gray-400'}`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
