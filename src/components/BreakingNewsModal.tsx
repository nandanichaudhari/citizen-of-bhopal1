/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { X, Volume2, AlertTriangle, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface BreakingNewsModalProps {
  lang: Language;
  onSelectArticle: (slug: string) => void;
}

export default function BreakingNewsModal({ lang, onSelectArticle }: BreakingNewsModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);

  // Play synthesized dual-tone notification bell
  const playAlertSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      // Dual-tone high-fidelity chime (A5 and C#6)
      const playChime = (freq: number, delay: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

        // Exponential decay envelope
        gain.gain.setValueAtTime(0, ctx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + duration);
      };

      playChime(880, 0, 0.8); // A5 note
      playChime(1109, 0.15, 0.8); // C#6 note (makes it a beautiful major major third harmony chime)
    } catch (e) {
      console.warn('Audio Context could not start:', e);
    }
  };

  useEffect(() => {
    // Show the modal 6 seconds after user enters the site
    const entryTimer = setTimeout(() => {
      setIsOpen(true);
      playAlertSound();
    }, 6000);

    return () => clearTimeout(entryTimer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    // Countdown 10 seconds to auto dismiss
    const countdown = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsOpen(false);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      id="urgent-alert-modal-overlay"
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div 
        id="urgent-alert-card"
        className="w-full max-w-lg bg-[#0A0A0A] border-2 border-breaking rounded-xl overflow-hidden shadow-[0_0_50px_rgba(230,57,70,0.4)] animate-pulse-gold"
      >
        {/* Urgent Alert Red Header Bar */}
        <div className="bg-breaking text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold font-poppins text-sm tracking-wider uppercase">
            <AlertTriangle className="w-5 h-5 animate-bounce text-white" />
            <span>{lang === 'en' ? 'URGENT ALERT' : 'तात्कालिक सूचना'}</span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={playAlertSound}
              className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1 rounded-md transition-all"
              title="Play alert sound"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full font-mono">
              {timeLeft}s
            </span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Box */}
        <div className="p-6">
          <p className="text-xs text-gold/80 font-bold font-poppins tracking-wider uppercase mb-1">
            {lang === 'en' ? 'BROADCAST FROM BHOPAL' : 'भोपाल लाइव रिपोर्ट'}
          </p>
          <h3 className="font-devanagari font-bold text-lg md:text-xl text-white leading-snug mb-3">
            {lang === 'en' 
              ? 'Bhopal: School Van Carrying Kids Rammed into Light Pole near Koh-e-Fiza, All 6 Students Rescued Safely!'
              : 'भोपाल: कोहेफिजा फ्लाईओवर पर बच्चों से भरी स्कूल वैन खंभे से टकराई, सभी 6 बच्चों को सुरक्षित निकाला गया!'}
          </h3>
          <p className="text-sm text-cream/70 leading-relaxed mb-5">
            {lang === 'en'
              ? 'The Sian International School van crashed on the Panchvati flyover. Commuters acted courageously and immediately rescued the trapped students. A female staff member has been hospitalized with minor head injuries.'
              : 'पंचवटी फ्लाईओवर पर तेज रफ्तार स्कूल वैन बेकाबू होकर बिजली के खंभे पर चढ़ गई। बहादुर राहगीरों ने तुरंत वैन का कांच और स्लाइडर खोलकर बच्चों को बाहर खींचा। पुलिस जांच जारी है।'}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3">
            <button 
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-xs font-semibold font-poppins text-cream/60 hover:text-white transition-colors"
            >
              {lang === 'en' ? 'Dismiss' : 'बंद करें'}
            </button>
            <button 
              onClick={() => {
                setIsOpen(false);
                onSelectArticle('bhopal-school-van-accident-koh-e-fiza');
              }}
              className="bg-breaking hover:bg-breaking/80 text-white px-5 py-2.5 rounded-md text-xs font-semibold font-poppins flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_4px_15px_rgba(230,57,70,0.3)] hover:translate-x-0.5"
            >
              <span>{lang === 'en' ? 'Read Full Story' : 'पूरी खबर पढ़ें'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
