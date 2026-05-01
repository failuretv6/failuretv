import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/db';
import { Job, Proposal } from '../types';
import { Send, Briefcase, Clock, CheckCircle2, TrendingUp, PlusCircle, User, MessageSquare, ChevronRight } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [userJobs, setUserJobs] = useState<Job[]>([]);
  const [userProposals, setUserProposals] = useState<Proposal[]>([]);

  useEffect(() => {
    if (user) {
      if (user.role === 'client') {
        const jobs = db.jobs.getAll().filter(j => j.postedBy === user.id);
        setUserJobs(jobs);
      } else {
        const proposals = db.proposals.getByFreelancerId(user.id);
        setUserProposals(proposals);
      }
    }
  }, [user]);

  if (loading) return null;
  if (!user) return <Navigate to="/login" />;

  return (
    <Layout>
      <div className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div>
                <h1 className="text-4xl font-display font-bold mb-2 text-brand-black">Salama, {user.fullName}!</h1>
                <p className="text-gray-500">Welcome to your {user.role} dashboard.</p>
              </div>
              {user.role === 'client' && (
                <Link to="/jobs/post" className="btn-primary flex items-center gap-2">
                  <PlusCircle size={20} /> Post a New Gig
                </Link>
              )}
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
         {/* Stats Row */}
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green mb-4">
                  <Briefcase size={20} />
               </div>
               <div className="text-3xl font-bold mb-1">{user.role === 'client' ? userJobs.length : userProposals.length}</div>
               <div className="text-gray-400 text-sm">{user.role === 'client' ? 'Active Projects' : 'Proposals Sent'}</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-4">
                  <Clock size={20} />
               </div>
               <div className="text-3xl font-bold mb-1">0</div>
               <div className="text-gray-400 text-sm">Gigs Completed</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
                  <MessageSquare size={20} />
               </div>
               <div className="text-3xl font-bold mb-1">0</div>
               <div className="text-gray-400 text-sm">New Messages</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4">
                  <TrendingUp size={20} />
               </div>
               <div className="text-3xl font-bold mb-1">{user.rating.toFixed(1)}</div>
               <div className="text-gray-400 text-sm">Success Score</div>
            </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
               <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  {user.role === 'client' ? (
                     <><PlusCircle className="text-brand-green" size={24} /> Recent Gigs Posted</>
                  ) : (
                     <><Send className="text-brand-green" size={24} /> Applied Proposals</>
                  )}
               </h2>

               <div className="space-y-4">
                  {user.role === 'client' ? (
                     userJobs.length > 0 ? userJobs.map(job => (
                        <div key={job.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-brand-green/30 transition-all">
                           <div className="flex justify-between items-start mb-4">
                              <div>
                                 <h3 className="font-bold text-lg mb-1">{job.title}</h3>
                                 <p className="text-xs font-bold text-brand-green uppercase tracking-wider">{job.category}</p>
                              </div>
                              <Link to={`/jobs/${job.id}`} className="p-2 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                                 <ChevronRight size={20} className="text-gray-400" />
                              </Link>
                           </div>
                           <div className="flex justify-between items-center text-sm">
                              <span className="text-gray-400">0 Proposals</span>
                              <span className="font-bold text-brand-black">{job.budget.toLocaleString()} UGX</span>
                           </div>
                        </div>
                     )) : (
                        <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                           <p className="text-gray-400">You haven't posted any gigs yet.</p>
                        </div>
                     )
                  ) : (
                     userProposals.length > 0 ? userProposals.map(prop => (
                        <div key={prop.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-brand-green/30 transition-all">
                           <div className="flex justify-between items-start mb-4">
                              <div>
                                 <h3 className="font-bold text-lg mb-1">{db.jobs.getById(prop.jobId)?.title}</h3>
                                 <div className="flex items-center gap-2 text-xs font-bold">
                                    <span className="px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 uppercase tracking-tighter">Pending</span>
                                    <span className="text-gray-400 font-medium">Bidded: {prop.bidAmount.toLocaleString()} UGX</span>
                                 </div>
                              </div>
                              <Link to={`/jobs/${prop.jobId}`} className="p-2 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                                 <ChevronRight size={20} className="text-gray-400" />
                              </Link>
                           </div>
                        </div>
                     )) : (
                        <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                           <p className="text-gray-400">You haven't applied to any gigs yet.</p>
                           <Link to="/jobs" className="text-brand-green font-bold mt-4 inline-block">Browse available gigs ➔</Link>
                        </div>
                     )
                  )}
               </div>
            </div>

            <div className="lg:col-span-1 space-y-8">
               <div className="bg-brand-black text-white p-8 rounded-3xl shadow-xl">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                     <User className="text-brand-gold" size={20} /> Your Profile
                  </h3>
                  <div className="flex items-center gap-4 mb-8">
                     <div className="w-12 h-12 rounded-2xl bg-brand-green flex items-center justify-center text-brand-gold text-xl font-bold">
                        {user.fullName[0]}
                     </div>
                     <div>
                        <div className="font-bold">{user.fullName}</div>
                        <div className="text-gray-400 text-xs">Verified {user.role}</div>
                     </div>
                  </div>
                  <div className="space-y-4 mb-6">
                     <p className="text-sm text-gray-400 line-clamp-3">{user.bio || 'No bio provided yet.'}</p>
                     <div className="flex flex-wrap gap-2 pt-2">
                        {user.skills.map(s => (
                           <span key={s} className="px-2 py-1 bg-gray-900 rounded-lg text-[10px] font-bold uppercase tracking-wider">{s}</span>
                        ))}
                     </div>
                  </div>
                  <Link to="/profile" className="btn-gold w-full block text-center py-3 text-sm">
                     Edit Profile
                  </Link>
               </div>

               <div className="bg-white border border-gray-100 p-8 rounded-3xl">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                     <MessageSquare className="text-brand-green" size={20} /> Active Chats
                  </h3>
                  <div className="text-center py-8 text-gray-400 text-sm">
                     No active conversations yet.
                  </div>
                  <Link to="/messages" className="text-brand-green font-bold text-sm block text-center mt-4">
                     Go to Messages ➔
                  </Link>
               </div>
            </div>
         </div>
      </div>
    </Layout>
  );
}

