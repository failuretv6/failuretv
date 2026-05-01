import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { db } from '../services/db';
import { Job, Proposal } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { Clock, DollarSign, Tag, Briefcase, ChevronLeft, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [job, setJob] = useState<Job | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [bidAmount, setBidAmount] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      const foundJob = db.jobs.getById(id);
      if (foundJob) {
        setJob(foundJob);
        setProposals(db.proposals.getByJobId(id));
      } else {
        navigate('/jobs');
      }
    }
  }, [id, navigate]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'freelancer') return;
    
    setSubmitting(true);
    const newProposal: Proposal = {
      id: `p_${Date.now()}`,
      jobId: job!.id,
      freelancerId: user.id,
      freelancerName: user.fullName,
      bidAmount: Number(bidAmount),
      coverLetter,
      status: 'pending',
      createdAt: Date.now()
    };
    
    db.proposals.add(newProposal);
    setProposals([...proposals, newProposal]);
    
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        setShowApplyModal(false);
        setSuccess(false);
        setBidAmount('');
        setCoverLetter('');
      }, 2000);
    }, 1000);
  };

  if (!job) return null;

  const hasApplied = user && proposals.some(p => p.freelancerId === user.id);

  return (
    <Layout>
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/jobs" className="flex items-center gap-2 text-gray-500 hover:text-brand-green transition-colors mb-4 font-medium sm">
            <ChevronLeft size={16} /> Back to Gigs
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-brand-green uppercase tracking-wider">
                <Tag size={14} /> {job.category}
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-brand-black mb-2">{job.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1"><Clock size={14} /> Posted {new Date(job.createdAt).toLocaleDateString()}</div>
                <div className="flex items-center gap-1 font-bold text-brand-black"><DollarSign size={14} className="text-brand-green" /> {job.budget.toLocaleString()} UGX</div>
              </div>
            </div>
            {user?.role === 'freelancer' && !hasApplied && (
               <button onClick={() => setShowApplyModal(true)} className="btn-primary w-full md:w-auto px-10 py-4 shadow-lg shadow-brand-green/20">
                  Apply for this Gig
               </button>
            )}
            {hasApplied && (
               <div className="bg-brand-green/10 text-brand-green px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                  <CheckCircle2 size={18} /> Proposal submitted
               </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm mb-12">
              <h2 className="text-xl font-bold mb-6 pb-4 border-b border-gray-50">Gig Description</h2>
              <div className="prose prose-brand text-gray-600 leading-relaxed max-w-none whitespace-pre-wrap">
                {job.description}
              </div>
            </div>

            {user?.role === 'client' && user.id === job.postedBy && (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                 <div className="p-8 border-b border-gray-50 bg-gray-50/50">
                    <h2 className="text-xl font-bold">Proposals ({proposals.length})</h2>
                 </div>
                 <div className="divide-y divide-gray-50">
                    {proposals.length > 0 ? proposals.map(prop => (
                      <div key={prop.id} className="p-8 hover:bg-gray-50 transition-colors">
                         <div className="flex justify-between items-start mb-4">
                            <div>
                               <h4 className="font-bold text-lg">{prop.freelancerName}</h4>
                               <p className="text-sm text-gray-500">Bid Amount: <span className="font-bold text-brand-black">{prop.bidAmount.toLocaleString()} UGX</span></p>
                            </div>
                            <Link to={`/messages?user=${prop.freelancerId}`} className="btn-secondary py-2 px-4 text-xs">
                               Message
                            </Link>
                         </div>
                         <p className="text-gray-600 text-sm italic">{prop.coverLetter}</p>
                      </div>
                    )) : (
                      <div className="p-12 text-center text-gray-400">
                         No proposals yet for this gig.
                      </div>
                    )}
                 </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
             <div className="bg-brand-black text-white p-8 rounded-3xl shadow-xl sticky top-28">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                   <Briefcase className="text-brand-gold" size={20} /> Client Info
                </h3>
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-12 h-12 rounded-2xl bg-brand-green/20 flex items-center justify-center text-brand-gold text-xl font-bold">
                      {job.clientName?.[0] || 'C'}
                   </div>
                   <div>
                      <div className="font-bold">{job.clientName || 'David Mukasa'}</div>
                      <div className="text-gray-400 text-xs">Kampala, Uganda</div>
                   </div>
                </div>
                <div className="space-y-4 mb-8">
                   <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Rating</span>
                      <span className="text-brand-gold font-bold">5.0 ★</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Gigs Posted</span>
                      <span className="font-bold">12</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Hire Rate</span>
                      <span className="font-bold">85%</span>
                   </div>
                </div>
                {!user && (
                   <Link to="/login" className="btn-gold w-full block text-center py-4">
                      Log in to Apply
                   </Link>
                )}
             </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               exit={{ opacity: 0 }}
               onClick={() => !submitting && setShowApplyModal(false)}
               className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm"
             />
             <motion.div
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="bg-white rounded-3xl w-full max-w-xl relative z-10 overflow-hidden shadow-2xl"
             >
                {success ? (
                   <div className="p-12 text-center">
                      <div className="w-20 h-20 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-green">
                         <CheckCircle2 size={48} />
                      </div>
                      <h2 className="text-3xl font-display font-bold mb-4">Submission Successful!</h2>
                      <p className="text-gray-600">Your proposal has been sent to the client.</p>
                   </div>
                ) : (
                  <form onSubmit={handleApply} className="p-8 md:p-10">
                     <h2 className="text-3xl font-display font-bold mb-2">Submit Proposal</h2>
                     <p className="text-gray-500 mb-8">Great gig! Tell the client why you're a good fit.</p>
                     
                     <div className="mb-6">
                        <label className="block text-sm font-bold mb-2">Your Bid Amount (UGX)</label>
                        <div className="relative">
                           <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                           <input 
                              required
                              type="number" 
                              className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none"
                              placeholder="e.g. 1500000"
                              value={bidAmount}
                              onChange={(e) => setBidAmount(e.target.value)}
                           />
                        </div>
                     </div>

                     <div className="mb-8">
                        <label className="block text-sm font-bold mb-2">Cover Letter</label>
                        <textarea 
                           required
                           rows={6}
                           className="w-full px-4 py-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none resize-none"
                           placeholder="Explain your expertise and how you'll help..."
                           value={coverLetter}
                           onChange={(e) => setCoverLetter(e.target.value)}
                        />
                     </div>

                     <div className="flex gap-4">
                        <button 
                           type="button"
                           disabled={submitting}
                           onClick={() => setShowApplyModal(false)}
                           className="flex-1 py-4 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-colors"
                        >
                           Cancel
                        </button>
                        <button 
                           type="submit"
                           disabled={submitting}
                           className="flex-1 btn-primary py-4 font-bold flex items-center justify-center gap-2"
                        >
                           {submitting ? 'Submitting...' : <><Send size={18} /> Send Proposal</>}
                        </button>
                     </div>
                  </form>
                )}
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
