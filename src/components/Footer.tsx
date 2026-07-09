/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  ArrowUp, MessageCircle, Instagram, Facebook, Youtube, 
  MapPin, Mail, Phone, ExternalLink 
} from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
  onTabChange: (tab: string) => void;
}

export default function Footer({ lang, onTabChange }: FooterProps) {
  const [isVisible, setIsVisible] = useState(false);

  // Monitor scroll height to show/hide "Back to Top" button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleWhatsAppChat = () => {
    const text = `Hello Citizen of Bhopal, I would like to get in touch regarding news tips or promotions.`;
    window.open(`https://wa.me/918878882266?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <footer 
      id="main-luxury-footer"
      className="bg-[#050505] border-t border-white/5 text-white/80 font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand & Bio (4/12 width) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              {/* Gold boundary circular vector logo */}
              <svg viewBox="0 0 100 100" className="w-12 h-12" id="footer-logo">
                <circle cx="50" cy="50" r="46" fill="#D4AF37" />
                <path 
                  d="M15,62 L15,55 L20,55 L20,48 L22,48 L22,40 L25,35 L28,40 L28,48 L30,48 L30,55 L38,55 L38,45 L40,43 L42,43 L44,45 L44,55 L48,55 L48,32 L50,30 L52,32 L52,55 L58,55 L58,35 L62,31 L66,35 L66,55 L70,55 L70,45 L72,43 L74,43 L76,45 L76,55 L85,55 L85,62 Z" 
                  fill="#0A0A0A" 
                />
                <text x="50" y="74" fontFamily="sans-serif" fontSize="6" fontWeight="bold" fill="#0A0A0A" textAnchor="middle">CITIZEN OF</text>
                <text x="50" y="81" fontFamily="sans-serif" fontSize="7.5" fontWeight="bold" fill="#0A0A0A" textAnchor="middle">BHOPAL</text>
              </svg>
              <div className="flex flex-col">
                <span className="font-serif font-black text-base text-white tracking-wide uppercase">Citizen of Bhopal</span>
                <span className="text-[10px] tracking-[4px] font-poppins font-semibold text-gold">I LOVE BHOPAL</span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-cream/60 leading-relaxed max-w-sm">
              {lang === 'en' 
                ? "Bhopal's most trusted bilingual news & digital media platform. Bridging public grievances with local authorities and elevating local brands to 143K+ active Bhopal citizens."
                : "भोपाल का सर्वाधिक लोकप्रिय और विश्वसनीय द्विभाषी डिजिटल समाचार मंच। जनसमस्याओं को प्रशासन तक पहुँचाने और स्थानीय व्यवसायों को 1.43 लाख पाठकों तक ले जाने का सशक्त माध्यम।"}
            </p>

            {/* Social media links row */}
            <div className="flex items-center gap-3.5 mt-2" id="footer-social-row">
              <a 
                href="https://www.instagram.com/citizen_of_bhopal" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-gold hover:border-gold/30 hover:bg-white/10 transition-all"
                title="Follow on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://www.facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-gold hover:border-gold/30 hover:bg-white/10 transition-all"
                title="Follow on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://www.youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-gold hover:border-gold/30 hover:bg-white/10 transition-all"
                title="Subscribe on YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <button 
                onClick={handleWhatsAppChat}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-green-400 hover:border-green-400/40 hover:bg-white/10 transition-all"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links (2/12 width) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="font-poppins font-bold text-xs uppercase tracking-widest text-gold mb-1">
              {lang === 'en' ? 'Quick Navigation' : 'मुख्य कड़ियां'}
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-cream/70">
              {['home', 'news', 'videos', 'promotions', 'about', 'contact'].map((id) => (
                <button
                  key={id}
                  onClick={() => onTabChange(id)}
                  className="text-left hover:text-gold hover:translate-x-1 transition-all cursor-pointer capitalize font-poppins"
                >
                  {id === 'home' ? (lang === 'en' ? 'Home' : 'मुख्य पृष्ठ') : 
                   id === 'news' ? (lang === 'en' ? 'Latest Feed' : 'ताज़ा ख़बरें') :
                   id === 'videos' ? (lang === 'en' ? 'Video Hub' : 'वीडियो रिपोर्ट') :
                   id === 'promotions' ? (lang === 'en' ? 'Grow Business' : 'प्रमोशन प्लांस') :
                   id === 'about' ? (lang === 'en' ? 'Our Mission' : 'परिचय') : 
                   (lang === 'en' ? 'Get in Touch' : 'संपर्क करें')}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Government Quick Links (3/12 width) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="font-poppins font-bold text-xs uppercase tracking-widest text-gold mb-1">
              {lang === 'en' ? 'MP Government Portals' : 'शासकीय नागरिक सेवाएं'}
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-cream/70 font-poppins">
              <a 
                href="https://bhopal.nic.in" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-gold hover:translate-x-1 transition-all flex items-center gap-1.5"
              >
                <span>District Bhopal Portal</span>
                <ExternalLink className="w-3 h-3 text-white/30" />
              </a>
              <a 
                href="https://mpenagarpalika.gov.in" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-gold hover:translate-x-1 transition-all flex items-center gap-1.5"
              >
                <span>BMC eNagarPalika</span>
                <ExternalLink className="w-3 h-3 text-white/30" />
              </a>
              <a 
                href="https://mppolice.gov.in" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-gold hover:translate-x-1 transition-all flex items-center gap-1.5"
              >
                <span>MP Police Citizen Portal</span>
                <ExternalLink className="w-3 h-3 text-white/30" />
              </a>
              <div className="border-t border-white/5 pt-2 mt-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-breaking animate-pulse" />
                <span className="font-bold text-breaking">Emergency Desk: Dial 100</span>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Venue Info (3/12 width) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="font-poppins font-bold text-xs uppercase tracking-widest text-gold mb-1">
              {lang === 'en' ? 'Contact Desk' : 'कार्यालय संपर्क'}
            </h4>
            <div className="flex flex-col gap-3.5 text-xs text-cream/70 font-poppins">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Bhopal, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:citizenofbhopal@gmail.com" className="hover:text-gold">citizenofbhopal@gmail.com</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <button onClick={handleWhatsAppChat} className="hover:text-gold text-left">
                  +91 88788 82266
                </button>
              </div>
              <div className="text-[11px] bg-white/5 border border-white/10 px-3 py-2 rounded-lg leading-snug">
                🌐 Canva Portfolio:<br />
                <a 
                  href="https://citizenofbhopal.my.canva.site" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-gold font-semibold hover:underline"
                >
                  citizenofbhopal.my.canva.site
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="border-t border-white/5 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 font-mono">
          <span>© 2026 Citizen of Bhopal. All Rights Reserved.</span>
          <span className="flex items-center gap-1">
            Made with <span className="text-breaking font-sans">❤️</span> for beautiful city of lakes, Bhopal
          </span>
        </div>
      </div>

      {/* Floating WhatsApp Quick-Chat Action (Pulsing Green Circle) */}
      <button
        onClick={handleWhatsAppChat}
        id="whatsapp-floating-pulse-btn"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(34,197,94,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer animate-pulse-gold"
        title="Chat with us on WhatsApp"
        style={{ animationDuration: '2s' }}
      >
        <MessageCircle className="w-6 h-6 fill-currentColor text-white" />
        {/* Tooltip */}
        <span className="absolute right-14 bg-black/90 text-white border border-white/10 text-[10px] font-bold font-poppins px-3 py-1.5 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase">
          Chat with us
        </span>
      </button>

      {/* Smooth scroll back to top button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          id="back-to-top-btn"
          className="fixed bottom-22 right-6 z-40 bg-gold/90 hover:bg-gold text-black w-10 h-10 rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white/10"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5 font-black" />
        </button>
      )}
    </footer>
  );
}
