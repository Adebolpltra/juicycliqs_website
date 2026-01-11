
import React from 'react';
import { motion } from 'framer-motion';
// Added ChevronRight and Calendar to the imported icons
import { ArrowRight, PlayCircle, Star, Quote, ChevronRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, PORTFOLIO, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Cinematic Background Video/Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-black/60 bg-gradient-to-b from-transparent via-black/20 to-black"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight"
          >
            Capturing Moments. <br />
            <span className="text-orange-500 italic">Creating Stories.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-white/80 font-light mb-10 max-w-2xl mx-auto"
          >
            Professional Photography & Cinematic Videography for those who value the extraordinary.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/booking" className="group bg-orange-500 text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all hover:bg-orange-600 hover:scale-105">
              Book a Session
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/portfolio" className="group bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all hover:bg-white/20">
              View Portfolio
            </Link>
          </motion.div>
        </div>

        {/* Floating element: Cinematic Reel */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent animate-pulse"></div>
          <span className="text-[10px] uppercase tracking-widest text-white/50 font-medium">Scroll to explore</span>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop" 
              className="rounded-2xl shadow-2xl z-10 relative w-full aspect-[4/5] object-cover"
              alt="Brand Intro"
            />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">Our Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
              Visual excellence that transcends the lens.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              At JuicyCliqs, we believe every frame should tell a story. Whether it’s the quiet intimacy of a wedding vow or the high-octane energy of a brand launch, we capture the essence that words often miss.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-3xl font-serif font-bold text-white">500+</h4>
                <p className="text-white/40 text-sm uppercase">Projects Completed</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif font-bold text-white">10+</h4>
                <p className="text-white/40 text-sm uppercase">Years Excellence</p>
              </div>
            </div>
            <Link to="/about" className="text-white font-bold flex items-center gap-2 hover:text-orange-500 transition-colors">
              Read Our Story <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">Portfolio Highlights</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white">Recent Work.</h2>
          </div>
          <Link to="/portfolio" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-3 rounded-full font-bold transition-all">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO.slice(0, 6).map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl bg-[#141414]"
            >
              <img 
                src={item.thumbnail} 
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                alt={item.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">{item.category}</span>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">{item.title}</h3>
                {item.type === 'video' && (
                  <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
                    <PlayCircle size={16} /> Cinematic Film
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brands Slider Placeholder */}
      <section className="py-16 bg-[#0a0a0a] border-y border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap gap-16 animate-infinite-scroll">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="text-white/20 text-3xl font-serif font-bold italic grayscale opacity-50 hover:opacity-100 transition-opacity flex items-center">
              BRAND_LOGO_{i}
            </div>
          ))}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i + 6} className="text-white/20 text-3xl font-serif font-bold italic grayscale opacity-50 hover:opacity-100 transition-opacity flex items-center">
              BRAND_LOGO_{i}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <Quote size={48} className="text-orange-500 mx-auto mb-8 opacity-40" />
          <h2 className="text-4xl font-serif font-bold text-white mb-16">What Our Clients Say.</h2>
          
          <div className="grid grid-cols-1 gap-12">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <p className="text-2xl md:text-3xl text-white/90 italic font-light leading-relaxed mb-8">
                  "{t.text}"
                </p>
                <div className="flex items-center justify-center gap-4">
                  <img src={t.image} className="w-12 h-12 rounded-full grayscale" alt={t.name} />
                  <div className="text-left">
                    <p className="text-white font-bold">{t.name}</p>
                    <p className="text-orange-500 text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 bg-orange-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-black mb-4">Let's create something unforgettable.</h2>
            <p className="text-black/80 text-xl font-medium">Ready to start your project? We’re just one click away.</p>
          </div>
          <Link to="/booking" className="bg-black text-white px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform flex items-center gap-3">
            Book Now <Calendar size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
