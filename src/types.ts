/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'hi';
export type FontSize = 'sm' | 'md' | 'lg';

export type CategoryType = 'breaking' | 'government' | 'crime' | 'infrastructure' | 'education' | 'promotions';

export interface NewsArticle {
  id: string;
  slug: string;
  title: { en: string; hi: string };
  category: CategoryType;
  date: string;
  readTime: { en: string; hi: string };
  imageUrl: string;
  excerpt: { en: string; hi: string };
  content: { en: string; hi: string };
  tags: string[];
  views: number;
  author: { en: string; hi: string };
}

export type VideoCategory = 'breaking' | 'interview' | 'government' | 'promotions' | 'viral';

export interface VideoReport {
  id: string;
  title: { en: string; hi: string };
  duration: string;
  views: string;
  date: string;
  videoUrl?: string; // HTML5 / canvas presentation
  thumbnailUrl: string;
  category: VideoCategory;
  description: { en: string; hi: string };
}

export interface Testimonial {
  id: string;
  text: { en: string; hi: string };
  clientName: { en: string; hi: string };
  businessName: string;
  rating: number;
}

export interface ServiceOffer {
  id: string;
  title: { en: string; hi: string };
  description: { en: string; hi: string };
  icon: string;
}
