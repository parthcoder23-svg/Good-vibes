import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Instagram, 
  MapPin, 
  Clock, 
  Scissors, 
  Sparkles, 
  Heart, 
  Menu, 
  X, 
  ChevronRight,
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import { SERVICES, MAKEUP_SERVICES, BEAUTY_PACKAGES, GALLERY_IMAGES } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex flex-col">
            <span className={`text-xl sm:text-2xl font-display font-bold tracking-tighter ${scrolled ? 'text-gold' : 'text-white'}`}>
              GOOD VIBES
            </span>
            <span className={`text-[10px] uppercase tracking-[0.2em] font-medium ${scrolled ? 'text-slate-500' : 'text-white/80'}`}>
              Beauty Spa & Academy
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-gold ${scrolled ? 'text-slate-700' : 'text-white'}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-slate-700' : 'text-white'} p-2`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-gold hover:bg-slate-50"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/salon-interior-main/1920/1080"
          alt="Salon Interior"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-white font-bold mb-6 tracking-tight">
            Good Vibes <br />
            <span className="text-gold-light italic font-normal">Beauty Spa & Academy</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            A professional beauty sanctuary in Sarjapura, Bangalore. 
            Offering luxury spa treatments, advanced hair care, and expert makeup services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="px-8 py-4 bg-gold text-white font-medium rounded-full hover:bg-gold-light transition-all flex items-center justify-center gap-2 group shadow-lg shadow-gold/20"
            >
              Explore Services
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 font-medium rounded-full hover:bg-white/20 transition-all"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/spa-details/800/1000"
                alt="Spa Details"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-pink-soft rounded-2xl -z-10 hidden md:block" />
            <div className="absolute top-1/2 -translate-y-1/2 -left-8 p-8 bg-gold text-white rounded-xl shadow-xl hidden md:block">
              <span className="text-4xl font-display font-bold block">10+</span>
              <span className="text-sm uppercase tracking-widest">Years of Excellence</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 leading-tight">
              Elegance, Relaxation, and Professional Care
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Located in the heart of Sarjapura, Good Vibes Beauty Spa & Academy is more than just a salon. 
              It's a destination where beauty meets tranquility. We pride ourselves on using premium products 
              and advanced techniques to deliver results that make you feel as good as you look.
            </p>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Our academy is dedicated to nurturing the next generation of beauty professionals, 
              sharing our passion and expertise through comprehensive training programs.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-soft flex items-center justify-center flex-shrink-0">
                  <Sparkles className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Premium Products</h4>
                  <p className="text-sm text-slate-500">L'Oreal, O3+, Lotus & more</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-soft flex items-center justify-center flex-shrink-0">
                  <Heart className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Expert Stylists</h4>
                  <p className="text-sm text-slate-500">Certified professionals</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  category: any;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ category }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
          <Scissors className="text-gold" size={20} />
        </div>
        <h3 className="text-2xl font-display font-bold text-slate-900">{category.title}</h3>
      </div>
      
      {category.description && (
        <p className="text-slate-500 text-sm mb-6 italic">{category.description}</p>
      )}
      
      <div className="space-y-4">
        {category.items.map((item: any, idx: number) => (
          <div key={idx} className="flex justify-between items-center group">
            <span className="text-slate-700 group-hover:text-gold transition-colors">{item.name}</span>
            <div className="flex-grow mx-4 border-b border-dotted border-slate-200" />
            <span className="font-medium text-gold">{item.price}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};


const Services = () => {
  return (
    <section id="services" className="py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Our Menu</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Services & Pricing</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((cat, idx) => (
            <ServiceCard key={idx} category={cat} />
          ))}
          
          {/* Makeup Services Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gold p-8 rounded-2xl shadow-xl text-white lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                <Sparkles className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-display font-bold">{MAKEUP_SERVICES.title}</h3>
            </div>
            
            <div className="space-y-6">
              {MAKEUP_SERVICES.items.map((item: any, idx: number) => (
                <div key={idx} className="flex flex-col">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-lg font-medium">{item.name}</span>
                    <span className="text-xl font-display font-bold">{item.price}</span>
                  </div>
                  <div className="w-full h-px bg-white/20" />
                </div>
              ))}
            </div>
            
            <div className="mt-10 p-4 bg-white/10 rounded-xl border border-white/20">
              <p className="text-sm font-light leading-relaxed italic">
                "Professional makeup for your most special moments. We use high-definition products for a flawless, long-lasting finish."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Packages = () => {
  return (
    <section id="packages" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Special Offers</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Beauty Packages</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Curated combinations of our most popular services at exceptional value.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BEAUTY_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group h-full"
            >
              <div className="bg-pink-soft/30 h-full p-8 rounded-3xl border border-pink-soft flex flex-col transition-all group-hover:bg-pink-soft/50 group-hover:-translate-y-2">
                <h3 className="text-xl font-display font-bold text-slate-900 mb-2">{pkg.name}</h3>
                <div className="text-3xl font-display font-bold text-gold mb-6">{pkg.price}</div>
                
                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <ChevronRight size={16} className="text-gold mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="#contact"
                  className="w-full py-3 bg-white text-gold border border-gold rounded-full text-center font-medium hover:bg-gold hover:text-white transition-all"
                >
                  Enquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Visual Tour</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Our Gallery</h2>
          <p className="text-slate-500">Step inside our professional spa and academy environment.</p>
        </div>
        
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-2xl group cursor-pointer"
            >
              <img
                src={img}
                alt={`Gallery ${idx}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8">Visit Our Sanctuary</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-beige flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2 text-lg">Location</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Kausthubham Complex, 1st Floor<br />
                    Opposite Nandi Health Care<br />
                    Maruthi Nagar, Abbaiah Circle<br />
                    Bagalur Road, Sarjapura, Bangalore – 562125
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-beige flex items-center justify-center flex-shrink-0">
                  <Phone className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2 text-lg">Phone</h4>
                  <p className="text-slate-600">9600242270</p>
                  <p className="text-slate-600">8903942895</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-beige flex items-center justify-center flex-shrink-0">
                  <Clock className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2 text-lg">Opening Hours</h4>
                  <p className="text-slate-600">Mon - Sun: 10:00 AM - 8:30 PM</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="tel:9600242270"
                className="flex items-center gap-2 px-8 py-4 bg-gold text-white rounded-full font-bold hover:bg-gold-light transition-all shadow-lg shadow-gold/20"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a 
                href="https://wa.me/919600242270"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:opacity-90 transition-all shadow-lg shadow-green-500/20"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
              <a 
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 transition-all"
              >
                <Instagram size={20} className="text-pink-600" />
                Instagram
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.845814510006!2d77.7885!3d12.8533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae739665555555%3A0x0!2zMTLCsDUxJzExLjkiTiA3N8KwNDcnMTguNiJF!5e0!3m2!1sen!2sin!4v1711550000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex flex-col mb-6">
              <span className="text-2xl font-display font-bold tracking-tighter text-gold">
                GOOD VIBES
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-white/60">
                Beauty Spa & Academy
              </span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-xs">
              Your destination for premium beauty services and professional training in Sarjapura, Bangalore.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-white/60 hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="text-white/60 hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="text-white/60 hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="text-white/60 hover:text-gold transition-colors">Gallery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-white/60 mb-4">Subscribe to get special offers and beauty tips.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-white/10 border border-white/20 rounded-full px-4 py-2 flex-grow focus:outline-none focus:border-gold transition-colors"
              />
              <button className="p-2 bg-gold rounded-full hover:bg-gold-light transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Good Vibes Beauty Spa & Academy. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><MessageCircle size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Packages />
      <Gallery />
      <Contact />
      <Footer />
      
      {/* Floating Action Buttons for Mobile */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40 md:hidden">
        <a 
          href="https://wa.me/919600242270"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl"
        >
          <MessageCircle size={28} />
        </a>
        <a 
          href="tel:9600242270"
          className="w-14 h-14 bg-gold text-white rounded-full flex items-center justify-center shadow-2xl"
        >
          <Phone size={28} />
        </a>
      </div>
    </div>
  );
}

