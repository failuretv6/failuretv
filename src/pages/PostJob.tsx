import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { db } from '../services/db';
import { Briefcase, Send, DollarSign, Tag, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PostJob() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (loading) return null;
  if (!user || user.role !== 'client') return <Navigate to="/" />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const newJob = {
      id: `j_${Date.now()}`,
      title,
      category,
      budget: Number(budget),
      description,
      postedBy: user.id,
      status: 'open' as const,
      createdAt: Date.now(),
      clientName: user.fullName
    };
    
    db.jobs.add(newJob);
    
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 1000);
  };

  const categories = ['Web Development', 'Graphic Design', 'Writing', 'Marketing', 'Campus Gigs', 'Administrative', 'Legal', 'Sales'];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">Post a New <span className="text-brand-green italic">Gig</span></h1>
          <p className="text-gray-500 text-lg">Describe what you need and get top talent applying within minutes.</p>
        </div>

        <div className="bg-white rounded-[3rem] border border-gray-100 shadow-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-20 text-center"
              >
                <div className="w-24 h-24 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-8 text-brand-green">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-4xl font-display font-bold mb-4">Gig Posted!</h2>
                <p className="text-gray-600 text-lg">Your project is now live on UgGigs. Redirecting to your dashboard...</p>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                onSubmit={handleSubmit} 
                className="p-8 md:p-12 space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold mb-3 flex items-center gap-2">
                      <FileText size={16} className="text-brand-green" /> Job Title
                    </label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all text-lg"
                      placeholder="e.g. Need a Logo for my new Restaurant in Jinja"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-3 flex items-center gap-2">
                      <Tag size={16} className="text-brand-green" /> Category
                    </label>
                    <select 
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all cursor-pointer"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-3 flex items-center gap-2">
                      <DollarSign size={16} className="text-brand-green" /> Budget (UGX)
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        required
                        type="number" 
                        className="w-full pl-12 pr-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                        placeholder="e.g. 500000"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold mb-3 flex items-center gap-2">
                       <Briefcase size={16} className="text-brand-green" /> Job Description
                    </label>
                    <textarea 
                      required
                      rows={8}
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all resize-none"
                      placeholder="Tell us about the project, skills required, and expectations..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    disabled={submitting}
                    className="btn-primary w-full py-5 text-xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-brand-green/20"
                  >
                    {submitting ? 'Posting your Gig...' : <><Send size={24} /> Post Gig Now</>}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
