
import { ServiceCard, PortfolioItem, Testimonial } from './types';

export const SERVICES: ServiceCard[] = [
  {
    id: 'photo',
    title: 'Photography',
    description: 'High-end portraits, lifestyle, and brand imagery that speaks volumes.',
    icon: 'camera',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'video',
    title: 'Cinematography',
    description: 'Bespoke cinematic storytelling for weddings, commercials, and events.',
    icon: 'video',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop'
  },
  {
    id: 'drone',
    title: 'Drone Services',
    description: 'Breathtaking aerial perspectives that add scale and grandeur to your project.',
    icon: 'plane',
    image: 'https://images.unsplash.com/photo-1473960104504-4fa97495914a?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'editing',
    title: 'Post-Production',
    description: 'Expert color grading and editing to bring out the soul of every frame.',
    icon: 'edit',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2070&auto=format&fit=crop'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: '1',
    type: 'photo',
    category: 'Wedding',
    title: 'Eternal Vows in Tuscany',
    thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: '2',
    type: 'video',
    category: 'Music Video',
    title: 'Urban Echoes - Neon Soul',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '3',
    type: 'photo',
    category: 'Fashion',
    title: 'Vogue Editorial - Autumn Gold',
    thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop'
  },
  {
    id: '4',
    type: 'photo',
    category: 'Portrait',
    title: 'The Silent Muse',
    thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop'
  },
  {
    id: '5',
    type: 'video',
    category: 'Event Highlight',
    title: 'Gala Night 2024',
    thumbnail: 'https://images.unsplash.com/photo-1514525253344-991422a78a7b?q=80&w=2074&auto=format&fit=crop'
  },
  {
    id: '6',
    type: 'photo',
    category: 'Lifestyle',
    title: 'Nomad Soul',
    thumbnail: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=2070&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Julianne & Marc',
    role: 'Newlyweds',
    text: 'JuicyCliqs didn’t just record our wedding; they captured the soul of it. Every time we watch our film, it’s like reliving the magic all over again.',
    rating: 5,
    image: 'https://picsum.photos/seed/wed1/100/100'
  },
  {
    id: '2',
    name: 'David Sterling',
    role: 'Creative Director at Aura',
    text: 'Their eye for lighting and composition is unmatched. They brought a cinematic quality to our brand campaign that we had never seen before.',
    rating: 5,
    image: 'https://picsum.photos/seed/dir1/100/100'
  },
  {
    id: '3',
    name: 'Elara Moon',
    role: 'Fashion Model',
    text: 'I’ve worked with many photographers, but Sarah has a way of making you feel completely natural while capturing absolute perfection.',
    rating: 5,
    image: 'https://picsum.photos/seed/mod1/100/100'
  }
];
