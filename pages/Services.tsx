
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import { Camera, Video, Plane, Layers, Palette, Scissors, Zap, Heart } from 'lucide-react';

const iconMap: any = {
  camera: Camera,
  video: Video,
  plane: Plane,
  edit: Layers,
};

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Bespoke Visual Solutions.</h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            From high-fashion editorial photography to cinematic drone coverage, we provide end-to-end production for every creative need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-[#141414] rounded-3xl overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={service.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80" alt={service.title} />
                </div>
                <div className="p-10">
                  <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-6 text-black -mt-16 relative z-10 shadow-xl group-hover:rotate-6 transition-transform">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-white/60 text-lg leading-relaxed mb-8">{service.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {['Professional Gear', '4K/8K Resolution', 'Quick Turnaround', 'Creative Consulting'].map(feature => (
                      <li key={feature} className="flex items-center gap-3 text-white/40 text-sm">
                        <Zap size={14} className="text-orange-500" /> {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to="/booking" className="inline-flex items-center gap-2 text-white font-bold hover:text-orange-500 transition-colors">
                    Inquire About Service <Heart size={16} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Production Process */}
      <section className="py-24 mt-24 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-20">Our Cinematic Process.</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Understanding your vision and project goals.' },
              { step: '02', title: 'Pre-Production', desc: 'Storyboarding, location scouting, and planning.' },
              { step: '03', title: 'Production', desc: 'Capturing the magic with top-tier equipment.' },
              { step: '04', title: 'Post-Production', desc: 'Editing, color grading, and final delivery.' }
            ].map((p, i) => (
              <div key={i} className="relative p-8 bg-[#141414] rounded-2xl border border-white/5">
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-7xl font-serif font-bold text-white/5 pointer-events-none">{p.step}</span>
                <h4 className="text-xl font-bold text-orange-500 mb-4">{p.title}</h4>
                <p className="text-white/60 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
