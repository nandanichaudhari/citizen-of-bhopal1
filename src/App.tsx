/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Heart, Briefcase, Share2, Instagram, MessageCircle, 
  MapPin, Phone, Mail, Send, CheckCircle, HelpCircle, FileText, 
  ChevronRight, Calendar, User, Eye, BookOpen, AlertTriangle, Landmark, Search
} from 'lucide-react';

import { Language, FontSize, NewsArticle, VideoReport } from './types';
import { NEWS_DATABASE, VIDEOS_DATABASE, TESTIMONIALS, SERVICE_OFFERS } from './data';

import Navbar from './components/Navbar';
import BreakingNewsBar from './components/BreakingNewsBar';
import WeatherWidget from './components/WeatherWidget';
import StatsCounter from './components/StatsCounter';
import BreakingNewsModal from './components/BreakingNewsModal';
import NewsCard from './components/NewsCard';
import SingleArticle from './components/SingleArticle';
import VideoPlayer from './components/VideoPlayer';
import Footer from './components/Footer';
import { PremiumImage } from './components/PremiumImage';

export default function App() {
  // App-wide state
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('cob-language');
    return (saved === 'hi' || saved === 'en') ? saved : 'hi'; // Default to Hindi as specified by the user's community
  });

  const [fontSize, setFontSize] = useState<FontSize>(() => {
    const saved = localStorage.getItem('cob-fontsize');
    return (saved === 'sm' || saved === 'md' || saved === 'lg') ? saved : 'md';
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Bookmarks state (localStorage persisted)
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('cob-bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // Video state
  const [activeVideo, setActiveVideo] = useState<VideoReport>(VIDEOS_DATABASE[0]);

  // Promotions Form state
  const [promoForm, setPromoForm] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    plan: 'Standard Plan - ₹5,999',
    message: ''
  });
  const [promoSuccess, setPromoSuccess] = useState(false);

  // Contact Form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'General Inquiry',
    message: ''
  });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Filter state for News Feed Page
  const [newsCategoryFilter, setNewsCategoryFilter] = useState<string>('all');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [newsSortOrder, setNewsSortOrder] = useState<'latest' | 'popular'>('latest');

  // Video Page category filter
  const [videoCategoryFilter, setVideoCategoryFilter] = useState<string>('all');

  // Save state preferences to localStorage
  useEffect(() => {
    localStorage.setItem('cob-language', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('cob-fontsize', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('cob-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Handle direct links or slug requests
  const handleSelectArticle = (slug: string) => {
    setSelectedArticleSlug(slug);
    setActiveTab('news-article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (slug: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarks((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      } else {
        return [...prev, slug];
      }
    });
  };

  const handleLanguageToggle = (selectedLang: Language) => {
    setLang(selectedLang);
  };

  const handleFontSizeToggle = (selectedSize: FontSize) => {
    setFontSize(selectedSize);
  };

  // Filtered news catalog
  const filteredArticles = NEWS_DATABASE.filter((article) => {
    const titleText = (lang === 'en' ? article.title.en : article.title.hi).toLowerCase();
    const contentText = (lang === 'en' ? article.content.en : article.content.hi).toLowerCase();
    const tagsText = article.tags.join(' ').toLowerCase();
    const query = searchQuery.toLowerCase();

    const matchesSearch = titleText.includes(query) || contentText.includes(query) || tagsText.includes(query);
    const matchesCategory = newsCategoryFilter === 'all' || article.category === newsCategoryFilter;
    const matchesBookmark = !showBookmarksOnly || bookmarks.includes(article.slug);

    return matchesSearch && matchesCategory && matchesBookmark;
  }).sort((a, b) => {
    if (newsSortOrder === 'popular') {
      return b.views - a.views;
    }
    return b.id.localeCompare(a.id); // Latest sorted
  });

  // Filtered video catalog
  const filteredVideos = VIDEOS_DATABASE.filter((video) => {
    const titleText = (lang === 'en' ? video.title.en : video.title.hi).toLowerCase();
    const descText = (lang === 'en' ? video.description.en : video.description.hi).toLowerCase();
    const query = searchQuery.toLowerCase();

    const matchesSearch = titleText.includes(query) || descText.includes(query);
    const matchesCategory = videoCategoryFilter === 'all' || video.category === videoCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm':
        return 'text-sm leading-normal';
      case 'lg':
        return 'text-lg leading-relaxed';
      default:
        return 'text-base leading-relaxed';
    }
  };

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoSuccess(true);
    setTimeout(() => {
      setPromoSuccess(false);
      setPromoForm({ businessName: '', contactName: '', email: '', phone: '', plan: 'Standard Plan - ₹5,999', message: '' });
    }, 4000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: '', email: '', phone: '', category: 'General Inquiry', message: '' });
    }, 4000);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setSearchQuery(searchTerm);
    }
  };

  return (
    <div className={`min-h-screen bg-[#0A0A0A] text-white flex flex-col ${getFontSizeClass()}`}>
      
      {/* 1. Header Navigation */}
      <Navbar 
        lang={lang}
        onLanguageChange={handleLanguageToggle}
        fontSize={fontSize}
        onFontSizeChange={handleFontSizeToggle}
        activeTab={activeTab === 'news-article' ? 'news' : activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setSelectedArticleSlug(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchSubmit={() => setSearchQuery(searchTerm)}
        savedCount={bookmarks.length}
      />

      {/* Spacing margin for sticky header */}
      <div className="h-[76px]" />

      {/* 2. Urgent Breaking News Marquee */}
      <BreakingNewsBar lang={lang} onSelectArticle={handleSelectArticle} />

      {/* 3. Automatic Broadcast Popup Notification System */}
      <BreakingNewsModal lang={lang} onSelectArticle={handleSelectArticle} />

      {/* Main Content Router */}
      <main className="flex-grow">
        
        {/* ==================================== */}
        {/* TAB 1: HOME PAGE                     */}
        {/* ==================================== */}
        {activeTab === 'home' && (
          <div id="home-page-container" className="animate-fade-in">
            
            {/* HERO SECTION WITH LUXURY COP VIDEO BACKGROUND OR HIGH QUALITY SKYLINE FALLBACK */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A]" id="hero-showcase">
              {/* Fallback Premium Scenic Background Image */}
              <div className="absolute inset-0 z-0 bg-black">
                <PremiumImage 
                  src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1600"
                  alt="Bhopal Skyline"
                  fallbackType="scenic"
                  className="w-full h-full object-cover brightness-[0.3] scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/80 z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-transparent to-transparent z-10" />
              </div>

              {/* Background Glow Decor */}
              <div className="absolute w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] -top-20 -right-20 pointer-events-none z-10"></div>
              <div className="absolute w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] -bottom-20 -left-20 pointer-events-none z-10"></div>

              {/* Centered Contents */}
              <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
                
                {/* Weather Widget floated inside Hero top */}
                <div className="mb-6 animate-pulse-gold">
                  <WeatherWidget lang={lang} />
                </div>

                {/* Elegant Gold Bar */}
                <div className="w-16 h-1 bg-gold mb-8 z-20" />

                {/* Little uppercase subheader */}
                <p className="text-gold tracking-[12px] uppercase text-xs md:text-sm mb-4 font-light select-none z-20">
                  {lang === 'en' ? "BHOPAL'S DIGITAL VOICE" : 'भोपाल की डिजिटल आवाज़'}
                </p>

                {/* Large Display Heading */}
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-bold text-center leading-none mb-6 text-white drop-shadow-2xl z-20">
                  Citizen of Bhopal
                </h1>

                {/* Elegant Caption */}
                <h2 className="text-2xl sm:text-3xl font-normal text-cream/80 mb-10 tracking-wide font-serif italic z-20">
                  {lang === 'en' ? 'The Voice of New India' : 'नए भारत की नई आवाज़'}
                </h2>

                {/* Gold CTA Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-6 z-20">
                  <button
                    onClick={() => handleLinkClick('news')}
                    className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-gold to-[#F4E4BC] text-black font-bold uppercase tracking-widest rounded-lg shadow-[0_10px_30px_rgba(212,175,55,0.3)] transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                  >
                    {lang === 'en' ? 'Explore News' : 'ताज़ा ख़बरें देखें'}
                  </button>
                  <button
                    onClick={() => handleLinkClick('promotions')}
                    className="w-full sm:w-auto px-10 py-4 border border-white/20 bg-white/5 backdrop-blur-md text-white font-bold uppercase tracking-widest rounded-lg hover:bg-white hover:text-black transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                  >
                    {lang === 'en' ? 'Watch Reports' : 'वीडियो रिपोर्ट्स'}
                  </button>
                </div>

              </div>

              {/* Scrolling indicator chevrons */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-70 animate-bounce">
                <span className="text-[9px] font-mono tracking-widest uppercase text-white/50">
                  {lang === 'en' ? 'Scroll' : 'नीचे जाएं'}
                </span>
                <span className="w-1.5 h-1.5 border-r-2 border-b-2 border-gold rotate-45" />
              </div>
            </section>

            {/* LIVE COUNT-UP STATS COUNTER SECTION */}
            <StatsCounter lang={lang} />

            {/* FEATURED BREAKING NEWS GRID (ASYMMETRIC GRID WITH IMAGES FROM UPLOADS) */}
            <section className="py-20 px-4 md:px-6 bg-[#0A0A0A]" id="featured-stories">
              <div className="max-w-7xl mx-auto">
                
                {/* Section Header */}
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold text-gold uppercase tracking-widest font-poppins block mb-1">
                      {lang === 'en' ? 'CRITICAL EVENTS' : 'अति महत्वपूर्ण घटनाक्रम'}
                    </span>
                    <h2 className="font-serif font-bold text-2xl md:text-3xl lg:text-4xl text-white">
                      {lang === 'en' ? 'Featured News Alerts' : 'मुख्य व ताज़ा समाचार'}
                    </h2>
                  </div>
                  <button 
                    onClick={() => handleLinkClick('news')}
                    className="text-xs font-bold text-gold hover:underline flex items-center gap-1 font-poppins"
                  >
                    <span>{lang === 'en' ? 'View All Stories' : 'सभी ख़बरें देखें'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Asymmetric grid layout: 1 large on left, 2 stacked on right */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  
                  {/* Left Column (60% width — 3/5 cols) */}
                  <div className="lg:col-span-3">
                    <div 
                      onClick={() => handleSelectArticle('bhopal-ethanol-tanker-fire-averted')}
                      className="group relative h-full min-h-[400px] flex flex-col justify-end rounded-2xl overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-300 cursor-pointer shadow-xl"
                    >
                      {/* Image background with gradient */}
                      <div className="absolute inset-0 z-0 bg-black">
                        <PremiumImage 
                          src="https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?q=80&w=800" 
                          alt="Ethanol tanker fire" 
                          fallbackType="news"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.4]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                      </div>

                      {/* Content overlay */}
                      <div className="relative z-20 p-6 md:p-8">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="bg-breaking text-white text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded animate-pulse">
                            {lang === 'en' ? 'URGENT' : 'तात्कालिक'}
                          </span>
                          <span className="text-xs text-white/60 font-mono">July 8, 2026</span>
                        </div>
                        <h3 className="font-devanagari font-black text-xl md:text-2xl text-white group-hover:text-gold transition-colors leading-snug mb-3">
                          {lang === 'en' 
                            ? "Bhopal: Fire Breaks out in Cabin of Ethanol-Loaded Tanker, Explosive Disaster Averted" 
                            : "भोपाल: एथनॉल से भरे टैंकर के केबिन में लगी भीषण आग, सूझबूझ से बचा बड़ा धमाका"}
                        </h3>
                        <p className="text-xs md:text-sm text-cream/70 line-clamp-2 leading-relaxed mb-4">
                          {lang === 'en'
                            ? "Commuters near AISER college panicked as black smoke billowed from the tanker. Firefighters tackled the blaze swiftly, keeping it strictly confined to the cab."
                            : "आइसर कॉलेज के पास अचानक धू-धू कर जल उठा एथनॉल टैंकर का केबिन। मौके पर पहुँचे दमकल विभाग के दल ने मात्र 10 मिनट में बुझाई आग, सुरक्षित बचा मुख्य भाग।"}
                        </p>
                        <span className="text-xs font-bold text-gold flex items-center gap-1 font-poppins">
                          <span>{lang === 'en' ? 'Read Full Report' : 'पूरी खबर पढ़ें'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (40% width — 2/5 cols stacked) */}
                  <div className="lg:col-span-2 flex flex-col gap-6">
                    
                    {/* Stack Card 1: School Van */}
                    <div 
                      onClick={() => handleSelectArticle('bhopal-school-van-accident-koh-e-fiza')}
                      className="group flex flex-col sm:flex-row bg-[#1C1C1C] border border-white/5 hover:border-gold/30 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
                    >
                      <div className="relative aspect-video sm:aspect-square sm:w-40 shrink-0 overflow-hidden bg-black">
                        <PremiumImage 
                          src="https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=600" 
                          alt="School van accident" 
                          fallbackType="news"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 flex flex-col justify-center">
                        <div className="flex items-center gap-1.5 mb-1.5 text-[10px] font-mono text-white/50">
                          <span className="text-gold font-bold uppercase">{lang === 'en' ? 'INCIDENT' : 'दुर्घटना'}</span>
                          <span>|</span>
                          <span>July 7, 2026</span>
                        </div>
                        <h4 className="font-devanagari font-bold text-sm md:text-[15px] text-white group-hover:text-gold transition-colors leading-snug line-clamp-2 mb-2">
                          {lang === 'en'
                            ? "Sian School Van Rammed into Pole on Co-e-fiza Flyover, All 6 Kids Escaped Safe"
                            : "कोहेफिजा पंचवटी ब्रिज पर तेज रफ्तार स्कूल वैन खंभे से टकराई, राहगीरों ने सुरक्षित निकाले सभी 6 बच्चे"}
                        </h4>
                        <span className="text-xs font-semibold text-gold font-poppins">{lang === 'en' ? 'Read More' : 'आगे पढ़ें'} →</span>
                      </div>
                    </div>

                    {/* Stack Card 2: e-Rickshaw Regulation */}
                    <div 
                      onClick={() => handleSelectArticle('bhopal-erickshaw-route-regularization-drive')}
                      className="group flex flex-col sm:flex-row bg-[#1C1C1C] border border-white/5 hover:border-gold/30 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
                    >
                      <div className="relative aspect-video sm:aspect-square sm:w-40 shrink-0 overflow-hidden bg-black">
                        <PremiumImage 
                          src="https://images.unsplash.com/photo-1561361531-99e224e72365?q=80&w=600" 
                          alt="e-Rickshaw routes" 
                          fallbackType="news"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 flex flex-col justify-center">
                        <div className="flex items-center gap-1.5 mb-1.5 text-[10px] font-mono text-white/50">
                          <span className="text-gold font-bold uppercase">{lang === 'en' ? 'INFRA' : 'इंफ्रा'}</span>
                          <span>|</span>
                          <span>July 5, 2026</span>
                        </div>
                        <h4 className="font-devanagari font-bold text-sm md:text-[15px] text-white group-hover:text-gold transition-colors leading-snug line-clamp-2 mb-2">
                          {lang === 'en'
                            ? "Bhopal Traffic Overhaul: Fixed Routes Planned for 15,000+ e-Rickshaws to Ease Jams"
                            : "15 हजार ई-रिक्शों के संचालन पर लगेगा अंकुश, प्रशासन 15 दिन में तय करेगा रूट, ब्लैक स्पॉट चिन्हित"}
                        </h4>
                        <span className="text-xs font-semibold text-gold font-poppins">{lang === 'en' ? 'Read More' : 'आगे पढ़ें'} →</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </section>

            {/* LATEST NEWS GRID WITH HORIZONTAL FILTER TABS */}
            <section className="py-20 px-4 md:px-6 bg-[#1C1C1C]" id="latest-news-grid-section">
              <div className="max-w-7xl mx-auto">
                
                {/* Header title */}
                <div className="text-center mb-10">
                  <span className="text-[11px] font-bold text-gold uppercase tracking-widest font-poppins block mb-1">
                    {lang === 'en' ? 'LATEST UPDATES' : 'सबसे ताज़ा ख़बरें'}
                  </span>
                  <h2 className="font-serif font-bold text-2xl md:text-3xl lg:text-4xl text-white">
                    {lang === 'en' ? 'The News Grid' : 'स्थानीय समाचार फ़ीड'}
                  </h2>
                </div>

                {/* Filter tabs row */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-10" id="latest-news-filters">
                  {[
                    { id: 'all', label: { en: 'All Updates', hi: 'सभी ख़बरें' } },
                    { id: 'breaking', label: { en: 'Breaking', hi: 'ताज़ा' } },
                    { id: 'government', label: { en: 'Government', hi: 'शासकीय' } },
                    { id: 'infrastructure', label: { en: 'Infrastructure', hi: 'इंफ्रास्ट्रक्चर' } },
                    { id: 'education', label: { en: 'Education', hi: 'शिक्षा' } },
                    { id: 'promotions', label: { en: 'Promotions', hi: 'विशेष प्रचार' } }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setNewsCategoryFilter(tab.id)}
                      className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all cursor-pointer font-poppins ${
                        newsCategoryFilter === tab.id 
                          ? 'bg-gold border-gold text-black font-extrabold shadow-md'
                          : 'bg-black/20 border-white/10 text-white/70 hover:text-white hover:bg-black/40'
                      }`}
                    >
                      {lang === 'en' ? tab.label.en : tab.label.hi}
                    </button>
                  ))}
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArticles.slice(0, 6).map((article) => (
                    <NewsCard 
                      key={article.id}
                      article={article}
                      lang={lang}
                      onSelect={handleSelectArticle}
                      isBookmarked={bookmarks.includes(article.slug)}
                      onToggleBookmark={(slug, e) => handleToggleBookmark(slug, e)}
                    />
                  ))}
                </div>

              </div>
            </section>

            {/* VIDEO NEWS HUB (CUSTOM PLAYER WITH PLAYLIST) */}
            <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-[#0A0A0A] to-[#1C1C1C]" id="video-news-hub">
              <div className="max-w-7xl mx-auto">
                
                {/* Header */}
                <div className="mb-10 text-center lg:text-left">
                  <span className="text-[11px] font-bold text-gold uppercase tracking-widest font-poppins block mb-1">
                    {lang === 'en' ? 'VIDEO REPORTS' : 'वीडियो रिपोर्ट्स'}
                  </span>
                  <h2 className="font-serif font-bold text-2xl md:text-3xl text-white">
                    {lang === 'en' ? 'Bhopal Broadcast Hub' : 'ग्राउंड वीडियो समाचार'}
                  </h2>
                </div>

                {/* Layout: Left Video Player (65%) + Right Playlist (35%) */}
                <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
                  
                  {/* Player Stage (65% width — 6/10 cols) */}
                  <div className="lg:col-span-6 flex flex-col">
                    <VideoPlayer video={activeVideo} lang={lang} />
                    <div className="mt-4">
                      <span className="text-xs text-gold font-bold font-poppins uppercase tracking-widest">{activeVideo.category} report</span>
                      <h3 className="font-devanagari font-extrabold text-lg md:text-xl text-white leading-snug mt-1">
                        {lang === 'en' ? activeVideo.title.en : activeVideo.title.hi}
                      </h3>
                      <p className="text-xs md:text-sm text-cream/70 mt-2 leading-relaxed">
                        {lang === 'en' ? activeVideo.description.en : activeVideo.description.hi}
                      </p>
                    </div>
                  </div>

                  {/* Sidebar Playlist (35% width — 4/10 cols stacked) */}
                  <div className="lg:col-span-4 flex flex-col bg-[#101010] border border-white/5 rounded-xl overflow-hidden p-4 max-h-[460px] overflow-y-auto">
                    <span className="text-xs font-bold text-white/50 uppercase font-poppins tracking-wider border-b border-white/5 pb-2 mb-3">
                      {lang === 'en' ? 'Playlist Video Reports' : 'वीडियो प्लेलिस्ट'}
                    </span>
                    <div className="flex flex-col gap-3">
                      {VIDEOS_DATABASE.map((v) => (
                        <div
                          key={v.id}
                          onClick={() => {
                            setActiveVideo(v);
                            window.scrollTo({ top: document.getElementById('video-news-hub')?.offsetTop ? document.getElementById('video-news-hub')!.offsetTop - 80 : 0, behavior: 'smooth' });
                          }}
                          className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-all ${
                            activeVideo.id === v.id 
                              ? 'bg-gold/10 border border-gold/30 text-gold' 
                              : 'bg-black/30 border border-transparent hover:bg-white/5'
                          }`}
                        >
                          <div className="relative w-24 h-14 shrink-0 rounded overflow-hidden bg-black">
                            <PremiumImage 
                              src={v.thumbnailUrl} 
                              alt={v.title.en} 
                              fallbackType="video"
                              className="w-full h-full object-cover" 
                            />
                            <span className="absolute bottom-1 right-1 bg-black/80 px-1 py-0.5 rounded text-[9px] font-mono text-white">
                              {v.duration}
                            </span>
                          </div>
                          <div className="flex flex-col justify-center">
                            <h4 className="font-devanagari font-bold text-xs text-white leading-snug line-clamp-2">
                              {lang === 'en' ? v.title.en : v.title.hi}
                            </h4>
                            <span className="text-[9px] text-white/40 font-mono mt-1">{v.views}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* BRAND PROMOTION — "GROW WITH US" INCREDIBLE HIGH FIDELITY LAYOUT */}
            <section className="py-20 px-4 md:px-6 bg-[#0A0A0A] text-white border-y border-gold/30" id="brand-promotions-intro">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Left Side */}
                  <div className="flex flex-col gap-5">
                    <span className="text-[11px] font-bold text-gold uppercase tracking-widest font-poppins block bg-white/5 border border-gold/30 px-3 py-1 rounded-full w-max">
                      {lang === 'en' ? 'ADVERTISE WITH US' : 'व्यवसाय विज्ञापन सेवा'}
                    </span>
                    <h2 className="font-serif font-black text-3xl md:text-4xl text-white leading-tight">
                      {lang === 'en' ? 'Grow Your Brand With Bhopal’s Most Trusted Voice' : 'भोपाल के सबसे बड़े लोकल नेटवर्क के साथ अपने व्यवसाय को बढ़ाएं'}
                    </h2>
                    <p className="text-sm md:text-base text-cream/70 leading-relaxed font-sans">
                      {lang === 'en'
                        ? "Connect your products directly with over 143,000 highly active, local Bhopal citizens who trust Citizen of Bhopal for their daily ground reporting, events, and business directories."
                        : "अपनी दुकान, RESTAURANT, शोरूम या सर्विस का सीधा प्रचार करें। भोपाल की 1.43 लाख से अधिक सक्रिय स्थानीय जनता तक सीधा संपर्क स्थापित करने के लिए सिटीजन ऑफ भोपाल सबसे उपयुक्त माध्यम है।"}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                      {[
                        { title: 'Targeted Local Reach', desc: 'Directly target city-wide customers' },
                        { title: 'Rich Media Campaigns', desc: 'Insta reels, custom videos & banners' },
                        { title: 'Event Media Coverage', desc: 'Live reporting from your business venue' },
                        { title: 'Full-Service Marketing', desc: 'End-to-end strategy & design support' }
                      ].map((point, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start">
                          <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-poppins font-bold text-xs text-white">{point.title}</h4>
                            <p className="text-[11px] text-white/50">{point.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 mt-4">
                      <button
                        onClick={() => handleLinkClick('promotions')}
                        className="w-full sm:w-auto bg-gold hover:bg-[#F4E4BC] text-black font-poppins font-black text-xs uppercase tracking-widest px-6 py-3.5 rounded-lg transition-all shadow-[0_4px_15px_rgba(212,175,55,0.25)] cursor-pointer"
                      >
                        {lang === 'en' ? 'View Promotion Pricing' : 'प्रमोशन प्लान्स देखें'}
                      </button>
                      <a 
                        href="mailto:citizenofbhopal@gmail.com" 
                        className="text-xs font-bold text-gold hover:underline font-poppins uppercase tracking-wider"
                      >
                        citizenofbhopal@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Right Side: Visual Collage + floating statistic badges */}
                  <div className="relative">
                    {/* Collaged image */}
                    <div className="aspect-video w-full rounded-2xl overflow-hidden border-2 border-gold/30 shadow-2xl bg-black">
                      <PremiumImage 
                        src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800" 
                        alt="past promotions" 
                        fallbackType="business"
                        className="w-full h-full object-cover" 
                      />
                    </div>

                    {/* Floating badge 1 */}
                    <div className="absolute -top-6 -left-6 bg-[#0A0A0A] text-white p-4 rounded-xl shadow-xl border border-gold/20 flex flex-col gap-0.5 select-none animate-bounce" style={{ animationDuration: '4s' }}>
                      <span className="text-xs text-gold font-bold font-poppins">500+</span>
                      <span className="text-[9px] text-white/60 uppercase font-mono tracking-wider">Brands Promoted</span>
                    </div>

                    {/* Floating badge 2 */}
                    <div className="absolute -bottom-6 -right-6 bg-gold text-black p-4 rounded-xl shadow-xl border border-white/10 flex flex-col gap-0.5 select-none animate-bounce" style={{ animationDuration: '3s' }}>
                      <span className="text-xs font-black font-poppins">2M+</span>
                      <span className="text-[9px] text-black/70 uppercase font-mono tracking-wider">Monthly Views</span>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* INSTAGRAM LIVE FEED SHOWCASE */}
            <section className="py-20 px-4 md:px-6 bg-[#0A0A0A]" id="instagram-feed">
              <div className="max-w-7xl mx-auto">
                
                {/* Header */}
                <div className="text-center mb-12">
                  <span className="text-[11px] font-bold text-gold uppercase tracking-widest font-poppins block mb-1">
                    {lang === 'en' ? 'INSTAGRAM COMMUNITY' : 'इंस्टाग्राम कम्युनिटी'}
                  </span>
                  <h2 className="font-serif font-bold text-2xl md:text-3xl text-white flex items-center justify-center gap-1.5">
                    <Instagram className="w-6 h-6 text-pink-500 animate-pulse" />
                    <span>Follow @citizen_of_bhopal</span>
                  </h2>
                  <p className="text-xs text-white/40 font-mono mt-1">Live Updates • 143K+ Community Members</p>
                </div>

                {/* 6 Square Grid of mock posts */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
                  {[
                    { img: 'https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?q=80&w=300', likes: '1.2K', cap: 'Ethanol tanker incident caught on camera...' },
                    { img: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=300', likes: '2.4K', cap: 'Locals rescue children safely from school van...' },
                    { img: 'https://images.unsplash.com/photo-1561361531-99e224e72365?q=80&w=300', likes: '980', cap: 'New routes proposed for Bhopal e-rickshaws...' },
                    { img: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=300', likes: '5.1K', cap: 'Beautiful waterfalls to visit around MP this monsoon...' },
                    { img: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=300', likes: '3.3K', cap: 'Sandipani school admission debate heats up...' },
                    { img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=300', likes: '870', cap: 'Late ITR filing penalty guidelines by Online Mitra India...' }
                  ].map((post, i) => (
                    <a 
                      href="https://www.instagram.com/citizen_of_bhopal" 
                      target="_blank" 
                      rel="noreferrer"
                      key={i} 
                      className="group relative aspect-square rounded-xl overflow-hidden border border-white/5 cursor-pointer bg-black"
                    >
                      <PremiumImage 
                        src={post.img} 
                        alt={post.cap} 
                        fallbackType="scenic"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      />
                      {/* Dark overlay with likes count + text */}
                      <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center p-3 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <Heart className="w-5 h-5 text-gold fill-currentColor mb-1" />
                        <span className="text-xs font-bold font-poppins">{post.likes} Likes</span>
                        <p className="text-[10px] text-cream/70 line-clamp-2 leading-relaxed mt-1">{post.cap}</p>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="flex justify-center">
                  <a
                    href="https://www.instagram.com/citizen_of_bhopal"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#D4AF37] hover:bg-[#F4E4BC] text-black font-poppins font-black text-xs uppercase tracking-widest px-8 py-3.5 rounded-lg flex items-center gap-1.5 transition-colors shadow-lg shadow-gold/20"
                  >
                    <Instagram className="w-4 h-4 text-black" />
                    <span>Join 143K+ Community on Instagram</span>
                  </a>
                </div>

              </div>
            </section>

            {/* SERVICES INCREDIBLE CARDS GRID */}
            <section className="py-20 px-4 md:px-6 bg-[#1C1C1C]" id="services">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <span className="text-[11px] font-bold text-gold uppercase tracking-widest font-poppins block mb-1">
                    {lang === 'en' ? 'OUR CAPABILITIES' : 'हमारी सेवाएं'}
                  </span>
                  <h2 className="font-serif font-bold text-2xl md:text-3xl text-white">
                    {lang === 'en' ? 'What We Offer' : 'हमारा योगदान व सेवाएं'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SERVICE_OFFERS.map((offer) => (
                    <div 
                      key={offer.id}
                      className="group bg-[#0A0A0A] p-6 rounded-2xl border border-white/5 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col gap-4 shadow-lg"
                    >
                      <div className="w-12 h-12 rounded-full bg-gold/10 text-gold border border-gold/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Landmark className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-poppins font-bold text-sm md:text-base text-white group-hover:text-gold transition-colors">
                          {lang === 'en' ? offer.title.en : offer.title.hi}
                        </h4>
                        <p className="text-xs text-cream/70 leading-relaxed mt-2 font-sans">
                          {lang === 'en' ? offer.description.en : offer.description.hi}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CLIENT TESTIMONIALS (CAROUSEL SLIDER) */}
            <section className="py-20 px-4 md:px-6 bg-[#0A0A0A]" id="testimonials">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <span className="text-[11px] font-bold text-gold uppercase tracking-widest font-poppins block mb-1">
                    {lang === 'en' ? 'PARTNER SATISFACTION' : 'संतुष्ट सहयोगी'}
                  </span>
                  <h2 className="font-serif font-bold text-2xl md:text-3xl text-white">
                    {lang === 'en' ? 'Testimonials' : 'सहयोगियों की राय'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((test) => (
                    <div 
                      key={test.id}
                      className="bg-[#1C1C1C] border border-white/5 p-6 rounded-2xl shadow-xl flex flex-col justify-between"
                    >
                      <div>
                        {/* 5 gold stars */}
                        <div className="flex gap-1 text-gold mb-4">
                          {[...Array(test.rating)].map((_, i) => (
                            <span key={i} className="text-sm">★</span>
                          ))}
                        </div>
                        <p className="text-xs md:text-sm text-cream/80 italic leading-relaxed font-sans">
                          {lang === 'en' ? test.text.en : test.text.hi}
                        </p>
                      </div>
                      <div className="border-t border-white/5 mt-5 pt-4 flex flex-col">
                        <span className="text-xs font-bold text-white font-poppins">
                          {lang === 'en' ? test.clientName.en : test.clientName.hi}
                        </span>
                        <span className="text-[10px] text-white/40 mt-0.5 font-mono">
                          {test.businessName}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* GOLD GRADIENT NEWSLETTER SIGNUP BOX */}
            <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-[#1C1C1C] to-[#0A0A0A] border-y border-gold/15" id="newsletter-segment">
              <div className="max-w-3xl mx-auto rounded-3xl bg-black p-8 md:p-12 text-center border border-gold/30 shadow-2xl relative overflow-hidden">
                {/* Accent glow */}
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
                <span className="text-[10px] font-bold text-gold uppercase tracking-[6px] font-poppins block mb-2">
                  {lang === 'en' ? 'STAY INFORMED' : 'जुड़े रहें हमसे'}
                </span>
                <h2 className="font-serif font-black text-2xl md:text-3xl text-white mb-2">
                  {lang === 'en' ? 'Stay Updated Daily' : 'भोपाल की हर खबर, सीधे आपके व्हाट्सएप पर'}
                </h2>
                <p className="text-xs md:text-sm text-cream/70 max-w-lg mx-auto leading-relaxed mb-6">
                  {lang === 'en'
                    ? "Never miss a local update, traffic advisory, safety alert, or government announcement from Bhopal city."
                    : "बिना किसी स्पैम के, भोपाल शहर की महत्वपूर्ण प्रशासनिक घोषणाएं, स्थानीय अपडेट और समाचार सीधे अपने पास प्राप्त करें।"}
                </p>

                <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                  <input 
                    type="email" 
                    placeholder={lang === 'en' ? 'Your email address' : 'अपना ईमेल आईडी दर्ज करें'}
                    className="flex-grow bg-[#1C1C1C] text-white border border-white/10 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:border-gold font-poppins"
                  />
                  <button 
                    onClick={() => alert(lang === 'en' ? 'Thank you for subscribing!' : 'जुड़ने के लिए धन्यवाद!')}
                    className="bg-gold hover:bg-[#F4E4BC] text-black font-poppins font-black text-xs uppercase tracking-widest px-6 py-3 rounded-lg transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Subscribe' : 'सब्सक्राइब'}
                  </button>
                </div>
                <p className="text-[10px] text-white/30 font-mono mt-3">
                  No spam. Unsubscribe anytime.
                </p>
              </div>
            </section>

          </div>
        )}

        {/* ==================================== */}
        {/* TAB 2: NEWS FEED PAGE                */}
        {/* ==================================== */}
        {activeTab === 'news' && (
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 animate-fade-in" id="news-feed-page">
            
            {/* Header titles */}
            <div className="border-b border-white/5 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-gold uppercase tracking-widest block font-poppins">
                  {lang === 'en' ? 'BHOPAL ARCHIVES' : 'ग्राउंड समाचार पुरालेख'}
                </span>
                <h1 className="font-serif font-black text-3xl md:text-4xl text-white mt-1">
                  {lang === 'en' ? 'Local Ground News Feed' : 'ताज़ा स्थानीय समाचार फ़ीड'}
                </h1>
              </div>

              {/* Instant Search result indicator */}
              {searchQuery && (
                <div className="text-xs bg-gold/10 border border-gold/30 rounded-lg px-3 py-1.5 flex items-center gap-1.5 font-poppins text-gold">
                  <span>Search results for: <strong>"{searchQuery}"</strong></span>
                  <button onClick={() => { setSearchQuery(''); setSearchTerm(''); }} className="text-white hover:text-gold font-bold">×</button>
                </div>
              )}
            </div>

            {/* Sidebar filter (25%) + Content Catalog (75%) layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* Left filter side controls (1/4 cols) */}
              <div className="space-y-6 lg:border-r lg:border-white/5 lg:pr-6">
                
                {/* Search box inside sidebar */}
                <div>
                  <label className="block text-xs font-bold text-white/50 uppercase tracking-widest font-poppins mb-2">
                    {lang === 'en' ? 'Search News' : 'खबर खोजें'}
                  </label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={handleSearchKeyPress}
                      placeholder={lang === 'en' ? 'Type keyword...' : 'खोज कीवर्ड लिखें...'}
                      className="w-full bg-[#1C1C1C] text-xs text-white border border-white/10 rounded-lg pl-3.5 pr-10 py-2.5 focus:outline-none focus:border-gold font-poppins"
                    />
                    <button 
                      onClick={() => setSearchQuery(searchTerm)}
                      className="absolute right-2.5 top-2.5 text-white/40 hover:text-gold"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Bookmark Filter Switch Toggle */}
                <div className="bg-charcoal/40 border border-white/5 p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-gold fill-currentColor" />
                      <span className="text-xs font-bold font-poppins">{lang === 'en' ? 'Bookmarked Only' : 'बुकमार्क समाचार'}</span>
                    </div>
                    <button
                      onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
                      className={`w-10 h-6 rounded-full p-0.5 transition-all cursor-pointer ${
                        showBookmarksOnly ? 'bg-gold' : 'bg-white/10'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-black transition-transform ${
                        showBookmarksOnly ? 'translate-x-4' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                  <p className="text-[10px] text-white/40 leading-normal mt-2">
                    {lang === 'en' ? 'Show only articles saved in your local bookmarks.' : 'केवल वही लेख दिखाएं जो आपके लोकल ब्राउज़र बुकमार्क में सहेजे गए हैं।'}
                  </p>
                </div>

                {/* Categories */}
                <div>
                  <span className="block text-xs font-bold text-white/50 uppercase tracking-widest font-poppins mb-3">
                    {lang === 'en' ? 'Category Filters' : 'श्रेणी फ़िल्टर'}
                  </span>
                  <div className="flex flex-col gap-2">
                    {[
                      { id: 'all', label: { en: 'All Categories', hi: 'सभी श्रेणियां' } },
                      { id: 'breaking', label: { en: 'Breaking News', hi: 'ताज़ा ख़बरें' } },
                      { id: 'government', label: { en: 'Government Updates', hi: 'शासकीय घोषणाएं' } },
                      { id: 'infrastructure', label: { en: 'Infrastructure', hi: 'सड़क व विकास' } },
                      { id: 'education', label: { en: 'Education Desk', hi: 'शिक्षा क्षेत्र' } },
                      { id: 'promotions', label: { en: 'Promotional Offers', hi: 'विज्ञापन' } }
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setNewsCategoryFilter(cat.id)}
                        className={`text-xs font-semibold text-left px-3.5 py-2 rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                          newsCategoryFilter === cat.id 
                            ? 'bg-gold/10 border-l-4 border-gold text-gold font-bold' 
                            : 'text-white/70 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{lang === 'en' ? cat.label.en : cat.label.hi}</span>
                        <ChevronRight className="w-3 h-3 text-white/30" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Zone filter list */}
                <div>
                  <span className="block text-xs font-bold text-white/50 uppercase tracking-widest font-poppins mb-3">
                    {lang === 'en' ? 'Bhopal Municipal Zones' : 'भोपाल नगर निगम जोन'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['VIP Road', 'Koh-e-Fiza', 'New Market', 'MP Nagar', 'Arera Colony', 'Bada Talaab', 'Misrod'].map((zone) => (
                      <button
                        key={zone}
                        onClick={() => {
                          setSearchTerm(zone);
                          setSearchQuery(zone);
                        }}
                        className="text-[10px] font-bold font-poppins bg-charcoal text-cream/70 hover:text-gold hover:border-gold/30 px-2.5 py-1 rounded border border-white/5 transition-colors"
                      >
                        {zone}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sorting order */}
                <div>
                  <span className="block text-xs font-bold text-white/50 uppercase tracking-widest font-poppins mb-2">
                    {lang === 'en' ? 'Sort Catalog' : 'क्रमबद्ध करें'}
                  </span>
                  <select
                    value={newsSortOrder}
                    onChange={(e: any) => setNewsSortOrder(e.target.value)}
                    className="w-full bg-[#1C1C1C] border border-white/10 text-xs text-white rounded-lg p-2 focus:outline-none focus:border-gold font-poppins"
                  >
                    <option value="latest">{lang === 'en' ? 'Latest Stories First' : 'नवीनतम समाचार पहले'}</option>
                    <option value="popular">{lang === 'en' ? 'Most Popular Reads' : 'सर्वाधिक पढ़े जाने वाले'}</option>
                  </select>
                </div>

              </div>

              {/* Right Content Catalog list (3/4 cols) */}
              <div className="lg:col-span-3">
                {filteredArticles.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="news-catalog-grid">
                    {filteredArticles.map((article) => (
                      <NewsCard 
                        key={article.id}
                        article={article}
                        lang={lang}
                        onSelect={handleSelectArticle}
                        isBookmarked={bookmarks.includes(article.slug)}
                        onToggleBookmark={(slug, e) => handleToggleBookmark(slug, e)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#1C1C1C] border border-white/5 rounded-2xl p-12 text-center" id="news-empty-view">
                    <HelpCircle className="w-12 h-12 text-gold mx-auto mb-4 animate-bounce" />
                    <h3 className="font-serif font-bold text-lg text-white mb-2">
                      {lang === 'en' ? 'No News Found' : 'कोई खबर नहीं मिली'}
                    </h3>
                    <p className="text-xs text-cream/70 leading-normal max-w-md mx-auto mb-6">
                      {lang === 'en' 
                        ? 'There are no active stories matching your active filters. Try searching for other terms like "Bhopal" or clear filters.' 
                        : 'सक्रिय फ़िल्टर के अनुकूल कोई खबर उपलब्ध नहीं है। कृपया कोई अन्य कीवर्ड खोजें या फ़िल्टर रीसेट करें।'}
                    </p>
                    <button
                      onClick={() => {
                        setNewsCategoryFilter('all');
                        setShowBookmarksOnly(false);
                        setSearchQuery('');
                        setSearchTerm('');
                      }}
                      className="bg-gold text-black text-xs font-bold font-poppins px-6 py-2 rounded-lg"
                    >
                      {lang === 'en' ? 'Reset All Filters' : 'सभी फ़िल्टर रीसेट करें'}
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* ==================================== */}
        {/* TAB 3: SINGLE ARTICLE READ PAGE      */}
        {/* ==================================== */}
        {activeTab === 'news-article' && selectedArticleSlug && (
          <div className="bg-[#0A0A0A]" id="news-single-article-viewer">
            {(() => {
              const article = NEWS_DATABASE.find(item => item.slug === selectedArticleSlug);
              if (article) {
                return (
                  <SingleArticle 
                    article={article}
                    lang={lang}
                    onBack={() => {
                      setActiveTab('news');
                      setSelectedArticleSlug(null);
                    }}
                    onSelectArticle={handleSelectArticle}
                    isBookmarked={bookmarks.includes(article.slug)}
                    onToggleBookmark={() => handleToggleBookmark(article.slug)}
                  />
                );
              } else {
                return (
                  <div className="text-center py-20">
                    <p className="text-red-500">Article not found.</p>
                    <button onClick={() => setActiveTab('news')} className="bg-gold text-black px-4 py-2 rounded mt-4">Go Back</button>
                  </div>
                );
              }
            })()}
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 4: VIDEO HUB PAGE                */}
        {/* ==================================== */}
        {activeTab === 'videos' && (
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 animate-fade-in" id="videos-tab-page">
            
            {/* Header titles */}
            <div className="border-b border-white/5 pb-6 mb-8">
              <span className="text-xs font-bold text-gold uppercase tracking-widest block font-poppins">
                {lang === 'en' ? 'CINEMATIC COVERAGE' : 'वीडियो जर्नलिज्म'}
              </span>
              <h1 className="font-serif font-black text-3xl md:text-4xl text-white mt-1">
                {lang === 'en' ? 'Video Report Center' : 'वीडियो रिपोर्ट सेंटर (यूट्यूब स्टाइल)'}
              </h1>
            </div>

            {/* Large Featured Player */}
            <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 mb-12">
              <div className="lg:col-span-7 flex flex-col">
                <VideoPlayer video={activeVideo} lang={lang} />
                <div className="mt-4 bg-[#1C1C1C] border border-white/5 p-5 rounded-xl">
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <span className="bg-gold text-black text-[10px] font-extrabold tracking-widest uppercase px-2 py-0.5 rounded">
                      {activeVideo.category}
                    </span>
                    <span className="text-xs text-white/40 font-mono">Posted {activeVideo.date} • {activeVideo.views}</span>
                  </div>
                  <h2 className="font-devanagari font-black text-lg md:text-2xl text-white leading-snug">
                    {lang === 'en' ? activeVideo.title.en : activeVideo.title.hi}
                  </h2>
                  <p className="text-xs md:text-sm text-cream/70 leading-relaxed mt-3 pt-3 border-t border-white/5">
                    {lang === 'en' ? activeVideo.description.en : activeVideo.description.hi}
                  </p>
                </div>
              </div>

              {/* Vertical Playlist Stack */}
              <div className="lg:col-span-3 flex flex-col bg-[#101010] border border-white/5 rounded-xl p-4 max-h-[500px] overflow-y-auto">
                <span className="text-xs font-bold text-white/50 uppercase tracking-widest font-poppins pb-2 mb-3 border-b border-white/5">
                  {lang === 'en' ? 'More Bhopal Videos' : 'अन्य वीडियो रिपोर्ट्स'}
                </span>
                <div className="flex flex-col gap-3">
                  {VIDEOS_DATABASE.map((v) => (
                    <div
                      key={v.id}
                      onClick={() => setActiveVideo(v)}
                      className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-all ${
                        activeVideo.id === v.id 
                          ? 'bg-gold/10 border border-gold/30 text-gold' 
                          : 'bg-black/30 border border-transparent hover:bg-white/5'
                      }`}
                    >
                      <div className="relative w-24 h-14 shrink-0 rounded overflow-hidden bg-black">
                        <PremiumImage 
                          src={v.thumbnailUrl} 
                          alt={v.title.en} 
                          fallbackType="video"
                          className="w-full h-full object-cover" 
                        />
                        <span className="absolute bottom-1 right-1 bg-black/80 px-1 py-0.5 rounded text-[9px] font-mono text-white">
                          {v.duration}
                        </span>
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="font-devanagari font-bold text-xs text-white leading-snug line-clamp-2">
                          {lang === 'en' ? v.title.en : v.title.hi}
                        </h4>
                        <span className="text-[9px] text-white/40 font-mono mt-1">{v.views}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Video category grids */}
            <div>
              <h3 className="font-poppins font-bold text-sm text-gold uppercase tracking-widest mb-6">
                {lang === 'en' ? 'All Video Catalogs' : 'वीडियो सूची पुरालेख'}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {VIDEOS_DATABASE.map((vid) => (
                  <div
                    key={vid.id}
                    onClick={() => {
                      setActiveVideo(vid);
                      window.scrollTo({ top: 120, behavior: 'smooth' });
                    }}
                    className="group bg-[#1C1C1C] border border-white/5 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-all"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <PremiumImage 
                        src={vid.thumbnailUrl} 
                        alt={vid.title.en} 
                        fallbackType="video"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <span className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-mono text-white">
                        {vid.duration}
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-devanagari font-bold text-xs md:text-sm text-white line-clamp-2 group-hover:text-gold leading-snug transition-colors">
                        {lang === 'en' ? vid.title.en : vid.title.hi}
                      </h4>
                      <span className="text-[10px] text-white/40 block mt-2 font-mono">{vid.views} • {vid.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ==================================== */}
        {/* TAB 5: BRAND PROMOTIONS PAGE        */}
        {/* ==================================== */}
        {activeTab === 'promotions' && (
          <div id="promotions-tab-page" className="animate-fade-in">
            
            {/* Elegant gold header banner */}
            <div className="relative bg-gradient-to-b from-[#1C1C1C] to-[#0A0A0A] text-white py-20 px-6 text-center border-b border-gold/20 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-gold/5 rounded-full blur-[80px] pointer-events-none" />
              <span className="text-[10px] font-bold text-gold uppercase tracking-[6px] font-poppins block mb-3">
                {lang === 'en' ? 'GROW WITH US' : 'व्यवसाय संवर्धन कार्यक्रम'}
              </span>
              <h1 className="font-serif font-black text-3xl md:text-5xl lg:text-[54px] text-white leading-tight mb-4 tracking-tight">
                {lang === 'en' ? 'Elevate Your Local Brand' : 'अपने व्यवसाय को दें नई ऊंचाइयां'}
              </h1>
              <p className="text-xs md:text-sm font-medium text-white/60 max-w-xl mx-auto leading-relaxed">
                {lang === 'en'
                  ? "Advertise on Bhopal's most active digital voice and connect with 143,000+ local customers instantly."
                  : "भोपाल के अग्रणी और सर्वाधिक लोकप्रिय डिजिटल समाचार मंच पर विज्ञापन देकर अपने व्यापार को बढ़ाएं।"}
              </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
              
              {/* Pricing Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16" id="promotions-pricing-plans">
                
                {/* Basic Plan */}
                <div className="bg-[#1C1C1C] border border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-gold/20 transition-all duration-300 hover:shadow-xl">
                  <div>
                    <span className="text-xs font-bold font-poppins text-white/50 uppercase tracking-widest block mb-1">Basic Plan</span>
                    <h3 className="font-serif font-black text-2xl text-white mb-4">₹2,999</h3>
                    <div className="w-12 h-[2px] bg-gold mb-6" />
                    <ul className="space-y-3.5 text-xs text-cream/70 font-poppins">
                      <li className="flex items-center gap-2">✔ 1 Instagram Dedicated Post</li>
                      <li className="flex items-center gap-2">✔ 1 Story Feature (24 Hours)</li>
                      <li className="flex items-center gap-2">✔ Standard Feed Inclusion</li>
                      <li className="flex items-center gap-2">✔ Estimated 50,000+ Local Reach</li>
                      <li className="text-white/30">✘ Custom Video Shooting</li>
                      <li className="text-white/30">✘ Full Campaigns Management</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => {
                      setPromoForm({...promoForm, plan: 'Basic Plan - ₹2,999'});
                      document.getElementById('booking-form-box')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-white/5 hover:bg-white/10 text-white font-poppins font-bold text-xs uppercase py-3 rounded-lg border border-white/10 mt-8 transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Choose Plan' : 'योजना चुनें'}
                  </button>
                </div>

                {/* Standard Plan (MOST POPULAR) */}
                <div className="bg-[#1C1C1C] border-2 border-gold rounded-3xl p-8 flex flex-col justify-between hover:shadow-2xl hover:shadow-gold/10 transition-all relative">
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black font-poppins font-black text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full border border-black shadow-lg">
                    {lang === 'en' ? 'MOST POPULAR' : 'लोकप्रिय विकल्प'}
                  </span>
                  
                  <div>
                    <span className="text-xs font-bold font-poppins text-gold uppercase tracking-widest block mb-1">Standard Plan</span>
                    <h3 className="font-serif font-black text-3xl text-white mb-4 animate-pulse-gold">₹5,999</h3>
                    <div className="w-12 h-[2px] bg-gold mb-6" />
                    <ul className="space-y-3.5 text-xs text-cream/85 font-poppins">
                      <li className="flex items-center gap-2 text-white">✔ 3 Instagram Dedicated Posts</li>
                      <li className="flex items-center gap-2 text-white">✔ Stories (Up to 3 Days Active)</li>
                      <li className="flex items-center gap-2 text-white font-bold">✔ Premium Video Reel Feature</li>
                      <li className="flex items-center gap-2 text-white">✔ Estimated 100,000+ Local Reach</li>
                      <li className="flex items-center gap-2 text-white">✔ Official Website Banner Placement</li>
                      <li className="text-white/30">✘ Event Coverage Live Desk</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      setPromoForm({...promoForm, plan: 'Standard Plan - ₹5,999'});
                      document.getElementById('booking-form-box')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-gold hover:bg-[#F4E4BC] text-black font-poppins font-black text-xs uppercase py-3.5 rounded-lg mt-8 transition-all hover:scale-[1.02] shadow-[0_4px_15px_rgba(212,175,55,0.3)] cursor-pointer"
                  >
                    {lang === 'en' ? 'Book Standard Plan' : 'बुक करें'}
                  </button>
                </div>

                {/* Premium Plan (BEST VALUE) */}
                <div className="bg-[#1C1C1C] border border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-gold/20 transition-all duration-300 hover:shadow-xl relative">
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-breaking text-white font-poppins font-black text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full border border-black shadow-lg">
                    {lang === 'en' ? 'BEST VALUE' : 'उत्कृष्ट परिणाम'}
                  </span>
                  
                  <div>
                    <span className="text-xs font-bold font-poppins text-white/50 uppercase tracking-widest block mb-1">Premium Plan</span>
                    <h3 className="font-serif font-black text-2xl text-white mb-4">₹9,999</h3>
                    <div className="w-12 h-[2px] bg-gold mb-6" />
                    <ul className="space-y-3.5 text-xs text-cream/70 font-poppins">
                      <li className="flex items-center gap-2">✔ 5 Instagram Posts & reels</li>
                      <li className="flex items-center gap-2">✔ Interactive Stories (7 Days)</li>
                      <li className="flex items-center gap-2 font-bold text-gold">✔ Full Cinematic Event Coverage</li>
                      <li className="flex items-center gap-2">✔ Estimated 200,000+ City Reach</li>
                      <li className="flex items-center gap-2">✔ Website Sidebar Advertisements</li>
                      <li className="flex items-center gap-2">✔ Dedicated PR Campaign</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      setPromoForm({...promoForm, plan: 'Premium Plan - ₹9,999'});
                      document.getElementById('booking-form-box')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-white/5 hover:bg-white/10 text-white font-poppins font-bold text-xs uppercase py-3 rounded-lg border border-white/10 mt-8 transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Choose Plan' : 'योजना चुनें'}
                  </button>
                </div>

              </div>

              {/* Booking Request Form */}
              <div 
                className="max-w-2xl mx-auto bg-[#1C1C1C] border border-white/5 rounded-3xl p-8 shadow-2xl relative"
                id="booking-form-box"
              >
                <div className="text-center mb-8">
                  <h3 className="font-serif font-bold text-xl md:text-2xl text-white">
                    {lang === 'en' ? 'Book Brand Campaign' : 'अभियान बुकिंग फॉर्म'}
                  </h3>
                  <p className="text-xs text-cream/60 mt-1 leading-relaxed">
                    {lang === 'en'
                      ? 'Submit your requirements and our local media desk will get back to you with custom briefs within 2 hours.'
                      : 'अपनी जानकारी दर्ज करें, हमारी टीम अगले 2 घंटे के भीतर आपसे विस्तृत संपर्क साधेगी।'}
                  </p>
                </div>

                <form onSubmit={handlePromoSubmit} className="space-y-5">
                  {promoSuccess && (
                    <div className="bg-success/20 text-green-300 border border-success/40 p-4 rounded-xl text-xs md:text-sm font-semibold flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 shrink-0 text-green-400" />
                      <span>{lang === 'en' ? 'Thank you! Campaign request submitted, we will WhatsApp you shortly!' : 'धन्यवाद! आपकी बुकिंग प्राप्त हो गई है, जल्द ही व्हाट्सएप पर संपर्क करेंगे!'}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">
                        Business / Shop Name
                      </label>
                      <input 
                        type="text" 
                        required
                        value={promoForm.businessName}
                        onChange={(e) => setPromoForm({...promoForm, businessName: e.target.value})}
                        placeholder="e.g. Sharma & Sons"
                        className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">
                        Contact Person Name
                      </label>
                      <input 
                        type="text" 
                        required
                        value={promoForm.contactName}
                        onChange={(e) => setPromoForm({...promoForm, contactName: e.target.value})}
                        placeholder="e.g. Anurag Sharma"
                        className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">
                        Email Address
                      </label>
                      <input 
                        type="email" 
                        required
                        value={promoForm.email}
                        onChange={(e) => setPromoForm({...promoForm, email: e.target.value})}
                        placeholder="e.g. name@company.com"
                        className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">
                        WhatsApp Number
                      </label>
                      <input 
                        type="tel" 
                        required
                        value={promoForm.phone}
                        onChange={(e) => setPromoForm({...promoForm, phone: e.target.value})}
                        placeholder="e.g. +91 8878882266"
                        className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">
                      Selected Plan Tier
                    </label>
                    <select
                      value={promoForm.plan}
                      onChange={(e) => setPromoForm({...promoForm, plan: e.target.value})}
                      className="w-full bg-richblack border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                    >
                      <option>Basic Plan - ₹2,999</option>
                      <option>Standard Plan - ₹5,999</option>
                      <option>Premium Plan - ₹9,999</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">
                      Business Description & Message
                    </label>
                    <textarea 
                      rows={3}
                      required
                      value={promoForm.message}
                      onChange={(e) => setPromoForm({...promoForm, message: e.target.value})}
                      placeholder="Briefly tell us what you wish to promote..."
                      className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-sans"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-gold hover:bg-[#F4E4BC] text-black font-poppins font-black text-xs uppercase tracking-widest px-8 py-3 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg shadow-gold/20"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Submit Promotion Request' : 'अभियान बुकिंग सबमिट करें'}</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>

          </div>
        )}

        {/* ==================================== */}
        {/* TAB 6: ABOUT US PAGE                 */}
        {/* ==================================== */}
        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 animate-fade-in text-center flex flex-col items-center" id="about-tab-page">
            
            {/* Header */}
            <div className="border-b border-white/5 pb-6 mb-10 w-full">
              <span className="text-xs font-bold text-gold uppercase tracking-widest block font-poppins">
                {lang === 'en' ? 'OUR STORY & PURPOSE' : 'हमारा संकल्प'}
              </span>
              <h1 className="font-serif font-black text-3xl md:text-5xl text-white mt-1">
                {lang === 'en' ? 'The Voice of Bhopal' : 'भोपाल की अपनी आवाज़'}
              </h1>
            </div>

            {/* Core Story Banner */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 mb-8 max-w-2xl shadow-xl bg-black">
              <PremiumImage 
                src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800" 
                alt="bhopal scenic lake" 
                fallbackType="scenic"
                className="w-full h-full object-cover brightness-[0.4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <div className="absolute inset-x-4 bottom-4 z-20 text-center font-poppins">
                <span className="text-gold font-semibold text-xs tracking-widest block uppercase">ESTD. 2020</span>
                <span className="text-white font-bold text-sm md:text-base">Connecting Citizens directly with local administration.</span>
              </div>
            </div>

            {/* Timings Chronological timeline */}
            <div className="max-w-xl w-full text-left mb-12">
              <h3 className="font-serif font-bold text-xl text-gold mb-6 text-center border-b border-gold/25 pb-2">
                {lang === 'en' ? 'Chronological Milestones' : 'विकास यात्रा'}
              </h3>
              
              <div className="relative border-l-2 border-gold/30 pl-6 ml-4 space-y-6">
                {[
                  { yr: '2020', title: 'The Ignition', desc: 'Started as a tiny community group on Instagram highlighting local Bhopal street advisories.' },
                  { yr: '2021', title: '50K Milestone', desc: 'Grew to 50K followers as Bhopal citizens began sharing direct public grievances.' },
                  { yr: '2022', title: 'Video News Era', desc: 'Launched investigative ground reporting, highlighting issues on VIP Road and Bada Talaab.' },
                  { yr: '2023', title: '100K Milestone', desc: 'Established as Bhopal’s premiere digital community media voice.' },
                  { yr: '2024', title: 'Digital Web Portal', desc: 'Launched the high-fidelity news platform and bilingual indexing for better search.' },
                  { yr: '2025-2026', title: '143K+ Active Family', desc: 'Continuing to advocate for road safety, school admissions, and supporting local business growth.' }
                ].map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle dot */}
                    <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-black border-2 border-gold" />
                    <span className="text-xs font-black text-gold font-mono">{step.yr}</span>
                    <h4 className="font-poppins font-bold text-sm text-white">{step.title}</h4>
                    <p className="text-xs text-cream/70 leading-relaxed mt-0.5">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission & Vision Cards side by side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl mb-12">
              <div className="bg-[#1C1C1C] border border-white/5 rounded-2xl p-6 text-left">
                <h4 className="font-serif font-bold text-base text-gold mb-2">Our Mission</h4>
                <p className="text-xs leading-relaxed text-cream/70 font-sans">
                  To provide factual, transparent, and prompt ground-level journalism, ensuring local civil issues in Bhopal are resolved by bridging them directly with municipal bodies.
                </p>
              </div>
              <div className="bg-[#1C1C1C] border border-white/5 rounded-2xl p-6 text-left">
                <h4 className="font-serif font-bold text-base text-gold mb-2">Our Vision</h4>
                <p className="text-xs leading-relaxed text-cream/70 font-sans">
                  To foster a safe, clean, and digitally connected Bhopal, enabling local brands to promote themselves ethically while citizens access instant alerts.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* ==================================== */}
        {/* TAB 7: CONTACT US PAGE               */}
        {/* ==================================== */}
        {activeTab === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 animate-fade-in" id="contact-tab-page">
            
            {/* Header */}
            <div className="border-b border-white/5 pb-6 mb-10">
              <span className="text-xs font-bold text-gold uppercase tracking-widest block font-poppins">
                {lang === 'en' ? 'GET IN TOUCH' : 'संपर्क साधना'}
              </span>
              <h1 className="font-serif font-black text-3xl md:text-4xl text-white mt-1">
                {lang === 'en' ? 'Let’s Connect' : 'हमसे संपर्क करें'}
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Left Column: Direct Info + Beautiful Vector Map of Bhopal Lakes */}
              <div className="space-y-8">
                <div className="bg-[#1C1C1C] border border-white/5 p-6 rounded-2xl space-y-4">
                  <h3 className="font-serif font-bold text-lg text-white">
                    {lang === 'en' ? 'Citizen of Bhopal Office' : 'सिटीजन ऑफ भोपाल कार्यालय'}
                  </h3>
                  
                  <div className="space-y-3.5 text-xs md:text-sm text-cream/70 font-poppins">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span>Bhopal, Madhya Pradesh, India</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gold shrink-0" />
                      <a href="mailto:citizenofbhopal@gmail.com" className="hover:text-gold">citizenofbhopal@gmail.com</a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gold shrink-0" />
                      <span>+91 88788 82266</span>
                    </div>
                  </div>
                </div>

                {/* Custom Vector Bhopal Lakes Map Representation (Highly Premium!) */}
                <div className="bg-[#1C1C1C] border border-gold/25 rounded-2xl p-5 relative overflow-hidden shadow-lg">
                  <div className="text-[10px] font-bold text-gold uppercase tracking-widest font-poppins mb-2">
                    Bhopal Lakes & Key Nodes Vector Map
                  </div>
                  
                  {/* Bhopal Custom SVG Drawing */}
                  <svg viewBox="0 0 400 200" className="w-full bg-richblack border border-white/5 rounded-lg h-44">
                    {/* Upper Lake Bada Talaab Blue Area */}
                    <path d="M50,80 Q90,40 180,60 T300,90 Q320,120 280,140 T150,120 Z" fill="#1e3a8a" opacity="0.6" />
                    <text x="160" y="95" fill="#60a5fa" fontSize="8" fontWeight="bold" fontFamily="sans-serif">BADA TALAAB (UPPER LAKE)</text>
                    
                    {/* VIP Road path curve */}
                    <path d="M40,78 Q95,45 160,55" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="3,3" />
                    <text x="90" y="45" fill="#D4AF37" fontSize="7" fontWeight="bold" fontFamily="sans-serif" transform="rotate(3, 90, 45)">VIP ROAD</text>
                    
                    {/* Lower Lake Chhota Talaab */}
                    <path d="M305,100 Q330,85 360,110 T330,135 Z" fill="#1e3a8a" opacity="0.8" />
                    <text x="315" y="115" fill="#60a5fa" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">CHHOTA TALAAB</text>

                    {/* Nodes Indicators */}
                    {/* Cohefiza */}
                    <circle cx="80" cy="40" r="3" fill="#E63946" />
                    <text x="85" y="38" fill="white" fontSize="6" fontFamily="sans-serif">Koh-e-Fiza (School Van Incident)</text>
                    
                    {/* AISER College */}
                    <circle cx="45" cy="110" r="3" fill="#E63946" />
                    <text x="50" y="113" fill="white" fontSize="6" fontFamily="sans-serif">AISER College (Ethanol Fire)</text>

                    {/* New Market */}
                    <circle cx="280" cy="150" r="3.5" fill="#D4AF37" />
                    <text x="288" y="153" fill="white" fontSize="6" fontFamily="sans-serif" fontWeight="bold">New Market (COB Center)</text>
                  </svg>
                  <p className="text-[9px] text-white/40 leading-normal mt-2 font-mono text-center">
                    Interactive local reporting zones of Bhopal city mapped.
                  </p>
                </div>
              </div>

              {/* Right Column: Contact Inquiry Form */}
              <div className="bg-[#1C1C1C] border border-white/5 rounded-3xl p-8 shadow-2xl relative">
                <div className="mb-6">
                  <h3 className="font-serif font-bold text-xl text-white">
                    {lang === 'en' ? 'Submit News Tip / Inquiry' : 'न्यूज टिप व संपर्क फॉर्म'}
                  </h3>
                  <p className="text-xs text-cream/60 leading-normal mt-1">
                    {lang === 'en' 
                      ? 'Have breaking news from your ward? Want to partner? Shoot us a message directly.'
                      : 'क्या आपके पास भोपाल की कोई विशेष खबर है? या हमारे साथ जुड़ना चाहते हैं? जानकारी साझा करें।'}
                  </p>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {contactSuccess && (
                    <div className="bg-success/20 text-green-300 border border-success/40 p-4 rounded-xl text-xs font-semibold flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 shrink-0 text-green-400" />
                      <span>{lang === 'en' ? 'Thank you! Message transmitted successfully.' : 'धन्यवाद! आपका संदेश सफलतापूर्वक भेज दिया गया है।'}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      placeholder="e.g. Suresh Patil"
                      className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">Email ID *</label>
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        placeholder="e.g. name@domain.com"
                        className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">Contact Number</label>
                      <input 
                        type="tel" 
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                        placeholder="e.g. +91 9999999999"
                        className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins font-semibold">Inquiry Category</label>
                    <select
                      value={contactForm.category}
                      onChange={(e) => setContactForm({...contactForm, category: e.target.value})}
                      className="w-full bg-richblack border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-gold font-poppins"
                    >
                      <option>General Inquiry</option>
                      <option>Send News Tip / Incident Alert</option>
                      <option>Book Paid Brand Promotion</option>
                      <option>Partnership & Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 font-poppins">Brief Message / Content *</label>
                    <textarea 
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      placeholder="Write your details here..."
                      className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold font-sans"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-gold hover:bg-[#F4E4BC] text-black font-poppins font-black text-xs uppercase tracking-widest px-8 py-3 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Transmit Message' : 'संदेश भेजें'}</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* 4. Luxury Footer Area (Including Floating buttons inside) */}
      <Footer lang={lang} onTabChange={(tab) => {
        setActiveTab(tab);
        setSelectedArticleSlug(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

    </div>
  );

  // Helper routine to change tabs quickly from links
  function handleLinkClick(tab: string) {
    setActiveTab(tab);
    setSelectedArticleSlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
