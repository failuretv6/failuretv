import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { db } from '../services/db';
import { Job } from '../types';
import { Search, Filter, MapPin, Clock, DollarSign, Tag, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { formatDistanceToNow } from 'date-fns';

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  useEffect(() => {
    const allJobs = db.jobs.getAll();
    setJobs(allJobs);
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || job.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Web Development', 'Graphic Design', 'Writing', 'Marketing', 'Campus Gigs', 'Administrative'];

  return (
    <Layout>
      <div className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-display font-bold mb-6">Browse Gigs</h1>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search for jobs (e.g. 'React developer', 'Logo design')"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <select 
                className="appearance-none bg-gray-50 border-none px-6 py-4 pr-12 rounded-2xl focus:ring-2 focus:ring-brand-green/20 outline-none cursor-pointer font-medium"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <Filter className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-500 font-medium">Showing {filteredJobs.length} results</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-green/30 transition-all flex flex-col md:flex-row justify-between gap-6"
              >
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-4 text-xs font-bold text-brand-green uppercase tracking-wider">
                     <Tag size={14} /> {job.category}
                  </div>
                  <Link to={`/jobs/${job.id}`} className="block">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-green transition-colors">{job.title}</h3>
                  </Link>
                  <p className="text-gray-600 line-clamp-2 mb-6 max-w-2xl">{job.description}</p>
                  
                  <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Clock size={16} /> {formatDistanceToNow(job.createdAt)} ago
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                      <Briefcase size={16} /> {job.clientName || 'Anonymous Client'}
                    </div>
                    <div className="flex items-center gap-1.5 font-extrabold text-brand-black">
                       <DollarSign size={16} className="text-brand-green" /> {job.budget.toLocaleString()} UGX
                    </div>
                  </div>
                </div>
                
                <div className="flex md:flex-col justify-between md:justify-center gap-4">
                  <Link to={`/jobs/${job.id}`} className="btn-primary py-3 px-8 text-center text-sm">
                    View Details
                  </Link>
                  <button className="p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors hidden md:block">
                     <Search size={20} className="text-gray-400" />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Search size={24} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold mb-2">No gigs found</h3>
              <p className="text-gray-500">Try adjusting your search or category filters.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
