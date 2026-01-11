
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Youtube, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Get In Touch.</h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
            Have a question or a specific vision? We're here to help you bring it to life. Reach out directly or through our socials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="bg-[#141414] p-10 rounded-2xl text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mb-6">
              <Mail className="text-orange-500" size={28} />
            </div>
            <h4 className="text-white font-bold mb-2">Email Us</h4>
            <p className="text-white/40 mb-4">Direct collaboration inquiries</p>
            <a href="mailto:hello@juicycliqs.com" className="text-xl text-white font-serif hover:text-orange-500 transition-colors">hello@juicycliqs.com</a>
          </div>

          <div className="bg-[#141414] p-10 rounded-2xl text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mb-6">
              <Phone className="text-orange-500" size={28} />
            </div>
            <h4 className="text-white font-bold mb-2">Call Us</h4>
            <p className="text-white/40 mb-4">Mon - Fri, 9am - 6pm GMT</p>
            <a href="tel:+447912345678" className="text-xl text-white font-serif hover:text-orange-500 transition-colors">+44 7912 345678</a>
          </div>

          <div className="bg-[#141414] p-10 rounded-2xl text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mb-6">
              <MapPin className="text-orange-500" size={28} />
            </div>
            <h4 className="text-white font-bold mb-2">Visit Us</h4>
            <p className="text-white/40 mb-4">By appointment only</p>
            <span className="text-xl text-white font-serif">Shoreditch, London, UK</span>
          </div>
        </div>

        <div className="flex justify-center gap-12 border-t border-white/5 pt-16">
          <a href="#" className="flex flex-col items-center gap-3 group">
            <Instagram size={32} className="text-white/20 group-hover:text-orange-500 transition-colors" />
            <span className="text-xs uppercase tracking-widest font-bold text-white/40 group-hover:text-white transition-colors">Instagram</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-3 group">
            <Youtube size={32} className="text-white/20 group-hover:text-orange-500 transition-colors" />
            <span className="text-xs uppercase tracking-widest font-bold text-white/40 group-hover:text-white transition-colors">YouTube</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-3 group">
            <Twitter size={32} className="text-white/20 group-hover:text-orange-500 transition-colors" />
            <span className="text-xs uppercase tracking-widest font-bold text-white/40 group-hover:text-white transition-colors">Twitter</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
