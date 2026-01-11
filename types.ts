
export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface PortfolioItem {
  id: string;
  type: 'photo' | 'video';
  category: string;
  title: string;
  thumbnail: string;
  mediaUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

export interface BookingForm {
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  date: string;
  location: string;
  description: string;
}
