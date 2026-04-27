import React from 'react';
import { TrendingUp, TrendingDown, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MarketScreen() {
  const marketData = [
    { id: 1, name: 'Cotton', price: '₹7,500', unit: 'per Quintal', trend: 'up', change: '+₹150', location: 'Rajkot APMC' },
    { id: 2, name: 'Groundnut', price: '₹5,200', unit: 'per Quintal', trend: 'down', change: '-₹50', location: 'Gondal APMC' },
    { id: 3, name: 'Wheat', price: '₹2,800', unit: 'per Quintal', trend: 'up', change: '+₹20', location: 'Ahmedabad APMC' },
  ];

  return (
    <div className="pb-24 pt-8">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Market Prices</h1>
        <div className="flex items-center gap-2 mt-2 text-sm text-primary font-medium bg-primary/10 w-fit px-3 py-1.5 rounded-full">
          <MapPin size={16} />
          Gujarat Region
        </div>
      </div>

      <div className="px-6 space-y-4">
        {marketData.map((item, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={item.id} 
            className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                <p className="text-xs text-gray-500">{item.location}</p>
              </div>
              <div className={`flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-lg ${
                item.trend === 'up' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
              }`}>
                {item.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {item.change}
              </div>
            </div>

            <div className="flex items-end justify-between border-t border-gray-100 pt-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Current Price</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-800">{item.price}</span>
                  <span className="text-xs text-gray-500">{item.unit}</span>
                </div>
              </div>
              
              <button className="bg-gray-50 text-primary text-sm font-semibold px-4 py-2 rounded-xl border border-gray-200">
                History
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
