/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Calendar, User, Eye, BookOpen, Heart, 
  MessageCircle, Share2, Volume2, VolumeX, Send, ArrowRight, Bookmark,
  Play, Pause, Square, Headphones
} from 'lucide-react';
import { NewsArticle, Language } from '../types';
import { NEWS_DATABASE } from '../data';
import { PremiumImage } from './PremiumImage';

interface SingleArticleProps {
  article: NewsArticle;
  lang: Language;
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
}

interface Comment {
  id: string;
  name: string;
  text: string;
  date: string;
}

export default function SingleArticle({
  article,
  lang,
  onBack,
  onSelectArticle,
  isBookmarked,
  onToggleBookmark
}: SingleArticleProps) {
  const [speechState, setSpeechState] = useState<'stopped' | 'playing' | 'paused'>('stopped');
  const [speechLang, setSpeechLang] = useState<Language>(lang);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const isPlaying = speechState === 'playing';
  
  // Interactive comments state
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Synchronize site language to speech language when it changes
  useEffect(() => {
    setSpeechLang(lang);
    stopSpeech();
  }, [lang, article.slug]);

  // Handle voices loading asynchronously in browsers
  useEffect(() => {
    const handleVoicesChanged = () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
      }
    };
    if (window.speechSynthesis) {
      window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
      window.speechSynthesis.getVoices();
    }
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      }
    };
  }, []);

  // Load comments from localStorage
  useEffect(() => {
    const savedComments = localStorage.getItem(`comments-${article.slug}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      // Seed initial mock comments for high fidelity
      const initialComments: Comment[] = [
        {
          id: 'c1',
          name: lang === 'en' ? 'Suresh Patil' : 'सुरेश पाटिल',
          text: lang === 'en' 
            ? 'Very prompt response by the fire brigade team. Bhopal traffic police should seriously regulate heavy tankers in peak hours.' 
            : 'दमकल विभाग की टीम ने सचमुच बहुत सराहनीय काम किया। व्यस्त समय में भारी टैंकरों के प्रवेश पर रोक लगनी चाहिए।',
          date: 'July 8, 2026, 02:40 PM'
        },
        {
          id: 'c2',
          name: lang === 'en' ? 'Meera Dubey' : 'मीरा दुबे',
          text: lang === 'en'
            ? 'Thank god all children are safe in the school van accident. Kudos to those brave pedestrians who helped rescue them immediately!'
            : 'भगवान का शुक्र है कि स्कूल वैन हादसे में सभी बच्चे सुरक्षित हैं। उन जांबाज राहगीरों को सलाम जिन्होंने तुरंत मदद की!',
          date: 'July 7, 2026, 11:15 AM'
        }
      ];
      setComments(initialComments);
      localStorage.setItem(`comments-${article.slug}`, JSON.stringify(initialComments));
    }

    // Reset Speech synthesis when changing articles
    return () => {
      stopSpeech();
    };
  }, [article.slug, lang]);

  // Read Aloud / Web Speech API TTS functions
  const startSpeech = (customRate?: number, customLang?: Language) => {
    try {
      if (!window.speechSynthesis) {
        alert(lang === 'en' ? 'Your browser does not support text-to-speech.' : 'आपका ब्राउज़र टेक्स्ट-टू-स्पीच का समर्थन नहीं करता है।');
        return;
      }
      window.speechSynthesis.cancel(); // Stop any pending utterances

      const currentLang = customLang || speechLang;
      const currentRate = customRate !== undefined ? customRate : speechRate;

      // Clean, pleasant luxury introduction text followed by article reading
      const textToRead = currentLang === 'en' 
        ? `Listening to: ${article.title.en}. Written by ${article.author.en}. ${article.content.en}`
        : `सुनिए: ${article.title.hi}। लेखक, ${article.author.hi}। ${article.content.hi}`;

      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = currentLang === 'en' ? 'en-US' : 'hi-IN';

      // Select appropriate voice based on language
      const voices = window.speechSynthesis.getVoices();
      let selectedVoice = null;

      if (currentLang === 'hi') {
        selectedVoice = voices.find(v => v.lang === 'hi-IN');
        if (!selectedVoice) {
          selectedVoice = voices.find(v => v.lang.startsWith('hi') || (v.lang.includes('IN') && v.lang.toLowerCase().includes('hi')));
        }
      } else {
        selectedVoice = voices.find(v => v.lang === 'en-US') || voices.find(v => v.lang === 'en-GB');
        if (!selectedVoice) {
          selectedVoice = voices.find(v => v.lang.startsWith('en'));
        }
      }

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.rate = currentRate;
      utterance.pitch = 1.0;

      utterance.onend = () => {
        setSpeechState('stopped');
      };

      utterance.onerror = (e) => {
        // If it was cancelled intentionally by stopSpeech, ignore the error
        if (e.error !== 'interrupted') {
          setSpeechState('stopped');
        }
      };

      speechRef.current = utterance;
      setSpeechState('playing');
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Speech synthesis error:', e);
      setSpeechState('stopped');
    }
  };

  const pauseSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.pause();
      setSpeechState('paused');
    }
  };

  const resumeSpeech = () => {
    if (window.speechSynthesis) {
      if (speechState === 'paused') {
        window.speechSynthesis.resume();
        setSpeechState('playing');
      } else {
        startSpeech();
      }
    }
  };

  const stopSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeechState('stopped');
  };

  const toggleSpeech = () => {
    if (speechState === 'playing') {
      pauseSpeech();
    } else {
      resumeSpeech();
    }
  };

  const changeRate = (rate: number) => {
    setSpeechRate(rate);
    if (speechState === 'playing') {
      setTimeout(() => {
        startSpeech(rate, speechLang);
      }, 50);
    } else if (speechState === 'paused') {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setSpeechState('stopped');
    }
  };

  const changeLang = (newLang: Language) => {
    setSpeechLang(newLang);
    if (speechState === 'playing') {
      setTimeout(() => {
        startSpeech(speechRate, newLang);
      }, 50);
    } else if (speechState === 'paused') {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setSpeechState('stopped');
    }
  };

  // Tag-based Related News AI Recommendation Engine
  const getRelatedArticles = (): NewsArticle[] => {
    return NEWS_DATABASE.filter(item => 
      item.slug !== article.slug && 
      (item.category === article.category || item.tags.some(t => article.tags.includes(t)))
    ).slice(0, 3);
  };

  // Submit Comments
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      name: commentName.trim(),
      text: commentText.trim(),
      date: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'hi-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem(`comments-${article.slug}`, JSON.stringify(updated));

    setCommentName('');
    setCommentText('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  // Share to WhatsApp
  const shareWhatsApp = () => {
    const title = lang === 'en' ? article.title.en : article.title.hi;
    const url = `${window.location.origin}/news/${article.slug}`;
    const text = `📰 *Citizen of Bhopal* \n\n${title}\n\nRead more here: ${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const copyLink = () => {
    const url = `${window.location.origin}/news/${article.slug}`;
    navigator.clipboard.writeText(url);
    alert(lang === 'en' ? 'Article link copied!' : 'आलेख लिंक कॉपी हो गया!');
  };

  const related = getRelatedArticles();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8" id={`article-container-${article.slug}`}>
      {/* Navigation and Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-gold hover:text-white transition-colors cursor-pointer group font-poppins"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>{lang === 'en' ? 'Back to News Feed' : 'मुख्य समाचार पर लौटें'}</span>
        </button>

        <div className="text-xs text-white/40 font-mono">
          <span>Home &gt; News &gt; </span>
          <span className="text-gold capitalize">{article.category}</span>
          <span> &gt; {article.slug.slice(0, 15)}...</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
        {/* Main Article Block (70% width) */}
        <div className="lg:col-span-7 flex flex-col">
          
          {/* Headline Title */}
          <h1 
            id="article-title"
            className="font-devanagari font-bold text-2xl md:text-3xl lg:text-4xl text-white leading-snug mb-4"
          >
            {lang === 'en' ? article.title.en : article.title.hi}
          </h1>

          {/* Article Info Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-white/50 border-y border-white/5 py-3 mb-6 bg-charcoal/20 px-3 rounded-lg font-mono">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-gold" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-4 h-4 text-gold" />
              <span>By {lang === 'en' ? article.author.en : article.author.hi}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4 text-gold" />
              <span>{article.views.toLocaleString()} views</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-gold" />
              <span>{lang === 'en' ? article.readTime.en : article.readTime.hi}</span>
            </div>

            {/* Read Aloud Hindi TTS Trigger */}
            <button
              onClick={toggleSpeech}
              className={`ml-auto px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                speechState === 'playing'
                  ? 'bg-gold/20 border border-gold text-gold animate-pulse'
                  : 'bg-gold/10 border border-gold/30 text-gold hover:bg-gold/20'
              }`}
            >
              {speechState === 'playing' ? (
                <>
                  <Pause className="w-3 h-3 fill-current" />
                  <span>{lang === 'en' ? 'Pause Audio' : 'वाचन रोकें'}</span>
                </>
              ) : speechState === 'paused' ? (
                <>
                  <Play className="w-3 h-3 fill-current translate-x-[0.5px]" />
                  <span>{lang === 'en' ? 'Resume Audio' : 'वाचन जारी रखें'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Listen to Article' : 'लेख सुनें (ऑडियो)'}</span>
                </>
              )}
            </button>
          </div>

          {/* LATEST LUXURY AUDIO NARRATOR PLAYER PANEL */}
          <div 
            id="luxury-audio-narrator-panel" 
            className="mb-6 p-4 md:p-5 rounded-xl bg-gradient-to-br from-[#1C1C1C] to-[#0A0A0A] border border-gold/20 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            {/* Ambient Background Gold Glow Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
            
            {/* Left Portion: Wave Visualizer and Audio Info */}
            <div className="flex items-center gap-4 z-10">
              {/* Luxury Icon / Sound Wave container */}
              <div className="w-12 h-12 rounded-lg bg-black/40 border border-gold/10 flex items-center justify-center text-gold relative shadow-inner shrink-0">
                {speechState === 'playing' ? (
                  <div className="flex items-end gap-[3px] h-5 w-6 pb-0.5 justify-center">
                    <div className="w-[3px] h-full bg-gold rounded-full animate-wave-bar-1" />
                    <div className="w-[3px] h-full bg-gold rounded-full animate-wave-bar-2" />
                    <div className="w-[3px] h-full bg-gold rounded-full animate-wave-bar-3" />
                    <div className="w-[3px] h-full bg-gold rounded-full animate-wave-bar-4" />
                    <div className="w-[3px] h-full bg-gold rounded-full animate-wave-bar-5" />
                  </div>
                ) : (
                  <Headphones className="w-5 h-5" />
                )}
              </div>

              {/* Narrator text labels */}
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-widest text-gold/80 font-poppins">
                  {lang === 'en' ? 'Audio Narration' : 'ऑडियो समाचार वाचन'}
                </span>
                <span className="text-[11px] text-white/50 font-mono mt-0.5">
                  {speechState === 'playing' ? (
                    <span className="text-emerald-400 font-semibold animate-pulse">
                      {lang === 'en' ? `Speaking • ${speechRate}x Speed` : `वाचन जारी है • ${speechRate}x गति`}
                    </span>
                  ) : speechState === 'paused' ? (
                    <span className="text-gold font-semibold animate-pulse">
                      {lang === 'en' ? 'Paused' : 'विराम दिया गया'}
                    </span>
                  ) : (
                    <span>
                      {lang === 'en' ? 'Listen in English or Hindi' : 'अंग्रेजी या हिंदी में सुनें'}
                    </span>
                  )}
                </span>
              </div>
            </div>

            {/* Middle Portion: Core Player Controls (Play, Pause, Stop) */}
            <div className="flex items-center gap-3 justify-center z-10 bg-black/25 px-4 py-2 rounded-xl border border-white/5">
              {/* Play / Pause Toggle Button */}
              <button
                onClick={toggleSpeech}
                title={speechState === 'playing' ? 'Pause' : 'Play'}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-105 active:scale-95 border ${
                  speechState === 'playing' 
                    ? 'bg-gold text-black border-gold' 
                    : 'bg-transparent text-gold border-gold/30 hover:border-gold hover:bg-gold/10'
                }`}
              >
                {speechState === 'playing' ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                )}
              </button>

              {/* Stop Button */}
              <button
                onClick={stopSpeech}
                disabled={speechState === 'stopped'}
                title="Stop"
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border ${
                  speechState === 'stopped'
                    ? 'bg-transparent text-white/20 border-white/5 cursor-not-allowed'
                    : 'bg-transparent text-rose-500 border-rose-500/20 hover:border-rose-500 hover:bg-rose-500/10 active:scale-95 cursor-pointer'
                }`}
              >
                <Square className="w-4 h-4 fill-current" />
              </button>
            </div>

            {/* Right Portion: Speed Controls & Language Selectors */}
            <div className="flex flex-wrap items-center gap-4 justify-between md:justify-end z-10">
              {/* Language Selector Tabs */}
              <div className="flex items-center bg-black/40 p-1 rounded-lg border border-white/10">
                <button
                  onClick={() => changeLang('en')}
                  className={`px-3 py-1 text-[11px] font-bold rounded transition-all cursor-pointer font-poppins ${
                    speechLang === 'en'
                      ? 'bg-gold text-black shadow-md'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => changeLang('hi')}
                  className={`px-3 py-1 text-[11px] font-bold rounded transition-all cursor-pointer font-poppins ${
                    speechLang === 'hi'
                      ? 'bg-gold text-black shadow-md'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  हिंदी
                </button>
              </div>

              {/* Custom Speed Preset Pills */}
              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10">
                {[0.8, 1.0, 1.2, 1.5].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => changeRate(rate)}
                    className={`px-2 py-0.5 text-[10px] font-mono rounded transition-all cursor-pointer ${
                      speechRate === rate
                        ? 'bg-gold/20 text-gold border border-gold/30 font-semibold'
                        : 'text-white/40 hover:text-white/80 border border-transparent'
                    }`}
                  >
                    {rate === 1.0 ? '1.0x' : `${rate}x`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 mb-6 group">
            <PremiumImage 
              src={article.imageUrl} 
              alt={lang === 'en' ? article.title.en : article.title.hi}
              fallbackType="news"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay Category Tag */}
            <span className="absolute top-4 left-4 bg-breaking text-white text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
              {lang === 'en' ? article.category : (article.category === 'breaking' ? 'ताज़ा खबर' : 'विशेष खबर')}
            </span>

            {/* Top right floating bookmark */}
            <button
              onClick={() => onToggleBookmark(article.slug)}
              className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md border ${
                isBookmarked 
                  ? 'bg-gold/30 border-gold text-gold' 
                  : 'bg-black/40 border-white/10 text-white/70 hover:text-white'
              }`}
            >
              <Heart className="w-5 h-5" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Social Shares Row */}
          <div className="flex items-center gap-3 mb-6 bg-charcoal/30 p-3.5 rounded-xl border border-white/5">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/50 mr-2 font-poppins">
              {lang === 'en' ? 'Share Story:' : 'खबर साझा करें:'}
            </span>
            <button
              onClick={shareWhatsApp}
              className="px-3.5 py-1.5 bg-green-600/15 text-green-400 hover:bg-green-600/25 border border-green-600/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={copyLink}
              className="px-3.5 py-1.5 bg-gold/10 text-gold hover:bg-gold/20 border border-gold/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{lang === 'en' ? 'Copy Link' : 'लिंक कॉपी करें'}</span>
            </button>
          </div>

          {/* Article Body Content */}
          <article className="prose prose-invert max-w-none text-cream/90 leading-relaxed text-sm md:text-base font-sans font-normal mb-8">
            <div className="whitespace-pre-line space-y-4">
              {lang === 'en' ? article.content.en : article.content.hi}
            </div>
          </article>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 py-4 border-y border-white/5 mb-8">
            {article.tags.map(tag => (
              <span 
                key={tag}
                className="text-xs bg-charcoal text-gold/80 px-3 py-1 rounded-full border border-gold/10 hover:border-gold/30 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Related News AI Section */}
          {related.length > 0 && (
            <div className="mb-10" id="related-news-ai-section">
              <h3 className="font-poppins font-semibold text-lg text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gold rounded" />
                <span>{lang === 'en' ? 'Related News (AI Matching)' : 'संबंधित ख़बरें (AI सुझाव)'}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map(item => (
                  <div
                    key={item.id}
                    onClick={() => onSelectArticle(item.slug)}
                    className="group bg-[#1C1C1C] border border-white/5 hover:border-gold/30 rounded-xl overflow-hidden cursor-pointer transition-all duration-300"
                  >
                    <div className="aspect-video w-full overflow-hidden">
                      <PremiumImage 
                        src={item.imageUrl} 
                        alt={lang === 'en' ? item.title.en : item.title.hi}
                        fallbackType="news"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3.5">
                      <h4 className="font-devanagari font-bold text-xs md:text-sm text-white line-clamp-2 leading-snug group-hover:text-gold transition-colors">
                        {lang === 'en' ? item.title.en : item.title.hi}
                      </h4>
                      <span className="text-[10px] text-white/40 block mt-2 font-mono">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments Subsection */}
          <div className="bg-[#1C1C1C] rounded-xl p-6 border border-white/5" id="article-comments-block">
            <h3 className="font-poppins font-semibold text-lg text-white mb-6 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-gold" />
              <span>{lang === 'en' ? `Discussion Room (${comments.length})` : `चर्चा मंच (${comments.length})`}</span>
            </h3>

            {/* Comment Submission Form */}
            <form onSubmit={handleCommentSubmit} className="space-y-4 mb-8">
              {submitSuccess && (
                <div className="bg-success/20 text-green-300 border border-success/40 px-4 py-2.5 rounded-lg text-xs font-semibold">
                  {lang === 'en' ? 'Comment published successfully!' : 'टिप्पणी सफलतापूर्वक प्रकाशित हुई!'}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1 font-poppins">
                    {lang === 'en' ? 'Full Name' : 'आपका नाम'}
                  </label>
                  <input 
                    type="text" 
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    required
                    placeholder={lang === 'en' ? 'Enter name' : 'अपना नाम दर्ज करें'}
                    className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-gold font-poppins"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1 font-poppins">
                  {lang === 'en' ? 'Your Comment' : 'आपकी टिप्पणी'}
                </label>
                <textarea 
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  required
                  placeholder={lang === 'en' ? 'Share your thoughts on this story...' : 'इस खबर पर अपनी राय व्यक्त करें...'}
                  className="w-full bg-richblack border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-gold font-sans"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-gold hover:bg-gold/80 text-black px-5 py-2 rounded-lg text-xs font-bold font-poppins flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Post Comment' : 'टिप्पणी भेजें'}</span>
                </button>
              </div>
            </form>

            {/* Comments Feed list */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <div 
                  key={comment.id}
                  className="bg-richblack/40 border border-white/5 p-4 rounded-lg flex gap-3.5"
                >
                  {/* Generated Initials Avatar */}
                  <div className="w-9 h-9 rounded-full bg-gold/10 text-gold border border-gold/30 flex items-center justify-center font-bold font-poppins text-xs shrink-0 select-none">
                    {comment.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-sm font-bold text-white font-poppins">{comment.name}</span>
                      <span className="text-[10px] text-white/30 font-mono">{comment.date}</span>
                    </div>
                    <p className="text-xs md:text-sm text-cream/80 leading-relaxed font-sans">
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar Column (30% width) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Ad Space Banner for "Online Mitra India" */}
          <div 
            id="ad-banner-online-mitra"
            onClick={() => onSelectArticle('online-mitra-india-itr-deadline-guide')}
            className="group relative rounded-xl overflow-hidden border border-gold/20 bg-gradient-to-br from-charcoal to-richblack p-5 cursor-pointer hover:shadow-[0_8px_25px_rgba(212,175,55,0.1)] transition-all"
          >
            <div className="absolute top-2 right-2 text-[8px] bg-gold/10 text-gold uppercase px-1.5 py-0.5 rounded border border-gold/20">
              ADVERTISEMENT
            </div>
            
            <p className="text-[10px] font-bold text-breaking font-poppins uppercase tracking-widest mb-1 animate-pulse">
              ITR Deadline Alert!
            </p>
            <h4 className="font-devanagari font-bold text-sm text-white mb-2 leading-snug group-hover:text-gold transition-colors">
              ऑनलाइन मित्र इंडिया — समय पर आईटीआर भरें, पेनल्टी से बचें!
            </h4>
            
            <div className="text-xs text-cream/70 leading-relaxed mb-4 font-sans">
              📍 मीनाल रेसीडेंसी, भोपाल<br />
              📞 8878882266 / 8878883366<br />
              📧 onlinemitraindia18@gmail.com
            </div>

            <div className="bg-gold text-black text-center font-bold text-[10px] font-poppins py-1.5 rounded uppercase group-hover:scale-[1.02] transition-transform">
              Get Expert ITR Filing Help →
            </div>
          </div>

          {/* Trending Now */}
          <div className="bg-charcoal/50 border border-white/5 rounded-xl p-5" id="trending-articles-widget">
            <h3 className="font-poppins font-semibold text-sm text-white mb-4 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-gold rounded" />
              <span>{lang === 'en' ? 'Trending in Bhopal' : 'भोपाल ट्रेंडिंग समाचार'}</span>
            </h3>

            <div className="space-y-4">
              {NEWS_DATABASE.slice(0, 4).map((item, index) => (
                <div 
                  key={item.id}
                  onClick={() => onSelectArticle(item.slug)}
                  className="flex gap-3 group cursor-pointer"
                >
                  <span className="font-poppins font-black text-2xl text-white/10 group-hover:text-gold/40 transition-colors shrink-0 w-6">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="font-devanagari font-bold text-xs md:text-[13px] text-white/90 line-clamp-2 leading-snug group-hover:text-gold transition-colors">
                      {lang === 'en' ? item.title.en : item.title.hi}
                    </h4>
                    <span className="text-[10px] text-white/30 block mt-1 font-mono">{item.views.toLocaleString()} reads</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mini Newsletter Subscribe Form */}
          <div className="bg-gradient-to-br from-[#1C1C1C] to-[#0A0A0A] border border-white/5 rounded-xl p-5" id="sidebar-mini-newsletter">
            <h3 className="font-poppins font-semibold text-sm text-white mb-2">
              {lang === 'en' ? 'Bhopal Ki Khabar' : 'भोपाल की हर ख़बर'}
            </h3>
            <p className="text-xs text-cream/70 leading-relaxed mb-4">
              {lang === 'en' ? 'Get daily curated local updates directly in your inbox.' : 'हर बड़ी और ताज़ा खबर सीधे अपने व्हाट्सएप या ईमेल पर प्राप्त करें।'}
            </p>
            <div className="space-y-2">
              <input 
                type="email" 
                placeholder={lang === 'en' ? 'Your email address' : 'अपना ईमेल दर्ज करें'}
                className="w-full bg-richblack border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-gold font-poppins"
              />
              <button 
                onClick={() => alert(lang === 'en' ? 'Thank you for subscribing!' : 'जुड़ने के लिए धन्यवाद!')}
                className="w-full bg-gold hover:bg-gold/85 text-black text-[11px] font-bold py-2 rounded transition-colors uppercase font-poppins"
              >
                {lang === 'en' ? 'Subscribe Now' : 'सदस्यता लें'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
