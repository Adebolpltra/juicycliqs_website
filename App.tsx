
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Camera, 
  Video, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Youtube, 
  Calendar, 
  ChevronRight,
  ArrowRight,
  Star,
  PlayCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Pages (defined in separate changes but imported here)
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Contact from './pages/Contact';

// Logo component for reusability
const Logo = ({ className = "h-12 w-auto" }: { className?: string }) => (
  <img 
    src="https://raw.githubusercontent.com/ai-gen-images/logos/main/juicy-cliqs-logo.png" 
    alt="JuicyCliqs Logo" 
    className={`${className} object-contain brightness-0 invert`} 
    onError={(e) => {
      // Fallback if external source is unavailable - using a stylized text version that matches the brand
      e.currentTarget.style.display = 'none';
      e.currentTarget.parentElement!.innerHTML = '<span class="font-serif text-2xl font-bold text-white">Juicy<span class="text-orange-500">Cliqs</span></span>';
    }}
  />
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center group transition-transform hover:scale-105 active:scale-95">
          <Logo className={isScrolled ? "h-10" : "h-14"} />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-sm font-medium tracking-wide hover:text-orange-500 transition-colors ${location.pathname === link.path ? 'text-orange-500' : 'text-white/80'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/booking" className="bg-orange-500 hover:bg-orange-600 text-black px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-orange-500/20 active:scale-95">
            Book a Session
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="text-xl font-medium text-white/80 hover:text-orange-500 border-b border-white/5 pb-4"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/booking" 
                className="bg-orange-500 text-black text-center px-5 py-4 rounded-full font-bold text-lg shadow-xl"
                onClick={() => setIsOpen(false)}
              >
                Book a Session
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="mb-8 block">
            <Logo className="h-16" />
          </Link>
          <p className="text-white/60 max-w-md leading-relaxed mb-8 text-lg font-light">
            Premium cinematography and photography dedicated to capturing the moments that matter most. Based in London, available worldwide for discerning clients and brands.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all group">
              <Instagram size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all group">
              <Twitter size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all group">
              <Youtube size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 text-xs uppercase tracking-[0.2em]">Navigation</h4>
          <ul className="space-y-4">
            <li><Link to="/portfolio" className="text-white/60 hover:text-orange-500 transition-colors">Portfolio</Link></li>
            <li><Link to="/services" className="text-white/60 hover:text-orange-500 transition-colors">Services</Link></li>
            <li><Link to="/about" className="text-white/60 hover:text-orange-500 transition-colors">The Team</Link></li>
            <li><Link to="/booking" className="text-white/60 hover:text-orange-500 transition-colors">Book Now</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 text-xs uppercase tracking-[0.2em]">Contact</h4>
          <ul className="space-y-4">
            <li className="text-white/60">hello@juicycliqs.com</li>
            <li className="text-white/60">+44 7912 345678</li>
            <li className="text-white/60">London, United Kingdom</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/40 text-sm">© 2024 JuicyCliqs Media. All rights reserved.</p>
        <div className="flex gap-6 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col selection:bg-orange-500 selection:text-black">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
