
import React from 'react';
import { NavItem, BlogPost, BikeCategory } from './types';

export interface GalleryItem {
  id: number;
  title: string;
  feature: string;
  image: string;
  specs: { label: string; value: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export const BIKE_CATEGORIES: BikeCategory[] = [
  {
    title: 'Road Elite',
    description: 'Precision-tuned carbon fiber beasts designed to slice through air and dominate the pavement with surgical accuracy.',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Trail Master',
    description: 'Relentless traction and adaptive suspension for the most technical descents and aggressive mountain terrain.',
    image: 'https://images.unsplash.com/photo-1663999762140-2d06aadccef5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fEdyYXZlbCUyMEtpbmclMjBiaWN5Y2xlc3xlbnwwfHwwfHx8MA%3D%3D'
  },
  {
    title: 'Downhill Pro',
    description: 'Engineered for extreme verticality. Dual-crown suspension and oversized rotors for ultimate control.',
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Aero Sprint',
    description: 'The pursuit of pure speed. Integrated cockpit and hidden brake systems for zero-drag performance.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Urban Flow',
    description: 'Seamless integration of style and performance for the high-velocity explorer navigating the modern city grid.',
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Gravel King',
    description: 'The ultimate all-surface weapon. Wide clearance and vibrational damping for the long road ahead.',
    image: 'https://images.unsplash.com/photo-1624079737617-9c0f65ac83e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODJ8fEdyYXZlbCUyMEtpbmclMjBiaWN5Y2xlc3xlbnwwfHwwfHx8MA%3D%3D'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: 'V-PRO CARBON 2.0',
    feature: 'Internal Aero Routing',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop',
    specs: [{ label: 'Weight', value: '6.4kg' }, { label: 'Frame', value: 'T1100 G-Carbon' }]
  },
  {
    id: 2,
    title: 'NEON TRAIL X',
    feature: 'Magnetic Suspension',
    image: 'https://plus.unsplash.com/premium_photo-1713184149464-e47f067ee055?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMyfHx8ZW58MHx8fHx8',
    specs: [{ label: 'Travel', value: '160mm' }, { label: 'Brakes', value: 'Hydro-Sync 4' }]
  },
  {
    id: 3,
    title: 'STEALTH TRACK',
    feature: 'Fixie Bio-Sync',
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1200&auto=format&fit=crop',
    specs: [{ label: 'Gear Ratio', value: '49x15' }, { label: 'Hub', value: 'Ceramic-SL' }]
  },
  {
    id: 4,
    title: 'CITY PULSE S',
    feature: 'Smart Hub Drive',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?q=80&w=1200&auto=format&fit=crop',
    specs: [{ label: 'Battery', value: '900Wh' }, { label: 'Range', value: '120km' }]
  },
  {
    id: 5,
    title: 'KINETIC-E PRO',
    feature: 'Liquid Cooling',
    image: 'https://images.unsplash.com/photo-1508772382388-0b8fc7f7edb5?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzczfHxQcmVtaXVtJTIwUmFjaW5nJTIwY3ljbGV8ZW58MHx8MHx8fDA%3D',
    specs: [{ label: 'Motor', value: '95Nm' }, { label: 'Tech', value: 'AI Shifting' }]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Aero Dynamics: The Invisible Speed',
    excerpt: 'Exploring how micro-textures on carbon frames can save you watts in the final sprint.',
    image: 'https://plus.unsplash.com/premium_photo-1678727283198-74db6f970acf?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8QWVybyUyMER5bmFtaWNzJTNBJTIwVGhlJTIwSW52aXNpYmxlJTIwU3BlZWQlMjBiaWtjeWNsZXxlbnwwfHwwfHx8MA%3D%3D',
    date: 'Oct 24, 2023'
  },
  {
    id: 2,
    title: 'The Art of the Century Ride',
    excerpt: 'Nutrition and pacing strategies from world-class endurance specialists for your next big ride.',
    image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?q=80&w=1000&auto=format&fit=crop',
    date: 'Nov 12, 2023'
  },
  {
    id: 3,
    title: 'Alpine Descents: Pure Focus',
    excerpt: 'Mastering the psychological game of technical descending in high-altitude environments.',
    image: 'https://images.pexels.com/photos/29132380/pexels-photo-29132380.jpeg',
    date: 'Dec 05, 2023'
  }
];
