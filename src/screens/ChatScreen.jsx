import React, { useState } from 'react';
import { ArrowLeft, Send, Camera, Paperclip, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatScreen({ onBack }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am the agriculture expert. How can I help you today?", isBot: true, time: '10:00 AM' }
  ]);
  const [input, setInput] = useState('');

  const quickQuestions = [
    "Leaf disease?",
    "Fertilizer problem?",
    "Weather update?"
  ];

  const handleSend = (text) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), text, isBot: false, time: 'Now' }]);
    setInput('');
    
    // Simulate reply
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Please upload a photo of your crop so I can analyze the issue.", 
        isBot: true, 
        time: 'Now' 
      }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-[#E5DDD5]">
      {/* Header */}
      <div className="bg-[#075E54] text-white flex items-center px-4 py-3 shadow-md z-10 pt-8">
        <button onClick={onBack} className="mr-2 p-1 active:bg-white/20 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center mr-3 overflow-hidden">
           <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Expert&backgroundColor=A5D6A7" alt="Expert" />
        </div>
        <div className="flex-1">
          <h2 className="font-semibold text-lg leading-tight">Agri Expert</h2>
          <p className="text-xs text-green-100">Online</p>
        </div>
        <button className="p-2">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar pb-24">
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`max-w-[75%] rounded-2xl px-4 py-2 shadow-sm relative ${
              msg.isBot ? 'bg-white rounded-tl-sm' : 'bg-[#DCF8C6] rounded-tr-sm'
            }`}>
              <p className="text-sm text-gray-800">{msg.text}</p>
              <p className="text-[10px] text-gray-500 mt-1 text-right">{msg.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 w-full p-2 bg-transparent">
        {/* Quick Questions */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-2 px-2">
          {quickQuestions.map((q, i) => (
            <button 
              key={i}
              onClick={() => handleSend(q)}
              className="whitespace-nowrap bg-white text-primary border border-primary/30 px-4 py-2 rounded-full text-sm font-medium shadow-sm"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 bg-white rounded-full flex items-center px-4 py-2 shadow-md">
            <button className="text-gray-500 p-1 mr-1">
              <Camera size={22} />
            </button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Message" 
              className="flex-1 bg-transparent focus:outline-none text-sm px-2"
            />
            <button className="text-gray-500 p-1">
              <Paperclip size={20} />
            </button>
          </div>
          <button 
            onClick={() => handleSend(input)}
            className="w-12 h-12 bg-[#075E54] text-white rounded-full flex items-center justify-center shadow-md shrink-0"
          >
            <Send size={20} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
