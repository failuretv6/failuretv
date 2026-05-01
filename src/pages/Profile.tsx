import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/db';
import { User, Mail, Briefcase, CheckCircle2, Save, X, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { Navigate } from 'react-router-dom';

export default function Profile() {
  const { user, loading } = useAuth();
  
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [skills, setSkills] = useState<string[]>(user?.skills || []);
  const [newSkill, setNewSkill] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');

  if (loading) return null;
  if (!user) return <Navigate to="/login" />;

  const handleSave = () => {
    setSaveStatus('saving');
    const updatedUser = { ...user, fullName, bio, skills };
    db.users.update(updatedUser);
    db.auth.setCurrentUser(updatedUser);
    
    setTimeout(() => {
      setSaveStatus('success');
      setIsEditing(false);
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-[3rem] border border-gray-100 shadow-2xl overflow-hidden">
          {/* Cover / Profile Header */}
          <div className="h-48 bg-gradient-to-r from-brand-green to-brand-green/80 relative">
             <div className="absolute -bottom-16 left-12">
                <div className="w-32 h-32 rounded-[2rem] bg-brand-gold border-8 border-white flex items-center justify-center text-4xl font-bold text-brand-green shadow-xl">
                   {user.fullName[0]}
                </div>
             </div>
          </div>

          <div className="pt-20 px-8 pb-12 md:px-12">
             <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-gray-50 pb-10">
                <div>
                  <div className="flex items-center gap-3">
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="text-3xl font-display font-bold border-b-2 border-brand-green outline-none py-1"
                      />
                    ) : (
                      <h1 className="text-4xl font-display font-bold tracking-tight">{fullName}</h1>
                    )}
                    {user.verified && <CheckCircle2 className="text-brand-green" size={24} />}
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-gray-500 font-medium">
                     <span className="flex items-center gap-1.5"><Mail size={16} /> {user.email}</span>
                     <span className="flex items-center gap-1.5 capitalize"><Briefcase size={16} /> {user.role}</span>
                  </div>
                </div>
                
                {!isEditing ? (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="btn-secondary px-8 py-3"
                  >
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-4">
                    <button 
                       onClick={() => { setIsEditing(false); setFullName(user.fullName); setBio(user.bio || ''); setSkills(user.skills); }}
                       className="px-6 py-3 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 bg-white"
                    >
                       Cancel
                    </button>
                    <button 
                       onClick={handleSave}
                       className="btn-primary px-8 py-3 flex items-center gap-2"
                    >
                       {saveStatus === 'saving' ? 'Saving...' : <><Save size={18} /> Save Settings</>}
                    </button>
                  </div>
                )}
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12">
                <div className="md:col-span-2 space-y-10">
                   <section>
                      <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-brand-black">
                         About Me
                      </h2>
                      {isEditing ? (
                        <textarea 
                          rows={6}
                          className="w-full p-6 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none resize-none text-gray-600 leading-relaxed"
                          placeholder="Tell potential clients or freelancers about yourself..."
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                        />
                      ) : (
                        <p className="text-gray-600 leading-[1.8] whitespace-pre-wrap">
                           {bio || 'No bio provided. Share your story with the UgGigs community!'}
                        </p>
                      )}
                   </section>

                   <section>
                      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-brand-black">
                         Skills & Expertise
                      </h2>
                      <div className="flex flex-wrap gap-3">
                         {skills.map(s => (
                           <div key={s} className="px-4 py-2 bg-brand-green/5 text-brand-green rounded-xl font-bold text-sm flex items-center gap-2 border border-brand-green/10">
                              {s}
                              {isEditing && (
                                <button onClick={() => removeSkill(s)} className="hover:text-red-500 transition-colors">
                                   <X size={14} />
                                </button>
                              )}
                           </div>
                         ))}
                         {isEditing && (
                           <div className="flex gap-2 w-full mt-4">
                              <input 
                                type="text" 
                                placeholder="Add a skill..." 
                                className="flex-grow px-4 py-3 rounded-xl bg-gray-50 border-none outline-none focus:ring-1 focus:ring-brand-green/30"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                              />
                              <button 
                                onClick={addSkill}
                                className="p-3 bg-brand-green text-white rounded-xl hover:bg-brand-green/90 transition-colors"
                              >
                                <Plus size={20} />
                              </button>
                           </div>
                         )}
                      </div>
                   </section>
                </div>

                <div className="md:col-span-1">
                   <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
                      <h3 className="font-bold mb-6">Account Verification</h3>
                      <div className="space-y-6">
                         <div className="flex items-start gap-3">
                            <div className={`mt-1 p-0.5 rounded-full ${user.verified ? 'bg-brand-green/10 text-brand-green' : 'bg-gray-200 text-gray-400'}`}>
                               <CheckCircle2 size={16} />
                            </div>
                            <div>
                               <p className="text-sm font-bold">Email Verified</p>
                               <p className="text-xs text-gray-500">Confirmed on registration</p>
                            </div>
                         </div>
                         <div className="flex items-start gap-3">
                            <div className="mt-1 p-0.5 rounded-full bg-gray-200 text-gray-400">
                               <CheckCircle2 size={16} />
                            </div>
                            <div>
                               <p className="text-sm font-bold">ID Verified</p>
                               <p className="text-xs text-gray-500">Submit national ID for badge</p>
                            </div>
                         </div>
                      </div>
                      {!user.verified && (
                        <button className="w-full mt-8 py-3 bg-brand-black text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-brand-green/10 hover:text-brand-green border border-transparent hover:border-brand-green transition-all">
                           Verify My Account
                        </button>
                      )}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
