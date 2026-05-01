import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Briefcase, ChevronRight, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from '../types';

export default function Signup() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>('freelancer');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    await signup({
      email,
      fullName,
      role,
      skills: [],
      bio: ''
    });
    navigate('/dashboard');
  };

  return (
    <Layout>
      <div className="flex-grow flex items-center justify-center py-20 bg-brand-cream relative overflow-hidden px-4">
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(#15803d10_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-xl bg-white p-8 md:p-12 rounded-[3rem] border border-gray-100 shadow-2xl"
        >
          {step === 1 ? (
             <div>
                <h1 className="text-4xl font-display font-bold mb-4 tracking-tight">Join as a <span className="text-brand-green italic">Client</span> or <span className="text-brand-gold italic">Freelancer</span></h1>
                <p className="text-gray-500 mb-10">Select your role to get started.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                   <button 
                     onClick={() => setRole('freelancer')}
                     className={`p-8 rounded-[2rem] border-2 text-left transition-all group ${role === 'freelancer' ? 'border-brand-green bg-brand-green/5' : 'border-gray-100 hover:border-brand-green/30'}`}
                   >
                     <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center transition-colors ${role === 'freelancer' ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-brand-green/10 group-hover:text-brand-green'}`}>
                        <User size={24} />
                     </div>
                     <h3 className="font-bold text-xl mb-2">I am a Freelancer</h3>
                     <p className="text-sm text-gray-500 leading-relaxed">I want to work on exciting projects and earn money.</p>
                   </button>

                   <button 
                     onClick={() => setRole('client')}
                     className={`p-8 rounded-[2rem] border-2 text-left transition-all group ${role === 'client' ? 'border-brand-green bg-brand-green/5' : 'border-gray-100 hover:border-brand-green/30'}`}
                   >
                     <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center transition-colors ${role === 'client' ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-brand-green/10 group-hover:text-brand-green'}`}>
                        <Briefcase size={24} />
                     </div>
                     <h3 className="font-bold text-xl mb-2">I am a Client</h3>
                     <p className="text-sm text-gray-500 leading-relaxed">I want to hire talented Ugandans for my projects.</p>
                   </button>
                </div>

                <button 
                  onClick={() => setStep(2)}
                  className="btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-2 group"
                >
                  Create Account <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
             </div>
          ) : (
            <form onSubmit={handleSignup}>
               <button onClick={() => setStep(1)} className="text-sm font-semibold text-gray-400 hover:text-brand-green mb-8 flex items-center gap-1">
                  ← Back to role selection
               </button>
               <h1 className="text-4xl font-display font-bold mb-2 tracking-tight">Create your account</h1>
               <p className="text-gray-500 mb-10 capitalize">Joining as a {role}</p>

               <div className="space-y-6 mb-10">
                  <div>
                    <label className="block text-sm font-bold text-brand-black mb-2 px-1">Full Name</label>
                    <div className="relative">
                       <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                       <input 
                         required
                         type="text" 
                         className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                         placeholder="e.g. David Mukasa"
                         value={fullName}
                         onChange={(e) => setFullName(e.target.value)}
                       />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-black mb-2 px-1">Email Address</label>
                    <div className="relative">
                       <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                       <input 
                         required
                         type="email" 
                         className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                         placeholder="e.g. david@mukasa.com"
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                       />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-black mb-2 px-1">Password</label>
                    <input 
                       required
                       type="password" 
                       className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                       placeholder="Create a secure password"
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
               </div>

               <button type="submit" className="btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-2">
                 <UserPlus size={20} /> Join UgGigs
               </button>

               <p className="text-center text-gray-500 text-sm mt-8">
                  By joining, you agree to our <Link to="#" className="font-bold underline">Terms</Link> and <Link to="#" className="font-bold underline">Privacy Policy</Link>.
               </p>
            </form>
          )}

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
             <p className="text-gray-500 text-sm">
                Already have an account? <Link to="/login" className="text-brand-green font-bold hover:underline">Log In</Link>
             </p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
