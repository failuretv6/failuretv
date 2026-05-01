import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Briefcase, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(email);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or account does not exist.');
    }
  };

  return (
    <Layout>
      <div className="flex-grow flex items-center justify-center py-20 bg-brand-cream lg:bg-white relative overflow-hidden px-4">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 -z-10" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-brand-black/5"
        >
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-brand-green flex items-center justify-center rounded-2xl mx-auto mb-6 shadow-xl shadow-brand-green/20">
              <Briefcase className="text-brand-gold w-8 h-8" />
            </div>
            <h1 className="text-3xl font-display font-bold mb-2 tracking-tight">Welcome Back</h1>
            <p className="text-gray-500">Log in to your UgGigs account</p>
          </div>

          {error && (
            <motion.div 
               initial={{ opacity: 0, x: -10 }} 
               animate={{ opacity: 1, x: 0 }}
               className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 text-red-700 flex items-center gap-3 rounded-lg text-sm font-medium"
            >
               <AlertCircle size={18} /> {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-brand-black mb-2 px-1">Email Address</label>
              <div className="relative">
                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                 <input 
                   required
                   type="email" 
                   className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all placeholder:text-gray-400"
                   placeholder="e.g. david@mukasa.com"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                 />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 px-1">
                 <label className="block text-sm font-bold text-brand-black">Password</label>
                 <Link to="#" className="text-xs font-semibold text-brand-green hover:underline">Forgot Password?</Link>
              </div>
              <div className="relative">
                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                 <input 
                   required
                   type={showPassword ? "text" : "password"} 
                   className="w-full pl-12 pr-12 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all placeholder:text-gray-400"
                   placeholder="••••••••"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                 />
                 <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-green transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-4 text-lg font-bold shadow-lg shadow-brand-green/20">
              Log In
            </button>
          </form>

          <div className="mt-10 text-center">
             <p className="text-gray-500 text-sm">
                Don't have an account? <Link to="/signup" className="text-brand-green font-bold hover:underline">Sign up for free</Link>
             </p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
