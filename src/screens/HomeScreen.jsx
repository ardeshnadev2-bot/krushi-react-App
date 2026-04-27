import React from 'react';
import { CloudSun, Sprout, MessageCircleQuestion, TrendingUp, Users, ChevronRight, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomeScreen({ onOpenChat }) {
  const quickCards = [
    { id: 'crops', title: 'Crops', icon: Sprout, color: 'bg-green-100 text-primary' },
    { id: 'expert', title: 'Ask Expert', icon: MessageCircleQuestion, color: 'bg-blue-100 text-blue-600', onClick: onOpenChat },
    { id: 'market', title: 'Market', icon: TrendingUp, color: 'bg-orange-100 text-orange-600' },
    { id: 'community', title: 'Community', icon: Users, color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-primary px-6 pt-8 pb-12 rounded-b-[40px] shadow-sm">
        <div className="flex justify-between items-center mb-6 text-white">
          <div>
            <p className="text-sm opacity-90">Good Morning,</p>
            <h1 className="text-2xl font-bold">Hello Farmer 👨‍🌾</h1>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
            <UserAvatar />
          </div>
        </div>

        {/* Global Search & Voice */}
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search crops, diseases..." 
            className="w-full bg-white rounded-2xl py-3 pl-4 pr-12 text-sm shadow-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white shadow-md">
            <Mic size={20} />
          </button>
        </div>
      </div>

      <div className="px-6 -mt-6">
        {/* Weather Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-5 shadow-lg flex items-center justify-between border border-gray-100"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
              <CloudSun size={32} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Ahmedabad</p>
              <h2 className="text-3xl font-bold text-gray-800">28°<span className="text-xl text-gray-400 font-normal">C</span></h2>
              <p className="text-xs text-green-600 font-medium mt-1">Good for sowing Wheat</p>
            </div>
          </div>
        </motion.div>

        {/* Quick Access Grid */}
        <h3 className="text-lg font-bold mt-8 mb-4 text-gray-800">Quick Access</h3>
        <div className="grid grid-cols-2 gap-4">
          {quickCards.map((card, i) => (
            <motion.button
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={card.onClick}
              className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-start gap-3 active:scale-95 transition-transform"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.color}`}>
                <card.icon size={24} />
              </div>
              <span className="font-semibold text-gray-800">{card.title}</span>
            </motion.button>
          ))}
        </div>

        {/* Daily Tip */}
        <div className="mt-8 bg-gradient-to-r from-secondary/40 to-secondary/10 rounded-3xl p-5 border border-secondary/30 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-accent text-white text-xs font-bold px-2 py-1 rounded-lg">DAILY TIP</span>
            </div>
            <p className="text-gray-800 text-sm font-medium leading-relaxed pr-8">
              Apply Nitrogen fertilizer during the evening for better absorption in summer crops.
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-20">
            <Sprout size={100} className="text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}

function UserAvatar() {
  return (
    <img 
      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Farmer&backgroundColor=transparent" 
      alt="Profile" 
      className="w-10 h-10 rounded-full"
    />
  );
}
