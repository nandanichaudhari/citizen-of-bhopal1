/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';

interface BreakingNewsBarProps {
  lang: Language;
  onSelectArticle: (slug: string) => void;
}

export default function BreakingNewsBar({ lang, onSelectArticle }: BreakingNewsBarProps) {
  const alerts = [
    {
      en: '🔴 BREAKING: Fire in Ethanol Tanker controlled swiftly near AISER College, Bhopal; major disaster averted.',
      hi: '🔴 ताज़ा खबर: भोपाल के आइसर कॉलेज के पास एथनॉल टैंकर के केबिन में भीषण आग, दमकल विभाग की तत्परता से बड़ा विस्फोट टला।',
      slug: 'bhopal-ethanol-tanker-fire-averted'
    },
    {
      en: '🔴 CO-E-FIZA: Sian International School van crash on Panchvati flyover; all 6 students safe, locals rescue swiftly.',
      hi: '🔴 कोहेफिजा: पंचवटी फ्लाईओवर पर स्कूल वैन हादसा, राहगीरों ने तुरंत खिड़की खोलकर सभी 6 बच्चों को निकाला सुरक्षित।',
      slug: 'bhopal-school-van-accident-koh-e-fiza'
    },
    {
      en: '🔴 STREET REGULATION: Administration to map routes for over 15,000 e-rickshaws in Bhopal within 15 days.',
      hi: '🔴 ई-रिक्शा नियम: भोपाल में दौड़ रहे 15 हजार ई-रिक्शों के लिए प्रशासन तय करेगा मार्ग, ब्लैक स्पॉट किए जाएंगे खत्म।',
      slug: 'bhopal-erickshaw-route-regularization-drive'
    },
    {
      en: '🔴 ADMISSION STAND-OFF: Controversy in Raisen as parents claim CM Rise School is refusing admissions to private school kids.',
      hi: '🔴 शिक्षा विवाद: रायसेन के सरकारी सीएम राइज स्कूलों में प्राइवेट स्कूल के बच्चों को एडमिशन देने से कथित इनकार पर विवाद।',
      slug: 'cm-rise-school-admission-controversy-raisen'
    },
    {
      en: '🔴 MONSOON ADVISORY: Heavy rainfall alerts across Bhopal, tourists advised caution around Upper Lake and waterfall locations.',
      hi: '🔴 मौसम विभाग: भोपाल सहित मध्यप्रदेश के कई जिलों में भारी बारिश का अलर्ट, ऊपरी तालाब और झरनों के पास सावधानी बरतने की सलाह।',
      slug: 'madhya-pradesh-top-10-most-beautiful-tourist-places'
    }
  ];

  const combinedAlerts = [...alerts, ...alerts]; // Duplicate to allow seamless circular looping

  return (
    <div 
      id="breaking-news-marquee-bar"
      className="relative z-40 w-full h-11 bg-richblack border-y border-white/5 flex items-center overflow-hidden"
    >
      {/* Absolute Static Left Alert Badge */}
      <div 
        id="breaking-label-badge"
        className="absolute left-0 top-0 bottom-0 z-50 bg-breaking text-white px-4 flex items-center gap-2 font-poppins font-bold text-xs tracking-wider border-r-2 border-gold uppercase shadow-[10px_0_15px_rgba(0,0,0,0.5)]"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse-red" />
        <span>{lang === 'en' ? 'Breaking' : 'ताज़ा खबर'}</span>
      </div>

      {/* Infinite scrolling marquee area */}
      <div className="w-full h-full pl-[110px] flex items-center select-none overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 text-[13px] md:text-sm font-medium tracking-wide">
          {combinedAlerts.map((alert, index) => (
            <button
              key={index}
              onClick={() => onSelectArticle(alert.slug)}
              className="inline-flex items-center gap-2 hover:text-gold text-cream/90 transition-colors cursor-pointer text-left focus:outline-none"
            >
              <span>{lang === 'en' ? alert.en : alert.hi}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded border border-white/10 text-white/40 uppercase">
                {lang === 'en' ? 'Read' : 'पढ़ें'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
