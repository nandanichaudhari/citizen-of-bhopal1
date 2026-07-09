/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Newspaper, Users, Heart, Briefcase } from 'lucide-react';
import { Language } from '../types';

interface StatsCounterProps {
  lang: Language;
}

interface StatItem {
  icon: any;
  targetNum: number;
  suffix: string;
  label: { en: string; hi: string };
  id: string;
}

export default function StatsCounter({ lang }: StatsCounterProps) {
  const stats: StatItem[] = [
    {
      id: 'stat-posts',
      icon: Newspaper,
      targetNum: 1630,
      suffix: '+',
      label: { en: 'News Articles Posted', hi: 'प्रकाशित ख़बरें' }
    },
    {
      id: 'stat-followers',
      icon: Users,
      targetNum: 143,
      suffix: 'K+',
      label: { en: 'Social Followers', hi: 'सोशल फॉलोअर्स' }
    },
    {
      id: 'stat-community',
      icon: Heart,
      targetNum: 140,
      suffix: 'K+',
      label: { en: 'Community Members', hi: 'सक्रिय पाठक संघ' }
    },
    {
      id: 'stat-brands',
      icon: Briefcase,
      targetNum: 500,
      suffix: '+',
      label: { en: 'Local Brands Promoted', hi: 'प्रचारित स्थानीय ब्रांड' }
    }
  ];

  const [counts, setCounts] = useState<Record<string, number>>({
    'stat-posts': 0,
    'stat-followers': 0,
    'stat-community': 0,
    'stat-brands': 0
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    // Elegant, performant count-up timer triggering on mount
    const duration = 2000; // 2 seconds
    const steps = 40;
    const intervalTime = duration / steps;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      setCounts((prev) => {
        const nextCounts = { ...prev };
        stats.forEach((stat) => {
          const increment = stat.targetNum / steps;
          const current = Math.floor(increment * stepCount);
          nextCounts[stat.id] = current > stat.targetNum ? stat.targetNum : current;
        });
        return nextCounts;
      });

      if (stepCount >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div 
      id="bhopal-stats-counter-section"
      ref={sectionRef}
      className="bg-[#1C1C1C] py-16 px-6 border-y border-gold/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={stat.id}
                id={`stat-column-${i}`}
                className="flex flex-col items-center text-center group"
              >
                {/* Gold Circle Icon Container */}
                <div 
                  id={`stat-icon-container-${stat.id}`}
                  className="w-14 h-14 rounded-full bg-[#0A0A0A] flex items-center justify-center text-gold border border-gold/30 mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg"
                >
                  <IconComponent className="w-6 h-6" id={`stat-icon-${stat.id}`} />
                </div>

                {/* Animated Count Display */}
                <h3 
                  id={`stat-number-${stat.id}`}
                  className="font-serif font-bold text-3xl md:text-4xl text-gold select-none"
                >
                  {counts[stat.id].toLocaleString()}{stat.suffix}
                </h3>

                {/* Styled Label */}
                <p 
                  id={`stat-label-${stat.id}`}
                  className="text-[13px] md:text-sm font-semibold tracking-wide text-gray-400 uppercase mt-2 font-poppins"
                >
                  {lang === 'en' ? stat.label.en : stat.label.hi}
                </p>

                {/* Subtle Divider for Large Screens */}
                {i < 3 && (
                  <div className="hidden lg:block absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-gold/30" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
