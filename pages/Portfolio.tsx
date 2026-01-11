
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Maximize2 } from 'lucide-react';
import { PORTFOLIO } from '../constants';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Wedding', 'Event', 'Fashion', 'Portrait', 'Lifestyle', 'Music Video', 'Commercial'];

  const filteredItems = PORTFOLIO.filter(item => {
    const typeMatch = filter === 'all' || item.type === filter;
    const catMatch = selectedCategory === 'All' || item.category === selectedCategory || (selectedCategory === 'Event' && item.category.includes('Event'));
    return typeMatch && catMatch;
  });

  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Our Works.</h1>
          
          {/* Main Filters */}
          <div className="flex justify-center gap-4 mb-8">
            <button 
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full font-bold transition-all border ${filter === 'all' ? 'bg-orange-500 text-black border-orange-500' : 'bg-transparent text-white border-white/20 hover:border-orange-500'}`}
            >
              All Media
            </button>
            <button 
              onClick={() => setFilter('photo')}
              className={`px-6 py-2 rounded-full font-bold transition-all border ${filter === 'photo' ? 'bg-orange-500 text-black border-orange-500' : 'bg-transparent text-white border-white/20 hover:border-orange-500'}`}
            >
              Photography
            </button>
            <button 
              onClick={() => setFilter('video')}
              className={`px-6 py-2 rounded-full font-bold transition-all border ${filter === 'video' ? 'bg-orange-500 text-black border-orange-500' : 'bg-transparent text-white border-white/20 hover:border-orange-500'}`}
            >
              Videography
            </button>
          </div>

          {/* Sub Categories */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs uppercase tracking-widest font-bold px-4 py-2 rounded-full transition-all ${selectedCategory === cat ? 'text-orange-500 bg-orange-500/10' : 'text-white/40 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-[#141414] cursor-pointer"
              >
                <img 
                  src={item.thumbnail} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                  alt={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">{item.category}</span>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.type === 'video' ? <PlayCircle size={20} className="text-white" /> : <Maximize2 size={18} className="text-white" />}
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-white/40 font-serif italic text-2xl">
            No projects found in this category...
          </div>
        )}
      </section>
    </div>
  );
};

export default Portfolio;
