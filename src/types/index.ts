export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  badge?: string;
  dietary?: string[];
}

export type MenuCategory =
  | "coffee"
  | "burgers"
  | "pizza"
  | "desserts"
  | "drinks"
  | "chefs-specials";

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Reservation {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  specialRequests?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
  source?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "food" | "interior" | "chef" | "drinks";
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: Date;
  image: string;
  badge?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
