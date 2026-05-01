import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X, Briefcase, User, LogOut, MessageSquare, PlusCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-bottom border-brand-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center">
                <Briefcase className="text-brand-gold w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter">
                Ug<span className="text-brand-green">Gigs</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/jobs" className="hover:text-brand-green transition-colors">Find Gigs</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="hover:text-brand-green transition-colors">Dashboard</Link>
                <Link to="/messages" className="hover:text-brand-green transition-colors flex items-center gap-1">
                  <MessageSquare size={16} /> Messages
                </Link>
                {user.role === 'client' && (
                  <Link to="/jobs/post" className="btn-primary flex items-center gap-2 py-2 px-4 text-sm scale-95">
                    <PlusCircle size={18} /> Post a Gig
                  </Link>
                )}
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <Link to="/profile" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center overflow-hidden">
                      {user.avatarUrl ? (
                         <img src={user.avatarUrl} alt={user.fullName} className="w-full h-full object-cover" />
                      ) : (
                        <User size={16} className="text-brand-green" />
                      )}
                    </div>
                    <span className="group-hover:text-brand-green transition-colors">{user.fullName.split(' ')[0]}</span>
                  </Link>
                  <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="hover:text-brand-green transition-colors px-4 py-2">Log In</Link>
                <Link to="/signup" className="btn-primary py-2 px-6 text-sm">Join UgGigs</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 flex flex-col gap-4 shadow-xl"
          >
            <Link to="/jobs" onClick={() => setIsOpen(false)} className="text-lg font-medium p-2">Find Gigs</Link>
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-lg font-medium p-2">Dashboard</Link>
                <Link to="/messages" onClick={() => setIsOpen(false)} className="text-lg font-medium p-2">Messages</Link>
                {user.role === 'client' && (
                  <Link to="/jobs/post" onClick={() => setIsOpen(false)} className="btn-primary text-center">Post a Gig</Link>
                )}
                <Link to="/profile" onClick={() => setIsOpen(false)} className="text-lg font-medium p-2">Profile</Link>
                <button onClick={handleLogout} className="text-lg font-medium p-2 text-red-500 text-left">Log Out</button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                <Link to="/login" onClick={() => setIsOpen(false)} className="btn-secondary text-center">Log In</Link>
                <Link to="/signup" onClick={() => setIsOpen(false)} className="btn-primary text-center">Join Now</Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
