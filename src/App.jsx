import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import CommunityScreen from './screens/CommunityScreen';
import MarketScreen from './screens/MarketScreen';
import CropsScreen from './screens/CropsScreen';
import ProfileScreen from './screens/ProfileScreen';
import ChatScreen from './screens/ChatScreen';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeScreen, setActiveScreen] = useState('main'); // main, chat, cropDetail

  const renderScreen = () => {
    if (activeScreen === 'chat') {
      return <ChatScreen onBack={() => setActiveScreen('main')} />;
    }
    
    switch (activeTab) {
      case 'home':
        return <HomeScreen onOpenChat={() => setActiveScreen('chat')} />;
      case 'crops':
        return <CropsScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'market':
        return <MarketScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-8">
      {/* Mobile Device Mockup */}
      <div className="w-full max-w-[400px] h-[850px] max-h-[100dvh] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative border-[8px] border-gray-900">
        
        {/* Status Bar Fake */}
        <div className="h-7 w-full bg-primary text-white flex justify-between items-center px-6 text-xs font-medium z-50">
          <span>9:41</span>
          <div className="flex gap-2">
            <span>📶</span>
            <span>🔋</span>
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-background no-scrollbar relative">
          {renderScreen()}
        </div>

        {/* Bottom Navigation (Only show on main tabs) */}
        {activeScreen === 'main' && (
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
      </div>
    </div>
  );
}

export default App;
