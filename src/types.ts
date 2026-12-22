export type TabType = 'home' | 'tea' | 'festivals' | 'map' | 'tours' | 'gallery' | 'guide';

export interface Festival {
  id: string;
  name: string;
  subtitle: string;
  ethnicity: string;
  location: string;
  timeOfYear: string;
  description: string;
  highlights: string[];
  image: string;
  imageCaption?: string;
  secondaryImage?: string;
  secondaryImageCaption?: string;
  audioStory?: string;
  traditions: {
    title: string;
    detail: string;
  }[];
  ceremonies?: {
    title: string;
    description: string;
  }[];
  folkGames?: {
    title: string;
    description: string;
  }[];
  articleUrl?: string;
  videoUrl?: string;
  videoIframe?: string;
  newsSource?: {
    title: string;
    publisher: string;
    url: string;
  };
  driveFolderUrl?: string;
  secondaryDriveFolderUrl?: string;
}

export interface TeaProduct {
  id: string;
  name: string;
  grade: string;
  price: number; // in VND
  priceDisplay?: string;
  unit: string;
  image: string;
  description: string;
  tasteProfile: string[];
  brewingGuide: {
    temp: string;
    time: string;
    ratio: string;
  };
  featured?: boolean;
}

export type SpotCategory = 
  | 'culture' 
  | 'festival' 
  | 'tea_area' 
  | 'sightseeing' 
  | 'experience' 
  | 'cuisine' 
  | 'tea_shop' 
  | 'admin';

export type FilterCategory = 'all' | SpotCategory;

export interface MapSpot {
  id: string;
  name: string;
  category: SpotCategory;
  categoryLabel: string;
  lat: number | null;
  lng: number | null;
  isVerifiedCoordinates: boolean;
  googlePlaceId?: string;
  address: string;
  village?: string;
  description: string;
  image: string;
  rating?: number;
  highlights?: string[];
  audioGuide?: string;
  openingHours?: string;
  contact?: string;
  website?: string;
  tourInfo?: string;
  hasTour?: boolean;
}

export interface TravelItinerary {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  suitableFor: string;
  transportation: string;
  description: string;
  stops: {
    spotId: string;
    spotName: string;
    activity: string;
    estimatedTime: string;
    tip?: string;
  }[];
}

export interface ExperienceTour {
  id: string;
  title: string;
  duration: string;
  price: number; // VND / person
  description: string;
  highlights: string[];
  itinerary: {
    time: string;
    activity: string;
  }[];
  included: string[];
  image: string;
  maxGroupSize: number;
}

export interface TourBooking {
  id: string;
  tourId: string;
  tourTitle: string;
  customerName: string;
  phone: string;
  email: string;
  date: string;
  guests: number;
  addons: string[];
  totalPrice: number;
  specialRequests?: string;
  createdAt: string;
  bookingCode: string;
}

export interface UserPhoto {
  id: string;
  author: string;
  title: string;
  location: string;
  category: 'tea_hill' | 'khoi_kem' | 'tra_festival' | 'dinh_to' | 'general';
  categoryLabel: string;
  imageUrl: string;
  description: string;
  likes: number;
  date: string;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number; // 1 to 5
  category: string;
  date: string;
  comment: string;
  verifiedTourist?: boolean;
  likes: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  sources?: { title: string; url: string }[];
}

export interface InvestmentProject {
  id: string;
  title: string;
  category: 'processing' | 'ecotourism' | 'organic_farm' | 'logistics';
  categoryLabel: string;
  estimatedCapital: string;
  capitalNumber: number; // in Billion VND
  landArea: string;
  location: string;
  status: 'calling' | 'planning' | 'approved';
  statusLabel: string;
  summary: string;
  highlights: string[];
  incentives: string[];
  contactPerson: string;
  image: string;
  roiEstimate: string;
}

export interface InvestorInquiry {
  id: string;
  inquiryCode: string;
  investorName: string;
  companyName: string;
  phone: string;
  email: string;
  projectInterest: string;
  investmentBudget: string;
  inquiryType: 'survey_field' | 'joint_venture' | 'b2b_procurement' | 'general_info';
  message: string;
  createdAt: string;
  status: string;
}

export interface BrandPillar {
  id: string;
  iconName: string;
  title: string;
  subtitle: string;
  description: string;
  keyMetrics: string;
  actionPoints: string[];
}

export interface ValueChainStep {
  step: number;
  title: string;
  standard: string;
  detail: string;
  impact: string;
}
