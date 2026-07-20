export interface Job {
  id: string;
  title: string;
  company: string;
  type: 'Private' | 'Government' | 'Walk-In' | 'Internship' | 'Remote' | 'Part-time';
  category: string;
  location: string;
  salary: string;
  experience: string;
  education: string;
  description: string;
  whatsappApply: string;
  applyLink: string;
  postedDate: string;
}

export interface Hospital {
  id: string;
  name: string;
  image: string;
  address: string;
  phone: string;
  emergencyContact: string;
  departments: string[];
  doctors: string[];
  timings: string;
  ambulanceInfo: string;
  website: string;
  rating: number;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  hospital: string;
  clinic: string;
  timing: string;
  fee: string;
  bookingNumber: string;
  rating: number;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  category: 'Fast Food' | 'BBQ' | 'Pizza' | 'Biryani' | 'Desserts' | 'Cafes' | 'Chinese' | 'Traditional';
  priceRange: 'Low' | 'Medium' | 'High';
  hours: string;
  delivery: boolean;
  contact: string;
  rating: number;
  popularDishes: string[];
  location: string;
}

export interface EducationalInstitution {
  id: string;
  name: string;
  type: 'School' | 'University';
  programs: string[];
  fees: string;
  admissions: string;
  facilities: string[];
  location: string;
  contact: string;
  rating: number;
}

export interface Hostel {
  id: string;
  name: string;
  type: 'Boys' | 'Girls' | 'Family';
  rent: string;
  facilities: string[];
  image: string;
  location: string;
  contact: string;
}

export interface RealEstateProperty {
  id: string;
  title: string;
  type: 'Buy' | 'Rent' | 'Sell';
  propertyType: 'Residential' | 'Commercial' | 'Plot' | 'Apartment';
  location: string;
  price: string;
  ownerName: string;
  contact: string;
  amenities: string[];
  image: string;
  description: string;
}

export interface BusinessListing {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  services: string[];
  rating: number;
  isFeatured: boolean;
  reviews: { user: string; rating: number; comment: string; date: string }[];
}

export interface EventListing {
  id: string;
  title: string;
  type: 'Free' | 'Paid';
  category: 'Seminar' | 'Sports' | 'Exhibition' | 'Concert' | 'University' | 'Wedding Expo';
  date: string;
  time: string;
  location: string;
  organizer: string;
  contact: string;
  description: string;
}

export interface OfferDeal {
  id: string;
  businessName: string;
  title: string;
  discount: string;
  category: 'Restaurants' | 'Clothing' | 'Electronics' | 'Medical' | 'Super Markets' | 'Education';
  couponCode: string;
  expiryDate: string;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Politics' | 'Education' | 'Sports' | 'Business' | 'Technology' | 'Entertainment' | 'Crime' | 'Weather';
  description: string;
  date: string;
  source: string;
  isBreaking?: boolean;
}

export interface EmergencyContact {
  id: string;
  category: string;
  name: string;
  phone: string;
  description: string;
}

export interface BloodDonor {
  id: string;
  name: string;
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  area: string;
  lastDonation: string;
  available: boolean;
  phone: string;
  whatsapp: string;
}

export interface LostFoundItem {
  id: string;
  type: 'Lost' | 'Found';
  category: 'Pet' | 'Document' | 'Mobile Phone' | 'Vehicle' | 'Other';
  title: string;
  description: string;
  location: string;
  reward?: string;
  contact: string;
  date: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  category: 'Discussions' | 'Recommendations' | 'Announcements' | 'Polls' | 'Public Notices';
  content: string;
  author: string;
  date: string;
  replies: { author: string; content: string; date: string }[];
  likes: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Travel' | 'Food' | 'Education' | 'Career' | 'Technology' | 'Business' | 'Lifestyle';
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface PrayerTimes {
  date: string;
  islamicDate: string;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

export interface WeatherInfo {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: string;
  rainChance: string;
  aqi: number;
  forecast: { day: string; temp: number; condition: string }[];
}

export interface TrafficAlert {
  id: string;
  type: 'Road Closure' | 'Alert' | 'Construction' | 'Accident';
  location: string;
  description: string;
  suggestedRoute: string;
  date: string;
}

export type UserRole = 'super_admin' | 'admin' | 'moderator' | 'business' | 'user' | 'guest';

export type Permission = 
  | 'create_business'
  | 'edit_business'
  | 'delete_business'
  | 'approve_content'
  | 'manage_users'
  | 'manage_settings'
  | 'view_analytics'
  | 'manage_ads';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: Permission[];
  status: 'Active' | 'Suspended' | 'Pending';
}

export interface ActivityLog {
  id: string;
  user: string;
  role: string;
  action: string;
  timestamp: string;
  target?: string;
  ip?: string;
}
