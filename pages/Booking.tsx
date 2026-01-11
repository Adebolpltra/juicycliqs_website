
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Send, CheckCircle2, MessageCircle } from 'lucide-react';

const Booking: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    date: '',
    location: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send data to backend or use Gemini to refine
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-[#0a0a0a] px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-lg bg-[#141414] p-12 rounded-3xl border border-white/10"
        >
          <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} className="text-black" />
          </div>
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Request Received.</h2>
          <p className="text-white/60 text-lg mb-8">
            Thank you for reaching out to JuicyCliqs. Our team will review your project details and get back to you within 24 hours to finalize your booking.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="text-orange-500 font-bold hover:underline"
          >
            Submit another request
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">Reservation</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Book Your <br /><span className="text-orange-500">Session.</span></h1>
            <p className="text-white/60 text-xl leading-relaxed mb-12">
              Ready to capture something extraordinary? Tell us about your project, and we’ll craft the perfect visual experience for you.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <Calendar size={20} className="text-orange-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Flexible Scheduling</h4>
                  <p className="text-white/40 text-sm">We work around your timeline to ensure the best lighting and environment.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-orange-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Worldwide Location Scouting</h4>
                  <p className="text-white/40 text-sm">From urban jungles to remote peaks, we go where the story takes us.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-orange-500/10 border border-orange-500/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="text-orange-500" />
                <h4 className="text-white font-bold">Creative Assistant</h4>
              </div>
              <p className="text-white/60 text-sm leading-relaxed italic">
                "Not sure which service you need? Describe your event and our team will recommend the best photography or videography package for you."
              </p>
            </div>
          </div>

          <div className="bg-[#141414] p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="+1 234 567 890"
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Service Type</label>
                  <select 
                    required
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors appearance-none"
                  >
                    <option value="" disabled className="bg-black">Select a Service</option>
                    <option value="photography" className="bg-black">Photography</option>
                    <option value="videography" className="bg-black">Videography</option>
                    <option value="drone" className="bg-black">Drone / Aerial</option>
                    <option value="wedding" className="bg-black">Wedding Package</option>
                    <option value="commercial" className="bg-black">Commercial / Brand</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Preferred Date</label>
                  <div className="relative">
                    <input 
                      required
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Location</label>
                  <div className="relative">
                    <input 
                      required
                      type="text" 
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="City, State/Country"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Project Description</label>
                <textarea 
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors resize-none"
                  placeholder="Tell us about your project, vision, and any specific requirements..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-black py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 group"
              >
                Send Booking Request
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>

              <p className="text-center text-white/30 text-[10px] uppercase tracking-widest">
                By submitting, you agree to our terms and privacy policy.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
