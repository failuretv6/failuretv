import React, { useState, useEffect, useRef } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/db';
import { Conversation, Message, UserProfile } from '../types';
import { useSearchParams, Navigate } from 'react-router-dom';
import { Send, User, Search, MoreVertical, Phone, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Messages() {
  const { user, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const targetUserId = searchParams.get('user');
  
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatPartner, setChatPartner] = useState<UserProfile | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      const convs = db.conversations.getByUser(user.id);
      setConversations(convs);

      if (targetUserId && targetUserId !== user.id) {
        const conv = db.conversations.getOrCreate(user.id, targetUserId);
        setActiveConversation(conv);
        // Refresh list if new one was created
        const updatedConvs = db.conversations.getByUser(user.id);
        setConversations(updatedConvs);
      } else if (convs.length > 0 && !activeConversation) {
        setActiveConversation(convs[0]);
      }
    }
  }, [user, targetUserId]);

  useEffect(() => {
    if (activeConversation && user) {
      const msgs = db.messages.getByConversation(activeConversation.id);
      setMessages(msgs);
      
      const partnerId = activeConversation.participants.find(p => p !== user.id);
      if (partnerId) {
        const partner = db.users.getById(partnerId);
        if (partner) setChatPartner(partner);
      }
      
      scrollToBottom();
    }
  }, [activeConversation, user]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation || !user) return;

    const msg: Message = {
      id: `m_${Date.now()}`,
      conversationId: activeConversation.id,
      senderId: user.id,
      text: newMessage,
      timestamp: Date.now()
    };

    db.messages.add(msg);
    setMessages(prev => [...prev, msg]);
    setNewMessage('');
    
    // Refresh conversation list for last message update
    setConversations(db.conversations.getByUser(user.id));
    
    setTimeout(scrollToBottom, 50);
  };

  if (loading) return null;
  if (!user) return <Navigate to="/login" />;

  return (
    <Layout>
      <div className="h-[calc(100vh-80px)] bg-brand-cream overflow-hidden">
        <div className="max-w-7xl mx-auto h-full p-4 md:p-8 flex gap-6">
          
          {/* Sidebar */}
          <div className="w-full md:w-80 h-full bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-50">
               <h2 className="text-xl font-bold mb-4">Messages</h2>
               <div className="relative">
                  <Search className="absolute left-3 top-1/2 -underline-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search chats..." 
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 rounded-xl text-sm outline-none focus:ring-1 focus:ring-brand-green/20"
                  />
               </div>
            </div>
            <div className="flex-grow overflow-y-auto divide-y divide-gray-50">
               {conversations.length > 0 ? conversations.map(conv => {
                 const partnerId = conv.participants.find(p => p !== user.id);
                 const partner = db.users.getById(partnerId!);
                 return (
                   <button 
                     key={conv.id}
                     onClick={() => setActiveConversation(conv)}
                     className={`w-full p-6 text-left hover:bg-gray-50 transition-colors flex gap-4 ${activeConversation?.id === conv.id ? 'bg-brand-green/5' : ''}`}
                   >
                      <div className="w-12 h-12 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green font-bold shrink-0">
                         {partner?.fullName[0]}
                      </div>
                      <div className="overflow-hidden">
                         <div className="font-bold text-sm mb-1 truncate">{partner?.fullName}</div>
                         <div className="text-xs text-gray-400 truncate">{conv.lastMessage || 'Start a conversation'}</div>
                      </div>
                   </button>
                 );
               }) : (
                 <div className="p-8 text-center text-gray-400 text-sm italic">
                    No messages yet.
                 </div>
               )}
            </div>
          </div>

          {/* Chat Window */}
          <div className="hidden md:flex flex-grow bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">
            {activeConversation ? (
              <>
                {/* Header */}
                <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-green flex items-center justify-center text-brand-gold font-bold">
                        {chatPartner?.fullName[0]}
                      </div>
                      <div>
                        <h3 className="font-bold">{chatPartner?.fullName}</h3>
                        <span className="text-xs text-brand-green flex items-center gap-1">
                           <div className="w-1.5 h-1.5 bg-brand-green rounded-full animate-pulse" /> Active now
                        </span>
                      </div>
                   </div>
                   <div className="flex gap-2">
                      <button className="p-2.5 hover:bg-white rounded-xl transition-colors text-gray-400">
                         <Phone size={20} />
                      </button>
                      <button className="p-2.5 hover:bg-white rounded-xl transition-colors text-gray-400">
                         <MoreVertical size={20} />
                      </button>
                   </div>
                </div>

                {/* Messages Area */}
                <div className="flex-grow overflow-y-auto p-8 space-y-4">
                   {messages.map((msg, idx) => {
                     const isMine = msg.senderId === user.id;
                     return (
                       <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                          <motion.div 
                             initial={{ opacity: 0, y: 10 }}
                             animate={{ opacity: 1, y: 0 }}
                             className={`max-w-[70%] p-4 rounded-2xl text-sm font-medium ${
                               isMine ? 'bg-brand-green text-white rounded-tr-none shadow-lg shadow-brand-green/10' : 'bg-gray-100 text-brand-black rounded-tl-none'
                             }`}
                          >
                             {msg.text}
                             <div className={`text-[10px] mt-1.5 opacity-50 ${isMine ? 'text-right' : 'text-left'}`}>
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                             </div>
                          </motion.div>
                       </div>
                     );
                   })}
                   <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSendMessage} className="p-6 bg-gray-50/50 border-t border-gray-50">
                   <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Type a message..." 
                        className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 outline-none focus:ring-2 focus:ring-brand-green/10 shadow-sm pr-16"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                      />
                      <button 
                        type="submit"
                        disabled={!newMessage.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-brand-green text-white rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                      >
                         <Send size={20} />
                      </button>
                   </div>
                </form>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center text-gray-400">
                 <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-6">
                    <MessageSquare size={40} className="text-gray-200" />
                 </div>
                 <h3 className="text-xl font-display font-bold text-gray-300">Select a conversation</h3>
                 <p className="max-w-xs mt-2">Pick a chat from the sidebar to start messaging with clients or freelancers.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
