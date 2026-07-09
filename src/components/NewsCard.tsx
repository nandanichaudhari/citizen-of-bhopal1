/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Share2, Heart, MessageCircle } from 'lucide-react';
import { NewsArticle, Language } from '../types';
import { PremiumImage } from './PremiumImage';

interface NewsCardProps {
  article: NewsArticle;
  lang: Language;
  onSelect: (slug: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (slug: string, e: any) => void;
}

export default function NewsCard({ 
  article, 
  lang, 
  onSelect, 
  isBookmarked, 
  onToggleBookmark 
}: NewsCardProps) {
  
  // Custom share message tailored for WhatsApp
  const shareToWhatsApp = (e: any) => {
    e.stopPropagation();
    const title = lang === 'en' ? article.title.en : article.title.hi;
    const url = `${window.location.origin}/news/${article.slug}`;
    const text = `📰 *Citizen of Bhopal* \n\n${title}\n\nRead more here: ${url}`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Copy link utility
  const copyLink = (e: any) => {
    e.stopPropagation();
    const url = `${window.location.origin}/news/${article.slug}`;
    navigator.clipboard.writeText(url);
    alert(lang === 'en' ? 'Article link copied to clipboard!' : 'आलेख लिंक क्लिपबोर्ड पर कॉपी हो गया!');
  };

  const getCategoryColor = () => {
    switch (article.category) {
      case 'breaking':
        return 'bg-breaking text-white border-breaking';
      case 'government':
        return 'bg-amber-600 text-white border-amber-600';
      case 'crime':
        return 'bg-red-900 text-white border-red-900';
      case 'infrastructure':
        return 'bg-blue-600 text-white border-blue-600';
      case 'education':
        return 'bg-teal-600 text-white border-teal-600';
      default:
        return 'bg-gold text-black border-gold';
    }
  };

  const getCategoryLabel = () => {
    const labels: Record<string, { en: string; hi: string }> = {
      breaking: { en: 'Breaking', hi: 'ताज़ा खबर' },
      government: { en: 'Government', hi: 'शासकीय' },
      crime: { en: 'Incident', hi: 'हादसा' },
      infrastructure: { en: 'Infrastructure', hi: 'विकास/इंफ्रा' },
      education: { en: 'Education', hi: 'शिक्षा' },
      promotions: { en: 'Promotion', hi: 'विशेष प्रचार' }
    };
    return lang === 'en' ? labels[article.category].en : labels[article.category].hi;
  };

  return (
    <div 
      id={`news-card-${article.id}`}
      onClick={() => onSelect(article.slug)}
      className="group relative flex flex-col h-full bg-[#1C1C1C] rounded-2xl overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-300 hover:-translate-y-2 cursor-pointer shadow-lg hover:shadow-[0_12px_30px_rgba(212,175,55,0.15)]"
    >
      {/* Article Image Header with overlays */}
      <div className="relative aspect-video w-full overflow-hidden">
        <PremiumImage 
          src={article.imageUrl} 
          alt={lang === 'en' ? article.title.en : article.title.hi}
          fallbackType="news"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Subtle Dark Bottom Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/90 via-transparent to-transparent opacity-80" />

        {/* Category Badge - Top-Left */}
        <span 
          id={`card-category-${article.id}`}
          className={`absolute top-3 left-3 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${getCategoryColor()} shadow-md`}
        >
          {getCategoryLabel()}
        </span>

        {/* Bookmark Toggle Icon - Top-Right */}
        <button
          onClick={(e) => onToggleBookmark(article.slug, e)}
          id={`bookmark-btn-${article.id}`}
          className={`absolute top-3 right-3 p-1.5 rounded-full backdrop-blur-md border transition-all ${
            isBookmarked 
              ? 'bg-gold/20 border-gold text-gold' 
              : 'bg-black/40 border-white/10 text-white/70 hover:text-white hover:bg-black/60'
          }`}
          title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Article'}
        >
          <Heart className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Card Information Body */}
      <div className="flex-1 flex flex-col p-5">
        {/* Author & Date metadata */}
        <div className="flex items-center justify-between text-[11px] text-white/40 mb-2 font-mono">
          <span>By {lang === 'en' ? article.author.en : article.author.hi}</span>
          <span>{article.date}</span>
        </div>

        {/* Multilingual Headline */}
        <h3 
          id={`card-title-${article.id}`}
          className="font-devanagari text-[17px] font-bold text-white group-hover:text-gold transition-colors leading-snug line-clamp-2 mb-2"
        >
          {lang === 'en' ? article.title.en : article.title.hi}
        </h3>

        {/* Truncated Summary */}
        <p 
          id={`card-excerpt-${article.id}`}
          className="text-xs text-cream/70 line-clamp-2 mb-4 leading-relaxed font-sans"
        >
          {lang === 'en' ? article.excerpt.en : article.excerpt.hi}
        </p>

        {/* Footer actions bar */}
        <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between">
          {/* Read Link */}
          <span className="text-xs font-bold text-gold group-hover:underline flex items-center gap-1 font-poppins">
            {lang === 'en' ? 'Read Full Story' : 'पूरी खबर पढ़ें'} →
          </span>

          {/* Share triggers */}
          <div className="flex items-center gap-1">
            <button
              onClick={shareToWhatsApp}
              className="p-1.5 text-white/60 hover:text-green-400 hover:bg-white/5 rounded-full transition-all"
              title="Share to WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <button
              onClick={copyLink}
              className="p-1.5 text-white/60 hover:text-gold hover:bg-white/5 rounded-full transition-all"
              title="Copy link"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
