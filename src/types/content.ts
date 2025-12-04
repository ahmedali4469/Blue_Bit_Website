export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  category?: string;
}
export interface Project {
  id: string;
  slug?: string;
  title: string;
  category?: string;
  thumbnail: string;
  heroImage?: string;
  client?: string;
  location?: string;
  duration?: string;
  technologies?: string[];
  overview?: string;
  features?: string[];
  outcomes?: string[];
  isFeatured?: boolean;
  relatedIds?: string[];
}
export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  company?: string;
  avatar?: string;
  rating?: number;
  quote: string;
}
export interface TeamMember {
  id: string;
  name: string;
  role?: string;
  avatar?: string;
  socials?: { type: string; url: string }[];
}
export interface BlogPost {
  id: string;
  title: string;
  excerpt?: string;
  image?: string;
  date?: string;
  readTime?: string;
}
