import React from 'react';
import { Settings, Globe, CircleHelp, LogOut, ChevronRight } from 'lucide-react';

export default function ProfileScreen() {
  const options = [
    { id: 'lang', icon: Globe, label: 'Language / ભાષા', value: 'English' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'help', icon: CircleHelp, label: 'Help & Support' },
  ];

  return (
    <div className="pb-24 pt-8 bg-gray-50 h-full">
      <div className="px-6 mb-8 flex flex-col items-center">
        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-4 overflow-hidden border-4 border-white shadow-lg">
           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Farmer&backgroundColor=transparent" alt="Profile" className="w-full h-full" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Ramesh Bhai</h1>
        <p className="text-gray-500 text-sm mt-1">+91 98765 43210</p>
        <div className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mt-3">
          Verified Farmer
        </div>
      </div>

      <div className="px-6 space-y-3">
        {options.map((opt) => (
          <button key={opt.id} className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100 active:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center">
                <opt.icon size={20} />
              </div>
              <span className="font-semibold text-gray-800">{opt.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {opt.value && <span className="text-sm text-gray-400">{opt.value}</span>}
              <ChevronRight size={18} className="text-gray-300" />
            </div>
          </button>
        ))}

        <button className="w-full mt-6 bg-red-50 text-red-600 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold shadow-sm active:bg-red-100 transition-colors border border-red-100">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}
