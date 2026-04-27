import React, { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CropsScreen() {
  const [activeTab, setActiveTab] = useState('Kharif');
  const seasons = ['Kharif', 'Rabi', 'Summer', 'Fruits'];

  const crops = [
    { id: 1, name: 'Cotton', image: '🌱', duration: '150-180 days', season: 'Kharif' },
    { id: 2, name: 'Groundnut', image: '🥜', duration: '100-120 days', season: 'Kharif' },
    { id: 3, name: 'Rice', image: '🌾', duration: '120-150 days', season: 'Kharif' },
    { id: 4, name: 'Wheat', image: '🌾', duration: '120-130 days', season: 'Rabi' },
  ];

  return (
    <div className="pb-24 pt-8 h-full bg-white">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Crop Information</h1>
        
        {/* Search */}
        <div className="mt-4 relative">
          <input 
            type="text" 
            placeholder="Search crop name..." 
            className="w-full bg-gray-100 rounded-2xl py-3 pl-10 pr-4 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>
      </div>

      {/* Season Tabs */}
      <div className="px-6 mb-6 overflow-x-auto no-scrollbar">
        <div className="flex gap-2">
          {seasons.map(season => (
            <button
              key={season}
              onClick={() => setActiveTab(season)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === season 
                  ? 'bg-primary text-white shadow-md shadow-primary/30' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {season}
            </button>
          ))}
        </div>
      </div>

      {/* Crop List */}
      <div className="px-6 space-y-4">
        {crops.filter(c => c.season === activeTab || activeTab === 'All').map((crop, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={crop.id}
            className="bg-white border border-gray-100 rounded-3xl p-4 shadow-sm flex items-center justify-between active:scale-95 transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center text-3xl">
                {crop.image}
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">{crop.name}</h3>
                <p className="text-sm text-gray-500">Duration: {crop.duration}</p>
              </div>
            </div>
            <div className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center text-gray-400">
              <ChevronRight size={20} />
            </div>
          </motion.div>
        ))}
        {crops.filter(c => c.season === activeTab).length === 0 && (
          <div className="text-center text-gray-400 py-10">
            No crops listed for this season yet.
          </div>
        )}
      </div>
    </div>
  );
}
