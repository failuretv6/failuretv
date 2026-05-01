import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Search, MapPin, CheckCircle2, TrendingUp, Users, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const featuredGigs = [
    { id: 'j1', title: 'Mobile App for Sacco', category: 'Dev', budget: '2,500,000 UGX' },
    { id: 'j2', title: 'Content Writer for Travel Blog', category: 'Writing', budget: '400,000 UGX' },
    { id: 'j3', title: 'Data Entry for Research', category: 'Admin', budget: '150,000 UGX' }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green text-sm font-semibold mb-6">
                < Zap size={14} /> The #1 Platform for Ugandan Talent
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-black mb-8 leading-[1.1] tracking-tight">
                Hire the Best Skilled <span className="text-brand-green italic">Freelancers</span> in Uganda
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                Connect with vetted professionals for tech, writing, design, and local gigs. Fast, secure, and built for the Ugandan market.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/jobs" className="btn-primary flex items-center justify-center gap-2 px-8 py-4 text-lg">
                Find Gigs
              </Link>
              <Link to="/signup" className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 text-lg">
                Join as Freelancer
              </Link>
            </motion.div>
          </div>

          <motion.div
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="mt-16 relative"
          >
            <div className="absolute inset-0 flex items-center justify-center -z-10">
               <div className="w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-3xl opacity-50 overflow-hidden" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
               <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                    <TrendingUp size={24} />
                  </div>
                  <div className="font-bold text-2xl">10k+</div>
                  <div className="text-gray-500 text-sm">Gigs Posted</div>
               </div>
               <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                    <Users size={24} />
                  </div>
                  <div className="font-bold text-2xl">5k+</div>
                  <div className="text-gray-500 text-sm">Active Freelancers</div>
               </div>
               <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <MapPin size={24} />
                  </div>
                  <div className="font-bold text-2xl">All Cities</div>
                  <div className="text-gray-500 text-sm">Across Uganda</div>
               </div>
               <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                    <CheckCircle2 size={24} />
                  </div>
                  <div className="font-bold text-2xl">Verified</div>
                  <div className="text-gray-500 text-sm">Secure Hiring</div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-display font-bold mb-4">Trending Gigs</h2>
              <p className="text-gray-600">The most popular projects available right now.</p>
            </div>
            <Link to="/jobs" className="text-brand-green font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              View all 2,400+ gigs ➔
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredGigs.map((gig, idx) => (
              <motion.div
                key={gig.id}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider">{gig.category}</span>
                  <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                    <Zap size={16} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 line-clamp-2">{gig.title}</h3>
                <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                  <div className="text-brand-green font-bold text-lg">{gig.budget}</div>
                  <Link to={`/jobs/${gig.id}`} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <TrendingUp size={20} className="text-gray-400" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Categories */}
      <section className="py-24 bg-brand-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold mb-16 text-center">Local Job Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
             {['Tech & Dev', 'Campus Gigs', 'Small Biz', 'Writing', 'Design', 'Marketing'].map(cat => (
               <div key={cat} className="group cursor-pointer">
                  <div className="aspect-square bg-gray-900 rounded-3xl mb-4 flex items-center justify-center border border-gray-800 group-hover:border-brand-green transition-all group-hover:bg-brand-green/10">
                    <span className="text-brand-gold font-bold text-lg">{(cat[0] + cat[1]).toUpperCase()}</span>
                  </div>
                  <p className="text-center font-medium group-hover:text-brand-gold transition-colors">{cat}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
