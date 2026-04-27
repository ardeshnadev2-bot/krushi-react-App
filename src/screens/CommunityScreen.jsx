import React from 'react';
import { Heart, MessageCircle, Share2, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CommunityScreen() {
  const posts = [
    {
      id: 1,
      author: "Ramesh Bhai",
      time: "2 hours ago",
      content: "My wheat crop is growing well after applying the new organic fertilizer! 🌾",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
      likes: 124,
      comments: 18
    },
    {
      id: 2,
      author: "Suresh Patel",
      time: "5 hours ago",
      content: "Can someone identify this disease on my tomato leaves?",
      image: "https://images.unsplash.com/photo-1592844002373-a55e2e4fb51d?auto=format&fit=crop&q=80&w=800",
      likes: 45,
      comments: 32
    }
  ];

  return (
    <div className="pb-24 pt-8">
      {/* Header */}
      <div className="px-6 mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Community</h1>
        <p className="text-sm text-gray-500">Connect with fellow farmers</p>
      </div>

      {/* Feed */}
      <div className="space-y-4 px-4">
        {posts.map((post) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={post.id} 
            className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
          >
            {/* Post Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">{post.author}</h3>
                <p className="text-xs text-gray-500">{post.time}</p>
              </div>
            </div>

            {/* Content */}
            <p className="text-gray-700 text-sm mb-3">{post.content}</p>
            {post.image && (
              <div className="rounded-2xl overflow-hidden mb-4 h-48 bg-gray-100">
                <img src={post.image} alt="Post" className="w-full h-full object-cover" />
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
                <Heart size={20} />
                <span className="text-sm">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
                <MessageCircle size={20} />
                <span className="text-sm">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
                <Share2 size={20} />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FAB */}
      <button className="absolute bottom-20 right-6 w-14 h-14 bg-primary text-white rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center active:scale-95 transition-transform">
        <Plus size={28} />
      </button>
    </div>
  );
}
