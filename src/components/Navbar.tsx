/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Search, Globe, Type, Menu, X, Landmark, Heart } from 'lucide-react';
import { Language, FontSize } from '../types';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  fontSize: FontSize;
  onFontSizeChange: (size: FontSize) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onSearchSubmit: () => void;
  savedCount: number;
}

export default function Navbar({
  lang,
  onLanguageChange,
  fontSize,
  onFontSizeChange,
  activeTab,
  onTabChange,
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  savedCount
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll height to trigger solid styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: { en: 'Home', hi: 'मुख्य पृष्ठ' } },
    { id: 'news', label: { en: 'News Feed', hi: 'समाचार फ़ीड' } },
    { id: 'videos', label: { en: 'Video Reports', hi: 'वीडियो रिपोर्ट्स' } },
    { id: 'promotions', label: { en: 'Brand Promotions', hi: 'ब्रांड प्रचार' } },
    { id: 'about', label: { en: 'Our Story', hi: 'परिचय' } },
    { id: 'contact', label: { en: 'Contact Us', hi: 'संपर्क करें' } }
  ];

  const handleLinkClick = (id: string) => {
    onTabChange(id);
    setIsMobileMenuOpen(false);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearchSubmit();
      onTabChange('news'); // direct searchers to the news feed page
    }
  };

  return (
    <nav 
      id="main-luxury-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0A0A0A]/95 shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-white/5 py-2.5 backdrop-blur-[12px]' 
          : 'bg-[#0A0A0A]/80 py-4 backdrop-blur-[8px]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Left: Beautiful Vector Logo (Taj-ul-Masajid Silhouette) */}
        <div 
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 cursor-pointer select-none group"
          id="navbar-brand-logo-trigger"
        >
          {/* Circular Gold SVG Silhouette Logo */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-11 h-11 transition-transform group-hover:scale-105"
            id="cob-nav-svg-logo"
          >
            {/* Outer Gold Boundary Circle */}
            <circle cx="50" cy="50" r="46" fill="#D4AF37" stroke="#F4E4BC" strokeWidth="2" />
            <circle cx="50" cy="50" r="41" fill="none" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="2,2" />
            
            {/* Skyline Architecture of Bhopal Taj-ul-Masajid Silhouette */}
            <path 
              d="M15,62 L15,55 L20,55 L20,48 L22,48 L22,40 L25,35 L28,40 L28,48 L30,48 L30,55 L38,55 L38,45 L40,43 L42,43 L44,45 L44,55 L48,55 L48,32 L50,30 L52,32 L52,55 L58,55 L58,35 L62,31 L66,35 L66,55 L70,55 L70,45 L72,43 L74,43 L76,45 L76,55 L85,55 L85,62 Z" 
              fill="#0A0A0A" 
            />
            {/* Dome Highlights */}
            <ellipse cx="25" cy="38" rx="2" ry="1.5" fill="#D4AF37" />
            <ellipse cx="41" cy="43" rx="1.5" ry="1" fill="#D4AF37" />
            <ellipse cx="50" cy="31" rx="1.5" ry="1.2" fill="#D4AF37" />
            <ellipse cx="62" cy="33" rx="2.2" ry="1.6" fill="#D4AF37" />
            <ellipse cx="74" cy="43" rx="1.5" ry="1" fill="#D4AF37" />

            {/* Typography Arc Inside SVG */}
            <text x="50" y="74" fontFamily="sans-serif" fontSize="6.5" fontWeight="900" fill="#0A0A0A" textAnchor="middle" letterSpacing="0.2">
              CITIZEN OF
            </text>
            <text x="50" y="81" fontFamily="sans-serif" fontSize="7" fontWeight="900" fill="#0A0A0A" textAnchor="middle" letterSpacing="0.3">
              BHOPAL
            </text>
            <text x="50" y="88" fontFamily="'Dancing Script', cursive" fontSize="5" fontWeight="bold" fill="#0A0A0A" textAnchor="middle">
              I Love Bhopal
            </text>
          </svg>

          {/* Site name texts */}
          <div className="flex flex-col">
            <span className="font-serif font-black text-sm md:text-[15px] tracking-wide text-white group-hover:text-gold transition-colors leading-none uppercase">
              Citizen of Bhopal
            </span>
            <span className="text-[9px] tracking-[4px] font-poppins font-semibold text-gold leading-none mt-1">
              {lang === 'en' ? "BHOPAL'S VOICE" : 'भोपाल की आवाज़'}
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation Links ( z-index 10) */}
        <div className="hidden lg:flex items-center gap-7" id="desktop-nav-links">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-xs uppercase tracking-widest font-semibold transition-all relative py-1 cursor-pointer font-poppins hover:text-gold ${
                activeTab === link.id ? 'text-gold' : 'text-white/80'
              }`}
            >
              <span>{lang === 'en' ? link.label.en : link.label.hi}</span>
              {/* Luxury Gold sweep underline on active/hover */}
              {activeTab === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Right Actions Block (Search, Lang, Font, Bookmarks, Promote CTA) */}
        <div className="flex items-center gap-3" id="navbar-actions-group">
          
          {/* Search trigger and input */}
          <div className="relative flex items-center">
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleSearchKeyPress}
              placeholder={lang === 'en' ? 'Search Bhopal...' : 'समाचार खोजें...'}
              className={`bg-[#1C1C1C] border border-white/10 rounded-full text-xs text-white focus:outline-none focus:border-gold transition-all duration-300 font-poppins ${
                isSearchExpanded 
                  ? 'w-[150px] md:w-[200px] px-3.5 py-1.5 opacity-100' 
                  : 'w-0 opacity-0 pointer-events-none'
              }`}
            />
            <button
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
              className={`p-2 rounded-full text-white/80 hover:text-gold hover:bg-white/5 transition-colors cursor-pointer ${
                isSearchExpanded ? 'absolute right-2' : ''
              }`}
              title="Search news"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Bookmarks Counter Badge */}
          <button
            onClick={() => handleLinkClick('news')} // Take users to the News page where they can filter bookmarked
            className="relative p-2 rounded-full text-white/80 hover:text-gold hover:bg-white/5 transition-colors cursor-pointer"
            title="Saved Articles"
          >
            <Heart className="w-4 h-4" />
            {savedCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-breaking text-white text-[9px] font-bold flex items-center justify-center border border-richblack">
                {savedCount}
              </span>
            )}
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => onLanguageChange(lang === 'en' ? 'hi' : 'en')}
            className="p-2 rounded-full border border-white/10 bg-[#1C1C1C]/40 text-xs font-bold text-gold hover:bg-[#1C1C1C] hover:border-gold/30 flex items-center gap-1 transition-all cursor-pointer font-poppins"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="uppercase text-[10px]">{lang === 'en' ? 'हिंदी' : 'EN'}</span>
          </button>

          {/* Font Size Selector (sm | md | lg) */}
          <div className="hidden sm:flex items-center bg-[#1C1C1C] border border-white/10 rounded-full px-1.5 py-0.5" id="font-size-adjuster">
            <Type className="w-3.5 h-3.5 text-white/40 ml-1 mr-0.5" />
            {(['sm', 'md', 'lg'] as FontSize[]).map((size) => (
              <button
                key={size}
                onClick={() => onFontSizeChange(size)}
                className={`text-[10px] font-bold uppercase w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer font-poppins ${
                  fontSize === size 
                    ? 'bg-gold text-black font-extrabold' 
                    : 'text-white/60 hover:text-white'
                }`}
                title={`Set font to ${size}`}
              >
                {size.slice(0, 1)}
              </button>
            ))}
          </div>

          {/* Promote CTA Button */}
          <button
            onClick={() => handleLinkClick('promotions')}
            className="hidden md:block bg-transparent hover:bg-gold hover:text-black border border-gold text-gold font-poppins font-bold text-xs uppercase px-4 py-2 rounded-lg tracking-wider transition-all cursor-pointer"
          >
            {lang === 'en' ? 'Promote' : 'प्रचार करें'}
          </button>

          {/* Hamburger Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors lg:hidden cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation Full Screen Overlay */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 bg-[#0A0A0A] flex flex-col p-6 animate-fade-in"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
            <span className="font-serif font-black tracking-wider text-gold uppercase text-base">
              Citizen of Bhopal
            </span>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-white/80 hover:text-white hover:bg-white/5 rounded-lg"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Links Stack */}
          <div className="flex flex-col gap-6 text-center py-4" id="mobile-nav-links-list">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm uppercase tracking-widest font-bold font-poppins py-2 ${
                  activeTab === link.id 
                    ? 'text-gold border-b-2 border-gold/40' 
                    : 'text-cream/80'
                }`}
              >
                {lang === 'en' ? link.label.en : link.label.hi}
              </button>
            ))}
          </div>

          {/* Mobile Actions Footer */}
          <div className="mt-auto border-t border-white/5 pt-6 flex flex-col gap-4">
            
            {/* Font Size adjustments */}
            <div className="flex items-center justify-center gap-3">
              <span className="text-xs text-white/50 uppercase tracking-widest font-semibold font-poppins">Font Size:</span>
              <div className="flex bg-[#1C1C1C] border border-white/10 rounded-full px-1 py-1">
                {(['sm', 'md', 'lg'] as FontSize[]).map((size) => (
                  <button
                    key={size}
                    onClick={() => onFontSizeChange(size)}
                    className={`text-[11px] font-bold uppercase w-8 h-8 rounded-full flex items-center justify-center font-poppins ${
                      fontSize === size 
                        ? 'bg-gold text-black font-black' 
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp Link / Promote CTA */}
            <button
              onClick={() => handleLinkClick('promotions')}
              className="bg-gold text-black font-poppins font-black text-xs uppercase py-3 rounded-lg text-center tracking-widest cursor-pointer"
            >
              {lang === 'en' ? 'Promote Your Brand' : 'व्यवसाय का प्रचार करें'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
