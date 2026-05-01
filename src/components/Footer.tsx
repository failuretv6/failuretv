import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center">
                <Briefcase className="text-brand-gold w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter">
                Ug<span className="text-white">Gigs</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The #1 marketplace for skilled Ugandans. Connecting local talent with business opportunities nationwide.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-brand-green/20 hover:border-brand-green transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-brand-green/20 hover:border-brand-green transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-brand-green/20 hover:border-brand-green transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-6">For Freelancers</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/jobs" className="hover:text-brand-gold transition-colors">Browse Gigs</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Success Stories</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Freelancer Support</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Skills Verification</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-6">For Clients</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/jobs/post" className="hover:text-brand-gold transition-colors">Post a Gig</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">How to Hire</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Project Security</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Business Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Terms of Service</Link></li>
              <li className="flex items-center gap-2"><Mail size={16} /> help@uggigs.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs text-center">
            &copy; {new Date().getFullYear()} UgGigs. All rights reserved. Registered in Uganda.
          </p>
          <div className="flex gap-6 text-gray-500 text-xs">
            <span>Built with local love 🇺🇬</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
