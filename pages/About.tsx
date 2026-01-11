
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Video, Plane, Palette, Layers, Scissors, CheckCircle } from 'lucide-react';

const TeamProfile = ({ name, role, bio, skills, image, isReverse = false }: any) => (
  <div className={`flex flex-col ${isReverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center mb-24`}>
    <div className="w-full md:w-1/2">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative group"
      >
        <img src={image} className="rounded-2xl shadow-2xl w-full aspect-square object-cover" alt={name} />
        <div className="absolute inset-0 bg-orange-500 mix-blend-overlay opacity-20 rounded-2xl group-hover:opacity-0 transition-opacity"></div>
      </motion.div>
    </div>
    <div className="w-full md:w-1/2">
      <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block">{role}</span>
      <h3 className="text-4xl font-serif font-bold text-white mb-6">{name}</h3>
      <p className="text-white/70 text-lg leading-relaxed mb-8">{bio}</p>
      
      <div className="grid grid-cols-2 gap-4">
        {skills.map((skill: string) => (
          <div key={skill} className="flex items-center gap-2 text-white/80">
            <CheckCircle size={16} className="text-orange-500" />
            <span className="text-sm font-medium">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const About: React.FC = () => {
  return (
    <div className="pt-32 bg-[#0a0a0a]">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block"
        >
          Our Story
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-white mb-12"
        >
          The Heart Behind <br /> JuicyCliqs.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-white/60 text-xl max-w-3xl mx-auto leading-relaxed"
        >
          Founded on the principle of creative integrity, JuicyCliqs is more than a production house. We are a collective of visionaries dedicated to capturing the raw, the real, and the remarkable.
        </motion.p>
      </section>

      {/* Mission */}
      <section className="bg-black py-24 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-[#141414] p-10 rounded-2xl">
            <Camera className="text-orange-500 mb-6" size={40} />
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Precision</h3>
            <p className="text-white/60 leading-relaxed">Every shot is intentional. We combine technical perfection with creative intuition to deliver imagery that stands the test of time.</p>
          </div>
          <div className="bg-[#141414] p-10 rounded-2xl">
            <Video className="text-orange-500 mb-6" size={40} />
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Narrative</h3>
            <p className="text-white/60 leading-relaxed">We don't just film; we storyboard your success. Our films are structured to evoke emotion and drive your story forward.</p>
          </div>
          <div className="bg-[#141414] p-10 rounded-2xl">
            <Palette className="text-orange-500 mb-6" size={40} />
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Innovation</h3>
            <p className="text-white/60 leading-relaxed">Equipped with the latest technology, from 8K cinema cameras to FPV drones, we stay at the cutting edge of visual production.</p>
          </div>
        </div>
      </section>

      {/* Team Profiles */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Meet the Visionaries.</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
        </div>

        <TeamProfile 
          name="Alex Rivera"
          role="Lead Cinematographer / Creative Director"
          bio="A passionate cinematographer with years of experience capturing emotional, cinematic visuals for weddings, events, music videos, documentaries, and commercials. Skilled in storytelling, lighting, drone cinematography, and professional video editing."
          image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
          skills={["Cinematic storytelling", "Drone videography", "Event & wedding films", "Music videos", "Color grading", "Professional editing"]}
        />

        <TeamProfile 
          name="Sarah Chen"
          role="Lead Photographer"
          bio="A creative professional photographer specializing in portraits, fashion, lifestyle, commercial, and event photography. Known for capturing authentic moments, clean compositions, and timeless imagery."
          image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"
          skills={["Portrait photography", "Fashion & lifestyle shoots", "Event coverage", "Studio & outdoor shoots", "Photo retouching"]}
          isReverse={true}
        />
      </section>
    </div>
  );
};

export default About;
