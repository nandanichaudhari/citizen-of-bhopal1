/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { CloudRain, Sun, Cloud, Thermometer, Wind, Droplets } from 'lucide-react';
import { Language } from '../types';

interface WeatherProps {
  lang: Language;
}

export default function WeatherWidget({ lang }: WeatherProps) {
  const [temp, setTemp] = useState(28);
  const [condition, setCondition] = useState<'rain' | 'sun' | 'cloud'>('rain');
  const [humidity, setHumidity] = useState(88);
  const [wind, setWind] = useState(14);

  // Simulate subtle weather fluctuations or load real feel
  useEffect(() => {
    const timer = setInterval(() => {
      setTemp((prev) => {
        const offset = Math.random() > 0.5 ? 0.5 : -0.5;
        const next = prev + offset;
        return next > 32 ? 31.5 : next < 24 ? 24.5 : parseFloat(next.toFixed(1));
      });
    }, 15000);

    return () => clearInterval(timer);
  }, []);

  const getConditionText = () => {
    if (condition === 'rain') {
      return lang === 'en' ? 'Monsoon Showers' : 'मानसून बौछारें';
    } else if (condition === 'sun') {
      return lang === 'en' ? 'Serene Sun' : 'सुहावना मौसम';
    } else {
      return lang === 'en' ? 'Overcast Cloud' : 'बादल छाए हैं';
    }
  };

  const getIcon = () => {
    switch (condition) {
      case 'rain':
        return <CloudRain className="w-5 h-5 text-blue-400 animate-pulse" id="weather-rain-icon" />;
      case 'sun':
        return <Sun className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '20s' }} id="weather-sun-icon" />;
      default:
        return <Cloud className="w-5 h-5 text-gray-400" id="weather-cloud-icon" />;
    }
  };

  return (
    <div 
      id="bhopal-weather-widget"
      className="flex items-center gap-3 px-3 py-1.5 rounded-full border border-gold/20 bg-charcoal/40 text-xs font-poppins"
      title="Bhopal, MP, India"
    >
      <div className="flex items-center gap-1.5 text-white/90">
        <span className="font-semibold text-gold tracking-wide">BHOPAL</span>
        <span className="text-white/40">|</span>
        <div className="flex items-center gap-1">
          {getIcon()}
          <span className="text-[11px] font-medium text-cream/90">{getConditionText()}</span>
        </div>
      </div>
      
      <span className="text-white/40">|</span>

      <div className="flex items-center gap-2.5 text-white/80">
        <div className="flex items-center gap-0.5" title="Temperature">
          <Thermometer className="w-3.5 h-3.5 text-gold/80" />
          <span className="font-semibold text-white">{temp}°C</span>
        </div>
        <div className="hidden sm:flex items-center gap-0.5" title="Humidity">
          <Droplets className="w-3.5 h-3.5 text-blue-400/80" />
          <span>{humidity}%</span>
        </div>
        <div className="hidden md:flex items-center gap-0.5" title="Wind Speed">
          <Wind className="w-3.5 h-3.5 text-teal-400/80" />
          <span>{wind} km/h</span>
        </div>
      </div>
    </div>
  );
}
