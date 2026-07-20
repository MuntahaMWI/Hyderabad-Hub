import React, { useState } from 'react';
import {
  Briefcase, Building, Utensils, Activity, Stethoscope, GraduationCap, BedDouble,
  MapPin, Calendar, Tag, Newspaper, Heart, Flame, Clock, CloudSun, AlertTriangle,
  HelpCircle, Sparkles, Send, Eye, ShieldAlert, Plus, CheckCircle, Search, Trash2,
  DollarSign, Share2, Award, User, ShoppingBag, BookOpen, Volume2, ArrowUpRight, MessageSquare, ListFilter, ThumbsUp
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  Job, Hospital, Doctor, Restaurant, EducationalInstitution, Hostel,
  RealEstateProperty, BusinessListing, EventListing, OfferDeal, NewsItem,
  EmergencyContact, BloodDonor, LostFoundItem, CommunityPost, BlogArticle,
  PrayerTimes, WeatherInfo, TrafficAlert, UserRole, Permission, UserAccount, ActivityLog
} from '../types';

interface DashboardViewProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  globalSearch: string;
  setGlobalSearch: (search: string) => void;
  jobs: Job[];
  hospitals: Hospital[];
  doctors: Doctor[];
  restaurants: Restaurant[];
  institutions: EducationalInstitution[];
  hostels: Hostel[];
  properties: RealEstateProperty[];
  businesses: BusinessListing[];
  events: EventListing[];
  offers: OfferDeal[];
  news: NewsItem[];
  emergency: EmergencyContact[];
  donors: BloodDonor[];
  lostFound: LostFoundItem[];
  community: CommunityPost[];
  blogs: BlogArticle[];
  traffic: TrafficAlert[];
  weather: WeatherInfo | null;
  prayerTimes: PrayerTimes | null;
  adminStats: any;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  userAccounts: UserAccount[];
  setUserAccounts: React.Dispatch<React.SetStateAction<UserAccount[]>>;
  activityLogs: ActivityLog[];
  setActivityLogs: React.Dispatch<React.SetStateAction<ActivityLog[]>>;
  onAddJob: (job: Omit<Job, 'id' | 'postedDate'>) => void;
  onAddProperty: (prop: Omit<RealEstateProperty, 'id'>) => void;
  onAddBusiness: (biz: Omit<BusinessListing, 'id' | 'rating' | 'reviews' | 'isFeatured'>) => void;
  onAddReview: (id: string, user: string, rating: number, comment: string) => void;
  onAddEvent: (event: Omit<EventListing, 'id'>) => void;
  onAddDonor: (donor: Omit<BloodDonor, 'id' | 'lastDonation'>) => void;
  onAddLostFound: (item: Omit<LostFoundItem, 'id' | 'date'>) => void;
  onAddCommunityPost: (post: Omit<CommunityPost, 'id' | 'date' | 'likes' | 'replies'>) => void;
  onAddReply: (id: string, author: string, content: string) => void;
  onLikePost: (id: string) => void;
  onAddTrafficAlert: (alert: Omit<TrafficAlert, 'id' | 'date'>) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  activeTab,
  setActiveTab,
  globalSearch,
  setGlobalSearch,
  jobs,
  hospitals,
  doctors,
  restaurants,
  institutions,
  hostels,
  properties,
  businesses,
  events,
  offers,
  news,
  emergency,
  donors,
  lostFound,
  community,
  blogs,
  traffic,
  weather,
  prayerTimes,
  adminStats,
  currentRole,
  setCurrentRole,
  userAccounts,
  setUserAccounts,
  activityLogs,
  setActivityLogs,
  onAddJob,
  onAddProperty,
  onAddBusiness,
  onAddReview,
  onAddEvent,
  onAddDonor,
  onAddLostFound,
  onAddCommunityPost,
  onAddReply,
  onLikePost,
  onAddTrafficAlert
}) => {
  // Category / Filter states
  const [adminSubTab, setAdminSubTab] = useState<'overview' | 'rbac' | 'logs' | 'broadcast'>('overview');
  const [moderationItems, setModerationItems] = useState([
    { id: 'mod-1', type: 'Review Report', target: 'Royal Taj Restaurant', reason: 'Suspected fake review / spam comment', reportedBy: 'Muntaha Sheikh', content: '"Best Biryani in Sindh, completely loved it!" - reported as rating manipulation.' },
    { id: 'mod-2', type: 'Community Flag', target: 'Resident Forum', reason: 'Aggressive political debate', reportedBy: 'Faraz Ghouri', content: '"Hesco power grid is failing on purpose. Let\'s block Latifabad bypass tomorrow!"' },
    { id: 'mod-3', type: 'Listing Verification', target: 'Al-Raheem Diagnostic Clinic', reason: 'New medical practitioner listing validation', reportedBy: 'Dr. Sajid Junejo', content: 'Applied for verified green badge with registration ID Sindh-Med-9281A.' }
  ]);
  const [jobTypeFilter, setJobTypeFilter] = useState('');
  const [restCategoryFilter, setRestCategoryFilter] = useState('');
  const [donorGroupFilter, setDonorGroupFilter] = useState('');
  const [lfTypeFilter, setLfTypeFilter] = useState('');
  const [propTypeFilter, setPropTypeFilter] = useState('');
  const [eduTypeFilter, setEduTypeFilter] = useState('');
  const [hostelTypeFilter, setHostelTypeFilter] = useState('');
  const [eventTypeFilter, setEventTypeFilter] = useState('');
  const [dealCategoryFilter, setDealCategoryFilter] = useState('');
  const [marketCategoryFilter, setMarketCategoryFilter] = useState('');

  // Form submission states
  const [showAddForm, setShowAddForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Form input references
  const [jobForm, setJobForm] = useState({ title: '', company: '', type: 'Private' as any, category: 'Technology', location: '', salary: '', experience: '', education: '', description: '', whatsappApply: '', applyLink: '' });
  const [bizForm, setBizForm] = useState({ name: '', category: 'Bakery', description: '', address: '', phone: '', whatsapp: '', email: '', hours: '', services: '' });
  const [propForm, setPropForm] = useState({ title: '', type: 'Buy' as any, propertyType: 'Residential' as any, location: '', price: '', ownerName: '', contact: '', amenities: '', description: '', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&q=80' });
  const [commForm, setCommForm] = useState({ title: '', category: 'Discussions' as any, content: '', author: '' });
  const [donorForm, setDonorForm] = useState({ name: '', bloodGroup: 'O+' as any, area: '', available: true, phone: '', whatsapp: '' });
  const [lfForm, setLfForm] = useState({ type: 'Lost' as any, category: 'Mobile Phone' as any, title: '', description: '', location: '', reward: '', contact: '' });
  
  // Custom new tabs states
  const [showAddEduForm, setShowAddEduForm] = useState(false);
  const [eduForm, setEduForm] = useState({ name: '', type: 'School' as 'School' | 'University', programs: '', fees: '', admissions: '', facilities: '', location: '', contact: '' });
  
  const [showAddHostelForm, setShowAddHostelForm] = useState(false);
  const [hostelForm, setHostelForm] = useState({ name: '', type: 'Boys' as 'Boys' | 'Girls' | 'Family', rent: '', facilities: '', location: '', contact: '', image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80' });

  const [showAddEventForm, setShowAddEventForm] = useState(false);
  const [eventForm, setEventForm] = useState({ title: '', type: 'Free' as 'Free' | 'Paid', category: 'Seminar' as any, date: '', time: '', location: '', organizer: '', contact: '', description: '' });

  const [showAddDealForm, setShowAddDealForm] = useState(false);
  const [dealForm, setDealForm] = useState({ businessName: '', title: '', discount: '', category: 'Restaurants' as any, couponCode: '', expiryDate: '', description: '' });

  const [showAddMarketForm, setShowAddMarketForm] = useState(false);
  const [marketForm, setMarketForm] = useState({ title: '', category: 'Hala Pottery', price: '', condition: 'Brand New', location: '', contact: '', image: '', description: '' });

  const [copiedOfferId, setCopiedOfferId] = useState<string | null>(null);

  // Local additions states
  const [localEdu, setLocalEdu] = useState<any[]>([]);
  const [localHostels, setLocalHostels] = useState<any[]>([]);
  const [localOffers, setLocalOffers] = useState<any[]>([]);

  // Local Marketplace store preloaded
  const [marketplaceItems, setMarketplaceItems] = useState([
    {
      id: 'market-1',
      title: 'Authentic Hala Glazed Hand-Painted Blue Pottery Clay Pot',
      category: 'Hala Pottery',
      price: 'PKR 2,450',
      condition: 'Brand New',
      location: 'Hala Naka Market, Hyderabad',
      contact: '+923123456789',
      image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=400&q=80',
      description: 'Handcrafted by generations of master artisans in Hala. Double glazed, traditional floral motifs. Excellent as a decorative vase or traditional kitchenware.'
    },
    {
      id: 'market-2',
      title: 'Premium Hand-Blocked Sindhi Ajrak (Pure Cotton, Organic Dye)',
      category: 'Ajrak & Traditional Clothing',
      price: 'PKR 3,500',
      condition: 'New with Tags',
      location: 'Shahi Bazar, Hyderabad',
      contact: '+923339876543',
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=400&q=80',
      description: 'Original 16-step hand-carved block-print Ajrak. Made using natural indigo and pomegranate dyes. Perfect cultural gift of respect.'
    },
    {
      id: 'market-3',
      title: 'Slightly Used LG Dual Inverter 1.5 Ton AC',
      category: 'Electronics',
      price: 'PKR 115,000',
      condition: 'Like New',
      location: 'Latifabad Unit 6, Hyderabad',
      contact: '+923015556677',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80',
      description: 'Bought last season, sparingly used. Excellent 10/10 working condition. Energy efficient dual inverter tech, cooling works perfectly in Hyderabad peak summer!'
    }
  ]);
  
  // Review inputs
  const [reviewForm, setReviewForm] = useState<{ [key: string]: { user: string; rating: number; comment: string } }>({});

  // Reply inputs
  const [replyInput, setReplyInput] = useState<{ [key: string]: { author: string; content: string } }>({});

  const handleReviewSubmit = (bizId: string) => {
    if (isActionRestricted()) return;
    const rev = reviewForm[bizId];
    if (!rev || !rev.comment) return;
    onAddReview(bizId, rev.user || 'Resident', rev.rating || 5, rev.comment);
    setReviewForm(prev => ({ ...prev, [bizId]: { user: '', rating: 5, comment: '' } }));
    showNotification('Thank you! Your business review has been published.');
  };

  const handleReplySubmit = (postId: string) => {
    if (isActionRestricted()) return;
    const rep = replyInput[postId];
    if (!rep || !rep.content) return;
    onAddReply(postId, rep.author || 'Hyderabad Resident', rep.content);
    setReplyInput(prev => ({ ...prev, [postId]: { author: '', content: '' } }));
    showNotification('Your reply has been posted to the community thread.');
  };

  const showNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const isActionRestricted = () => {
    if (currentRole === 'guest') {
      showNotification('🚫 Guest restricted: Please use the Profile menu in the top right to switch roles.');
      return true;
    }
    return false;
  };

  // Safe search helpers
  const matchesSearch = (val: string) => {
    if (!globalSearch) return true;
    return val.toLowerCase().includes(globalSearch.toLowerCase());
  };

  // Filter lists based on global search & custom filter dropdowns
  const filteredJobs = jobs.filter(j => 
    (matchesSearch(j.title) || matchesSearch(j.company) || matchesSearch(j.category) || matchesSearch(j.location)) &&
    (!jobTypeFilter || j.type === jobTypeFilter)
  );

  const filteredHospitals = hospitals.filter(h => 
    matchesSearch(h.name) || matchesSearch(h.address) || h.departments.some(d => matchesSearch(d))
  );

  const filteredDoctors = doctors.filter(d => 
    matchesSearch(d.name) || matchesSearch(d.specialty) || matchesSearch(d.hospital)
  );

  const filteredRestaurants = restaurants.filter(r => 
    (matchesSearch(r.name) || matchesSearch(r.location) || r.popularDishes.some(pd => matchesSearch(pd))) &&
    (!restCategoryFilter || r.category === restCategoryFilter)
  );

  const filteredInstitutions = institutions.filter(i => 
    matchesSearch(i.name) || matchesSearch(i.location) || i.programs.some(p => matchesSearch(p))
  );

  const filteredHostels = hostels.filter(h => 
    matchesSearch(h.name) || matchesSearch(h.location) || matchesSearch(h.type)
  );

  const filteredProperties = properties.filter(p => 
    (matchesSearch(p.title) || matchesSearch(p.location)) &&
    (!propTypeFilter || p.type === propTypeFilter)
  );

  const filteredBusinesses = businesses.filter(b => 
    matchesSearch(b.name) || matchesSearch(b.category) || matchesSearch(b.description)
  );

  const filteredEvents = events.filter(e => 
    matchesSearch(e.title) || matchesSearch(e.location) || matchesSearch(e.category)
  );

  const filteredOffers = offers.filter(o => 
    matchesSearch(o.businessName) || matchesSearch(o.title) || matchesSearch(o.category)
  );

  const filteredNews = news.filter(n => 
    matchesSearch(n.title) || matchesSearch(n.description) || matchesSearch(n.category)
  );

  const filteredDonors = donors.filter(d => 
    (matchesSearch(d.name) || matchesSearch(d.area)) &&
    (!donorGroupFilter || d.bloodGroup === donorGroupFilter)
  );

  const filteredLostFound = lostFound.filter(lf => 
    (matchesSearch(lf.title) || matchesSearch(lf.description) || matchesSearch(lf.location)) &&
    (!lfTypeFilter || lf.type === lfTypeFilter)
  );

  const filteredCommunity = community.filter(c => 
    matchesSearch(c.title) || matchesSearch(c.content) || matchesSearch(c.category)
  );

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full space-y-6">
      
      {/* Dynamic Success Notification */}
      {successMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl p-4 flex items-center gap-3 shadow-md"
        >
          <CheckCircle className="text-emerald-600 shrink-0" size={20} />
          <span className="text-xs font-semibold">{successMsg}</span>
        </motion.div>
      )}

      {/* RENDER ACTIVE TAB */}

      {/* ================= 1. HOME VIEW ================= */}
      {activeTab === 'Home' && (
        <div className="space-y-8">
          
          {/* Welcome / Brand Banner */}
          <div className="relative rounded-3xl overflow-hidden bg-stone-900 text-white p-6 sm:p-8 shadow-xl border border-stone-800">
            <div className="absolute inset-0 opacity-15 mix-blend-overlay bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="relative z-10 max-w-xl space-y-3">
              <span className="px-3 py-1 bg-amber-500/15 border border-amber-500/30 text-amber-400 rounded-full text-[10px] font-bold tracking-widest uppercase">
                Hyderabad Sindh Portal
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
                Everything Hyderabad <br />In One Place
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Connect with local businesses, secure daily private & government jobs, view weather/prayer updates, communicate on community forums, and explore Hyderabad's rich heritage with our custom AI concierge.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <button onClick={() => setActiveTab('Jobs')} className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-sm">
                  Find Jobs <ArrowUpRight size={14} />
                </button>
                <button onClick={() => setActiveTab('Community')} className="bg-stone-800 hover:bg-stone-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-1.5 border border-stone-700">
                  Community Q&A <MessageSquare size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Categories Navigation Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black tracking-widest text-stone-400 uppercase">
                Quick Access Hub
              </h3>
              <span className="text-[10px] bg-amber-50 text-amber-700 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider border border-amber-200/40">
                ⚡ Near-Instant Access
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: 'Jobs', icon: Briefcase, color: 'from-blue-50/80 to-blue-100/10 border-blue-200/40 hover:border-blue-300 text-blue-700', desc: 'SPSC & daily careers', count: jobs.length, tab: 'Jobs' },
                { name: 'Food', icon: Utensils, color: 'from-orange-50/80 to-orange-100/10 border-orange-200/40 hover:border-orange-300 text-orange-700', desc: 'Sindhi cuisine & cafes', count: restaurants.length, tab: 'Restaurants' },
                { name: 'Healthcare', icon: Stethoscope, color: 'from-teal-50/80 to-teal-100/10 border-teal-200/40 hover:border-teal-300 text-teal-700', desc: 'Doctors & hospitals', count: doctors.length + hospitals.length, tab: 'Doctors' },
                { name: 'Education', icon: GraduationCap, color: 'from-indigo-50/80 to-indigo-100/10 border-indigo-200/40 hover:border-indigo-300 text-indigo-700', desc: 'Colleges & hostels', count: institutions.length, tab: 'Schools' },
                { name: 'Property', icon: MapPin, color: 'from-emerald-50/80 to-emerald-100/10 border-emerald-200/40 hover:border-emerald-300 text-emerald-700', desc: 'Plots & houses for sale', count: properties.length, tab: 'Real Estate' },
                { name: 'Events', icon: Calendar, color: 'from-pink-50/80 to-pink-100/10 border-pink-200/40 hover:border-pink-300 text-pink-700', desc: 'Expos & city festivals', count: events.length, tab: 'Events' },
                { name: 'Offers', icon: Tag, color: 'from-purple-50/80 to-purple-100/10 border-purple-200/40 hover:border-purple-300 text-purple-700', desc: 'Exclusive local deals', count: offers.length, tab: 'Deals' },
                { name: 'Emergency', icon: Flame, color: 'from-red-50/80 to-red-100/10 border-red-200/40 hover:border-red-300 text-red-700', desc: 'Police & utility helplines', count: emergency.length, tab: 'Emergency' }
              ].map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setActiveTab(cat.tab)}
                    className={`p-4 border bg-gradient-to-br rounded-2xl flex flex-col items-start text-left gap-2.5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group/card ${cat.color}`}
                  >
                    <div className="p-2.5 rounded-xl bg-white shadow-3xs group-hover/card:scale-110 transition-transform duration-200">
                      <Icon size={20} className="stroke-[2.25]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-stone-900 tracking-tight flex items-center gap-1">
                        {cat.name}
                        <ArrowUpRight size={10} className="opacity-0 group-hover/card:opacity-100 transition-opacity text-stone-400" />
                      </h4>
                      <p className="text-[10px] text-stone-550 leading-tight mt-0.5 font-medium">{cat.desc}</p>
                      <span className="text-[9px] font-mono font-bold bg-white px-2 py-0.5 rounded-md border border-stone-100 inline-block mt-2 text-stone-600">
                        {cat.count} options
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Today's Highlights Block (Weather, Prayer, Traffic) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Weather */}
            {weather && (
              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <h4 className="text-xs font-bold tracking-wider text-stone-400 uppercase">Current Weather</h4>
                  <CloudSun size={18} className="text-amber-500" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-black tracking-tight text-stone-950">{weather.temp}°C</p>
                    <p className="text-xs font-semibold text-stone-700">{weather.condition}</p>
                  </div>
                  <div className="text-right text-[10px] text-stone-500 space-y-0.5">
                    <p>Humidity: {weather.humidity}%</p>
                    <p>Wind: {weather.windSpeed}</p>
                    <p>Rain: {weather.rainChance}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Prayers */}
            {prayerTimes && (
              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <h4 className="text-xs font-bold tracking-wider text-stone-400 uppercase">Prayer Timings</h4>
                  <Clock size={16} className="text-amber-600" />
                </div>
                <div className="grid grid-cols-3 gap-1 text-center">
                  {[
                    { label: 'Fajr', val: prayerTimes.fajr },
                    { label: 'Dhuhr', val: prayerTimes.dhuhr },
                    { label: 'Asr', val: prayerTimes.asr },
                    { label: 'Maghrib', val: prayerTimes.maghrib },
                    { label: 'Isha', val: prayerTimes.isha }
                  ].map((pr) => (
                    <div key={pr.label} className="bg-stone-50 p-1.5 rounded-lg border border-stone-100">
                      <p className="text-[9px] font-bold text-stone-400">{pr.label}</p>
                      <p className="text-[10px] font-bold text-stone-800 font-mono whitespace-nowrap">{pr.val}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Traffic & Road Closures */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <h4 className="text-xs font-bold tracking-wider text-stone-400 uppercase">Traffic Status</h4>
                <AlertTriangle size={16} className="text-orange-500 animate-pulse" />
              </div>
              <div className="space-y-2">
                {traffic.slice(0, 2).map((alert) => (
                  <div key={alert.id} className="text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-stone-850">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                      <span>{alert.location}</span>
                    </div>
                    <p className="text-[10px] text-stone-500 leading-tight mt-0.5">{alert.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Featured Businesses Section (Premium listings) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase flex items-center gap-1">
                <Award size={14} className="text-amber-500" /> Premium Local Listings
              </h3>
              <button onClick={() => setActiveTab('Businesses')} className="text-xs font-semibold text-amber-700 hover:underline">
                View All Businesses →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {businesses.filter(b => b.isFeatured).slice(0, 2).map((biz) => (
                <div key={biz.id} className="bg-white border border-amber-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row">
                  <img src={biz.image} alt={biz.name} className="w-full sm:w-40 h-40 object-cover shrink-0" />
                  <div className="p-4 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="text-[9px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Premium Listing</span>
                      <h4 className="text-sm font-bold text-stone-900 mt-1">{biz.name}</h4>
                      <p className="text-[10px] text-stone-500 font-medium">{biz.category}</p>
                      <p className="text-[11px] text-stone-600 line-clamp-2 mt-1.5 leading-normal">{biz.description}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-stone-100 pt-2 text-[10px] text-stone-500 font-semibold">
                      <span>⭐ {biz.rating} ({biz.reviews.length} reviews)</span>
                      <span>{biz.address.split(',')[0]}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ================= 2. JOBS DIRECTORY ================= */}
      {activeTab === 'Jobs' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Daily Jobs in Hyderabad</h2>
              <p className="text-xs text-stone-500">Find private, government, remote, and walk-in interview roles.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Submit Job
              </button>
              
              <select 
                value={jobTypeFilter} 
                onChange={(e) => setJobTypeFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700"
              >
                <option value="">All Job Types</option>
                <option value="Private">Private</option>
                <option value="Government">Government</option>
                <option value="Walk-In">Walk-In</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>
          </div>

          {/* Submit Job Form */}
          {showAddForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Submit New Hyderabad Job Opportunity</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Job Title" value={jobForm.title} onChange={e => setJobForm({...jobForm, title: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Company Name" value={jobForm.company} onChange={e => setJobForm({...jobForm, company: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={jobForm.type} onChange={e => setJobForm({...jobForm, type: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Private">Private Sector</option>
                  <option value="Government">Government / Public Sector</option>
                  <option value="Walk-In">Walk-In Interview</option>
                  <option value="Internship">Internship</option>
                  <option value="Remote">Remote work</option>
                  <option value="Part-time">Part-Time</option>
                </select>
                <input type="text" placeholder="Location in Hyderabad (e.g. Latifabad Unit 6)" value={jobForm.location} onChange={e => setJobForm({...jobForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Salary Package (e.g. PKR 50k - 70k)" value={jobForm.salary} onChange={e => setJobForm({...jobForm, salary: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Required Experience" value={jobForm.experience} onChange={e => setJobForm({...jobForm, experience: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Required Education" value={jobForm.education} onChange={e => setJobForm({...jobForm, education: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="WhatsApp Apply Number (+92...)" value={jobForm.whatsappApply} onChange={e => setJobForm({...jobForm, whatsappApply: e.target.value})} className="bg-white border p-2 rounded-lg" />
              </div>
              <textarea placeholder="Full Job description..." rows={3} value={jobForm.description} onChange={e => setJobForm({...jobForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!jobForm.title || !jobForm.company) return;
                  onAddJob(jobForm);
                  setShowAddForm(false);
                  showNotification('Successfully added job listing to the Hyderabad Hub portal!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Job Listing
              </button>
            </motion.div>
          )}

          {/* Listings */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-all space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] bg-stone-100 text-stone-700 font-semibold px-2.5 py-0.5 rounded-full border border-stone-200">
                      {job.type}
                    </span>
                    <h3 className="text-base font-bold text-stone-900 mt-1">{job.title}</h3>
                    <p className="text-xs text-stone-600 font-medium">{job.company} • <span className="text-stone-400">{job.location}</span></p>
                  </div>
                  <span className="text-[10px] text-stone-400 font-mono">Posted: {job.postedDate}</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[11px] text-stone-500 font-semibold border-t border-stone-100">
                  <p>💰 {job.salary}</p>
                  <p>💼 Experience: {job.experience}</p>
                  <p>🎓 Education: {job.education}</p>
                  <p>📁 Category: {job.category}</p>
                </div>
                <div className="flex gap-2 pt-2">
                  {job.whatsappApply && (
                    <a 
                      href={`https://wa.me/${job.whatsappApply.replace(/[^\d]/g, '')}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 border border-emerald-200"
                    >
                      Apply on WhatsApp
                    </a>
                  )}
                  {job.applyLink && (
                    <a 
                      href={job.applyLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-stone-100 hover:bg-stone-250 text-stone-800 font-bold px-3 py-1.5 rounded-xl text-xs border border-stone-200"
                    >
                      Company Web Portal
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 3. HOSPITALS DIRECTORY ================= */}
      {activeTab === 'Hospitals' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-stone-950">Hospitals & Healthcare</h2>
            <p className="text-xs text-stone-500">Accurate contacts and departments for main clinical campuses in Hyderabad, Sindh.</p>
          </div>

          <div className="space-y-6">
            {filteredHospitals.map((hosp) => (
              <div key={hosp.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row">
                <img src={hosp.image} alt={hosp.name} className="w-full md:w-56 h-48 object-cover shrink-0" />
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-stone-900">{hosp.name}</h3>
                      <span className="text-xs font-bold text-amber-600">⭐ {hosp.rating}</span>
                    </div>
                    <p className="text-xs text-stone-500 font-medium">📍 {hosp.address}</p>
                    <p className="text-xs text-stone-600">🕒 {hosp.timings}</p>
                    
                    <div className="flex flex-wrap gap-1 pt-1">
                      {hosp.departments.map((dept, idx) => (
                        <span key={idx} className="bg-stone-100 text-stone-700 text-[10px] px-2 py-0.5 rounded-md border border-stone-200">
                          {dept}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs border-t border-stone-100 pt-3">
                    <p className="font-semibold text-stone-650">📞 General: {hosp.phone}</p>
                    <p className="font-bold text-red-600">🚨 ER Contact: {hosp.emergencyContact}</p>
                    <p className="text-stone-500 col-span-2">🚑 Ambulance info: {hosp.ambulanceInfo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 4. DOCTORS DIRECTORY ================= */}
      {activeTab === 'Doctors' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-stone-950">Doctors Directory</h2>
            <p className="text-xs text-stone-500">Contact verified medical practitioners, consulting clinics, and diagnostic centers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDoctors.map((doc) => (
              <div key={doc.id} className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-all space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-stone-900">{doc.name}</h3>
                    <p className="text-xs font-semibold text-amber-700">{doc.specialty}</p>
                  </div>
                  <span className="bg-stone-100 text-stone-600 text-[10px] font-mono px-2 py-0.5 rounded border border-stone-200">
                    {doc.experience} Exp
                  </span>
                </div>

                <div className="text-xs text-stone-600 space-y-1">
                  <p>🏥 **Affiliated Hospital**: {doc.hospital}</p>
                  <p>📍 **Clinic Venue**: {doc.clinic}</p>
                  <p>🕒 **Schedule Timings**: {doc.timing}</p>
                  <p className="font-semibold text-stone-800">💵 Consultancy Fee: {doc.fee}</p>
                </div>

                <div className="flex justify-between items-center border-t border-stone-100 pt-3 text-xs">
                  <span className="text-stone-400 font-mono">⭐ {doc.rating} Rating</span>
                  <a href={`tel:${doc.bookingNumber}`} className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1 rounded-lg text-[11px] transition-all">
                    Call booking: {doc.bookingNumber}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 5. RESTAURANTS MODULE ================= */}
      {activeTab === 'Restaurants' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Restaurants & Cuisines</h2>
              <p className="text-xs text-stone-500">Discover everything from Biryani, traditional BBQ to premium cafes in Hyderabad.</p>
            </div>
            <select 
              value={restCategoryFilter} 
              onChange={(e) => setRestCategoryFilter(e.target.value)}
              className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700"
            >
              <option value="">All Categories</option>
              <option value="Biryani">Biryani</option>
              <option value="BBQ">BBQ</option>
              <option value="Pizza">Pizza</option>
              <option value="Fast Food">Fast Food</option>
              <option value="Traditional">Traditional</option>
              <option value="Cafes">Cafes</option>
              <option value="Chinese">Chinese</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRestaurants.map((rest) => (
              <div key={rest.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col sm:flex-row">
                <img src={rest.image} alt={rest.name} className="w-full sm:w-36 h-36 object-cover shrink-0" />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-stone-900">{rest.name}</h3>
                      <span className="text-xs text-amber-500">⭐ {rest.rating}</span>
                    </div>
                    <p className="text-[10px] text-stone-500 font-semibold">{rest.category} • Price: {rest.priceRange}</p>
                    <p className="text-[11px] text-stone-500 mt-1">📍 {rest.location}</p>
                    
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {rest.popularDishes.map((dish, idx) => (
                        <span key={idx} className="bg-amber-50/70 border border-amber-100 text-amber-800 text-[9px] px-1.5 py-0.5 rounded">
                          {dish}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-stone-100 pt-2 mt-2 text-[11px] text-stone-500 font-semibold">
                    <span>{rest.delivery ? '✓ Home Delivery' : 'Dine-In Only'}</span>
                    <a href={`tel:${rest.contact}`} className="text-amber-800 hover:underline">Call: {rest.contact}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 6. BUSINESSES DIRECTORY ================= */}
      {activeTab === 'Businesses' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Local Business Yellow Pages</h2>
              <p className="text-xs text-stone-500">Support verified merchants and retailers operating in Hyderabad.</p>
            </div>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
            >
              <Plus size={14} /> Register Business
            </button>
          </div>

          {/* Register Business Form */}
          {showAddForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Register Your Business Listing</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Business Name" value={bizForm.name} onChange={e => setBizForm({...bizForm, name: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Category (e.g. Bakery, Supermarket)" value={bizForm.category} onChange={e => setBizForm({...bizForm, category: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Phone Number" value={bizForm.phone} onChange={e => setBizForm({...bizForm, phone: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="WhatsApp Number" value={bizForm.whatsapp} onChange={e => setBizForm({...bizForm, whatsapp: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Email address" value={bizForm.email} onChange={e => setBizForm({...bizForm, email: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Business Hours (e.g. 9 AM - 10 PM)" value={bizForm.hours} onChange={e => setBizForm({...bizForm, hours: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Address" value={bizForm.address} onChange={e => setBizForm({...bizForm, address: e.target.value})} className="bg-white border p-2 rounded-lg col-span-2" />
                <input type="text" placeholder="Key Services (comma separated)" value={bizForm.services} onChange={e => setBizForm({...bizForm, services: e.target.value})} className="bg-white border p-2 rounded-lg col-span-2" />
              </div>
              <textarea placeholder="Tell us about your local business..." rows={3} value={bizForm.description} onChange={e => setBizForm({...bizForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!bizForm.name || !bizForm.address) return;
                  onAddBusiness({
                    name: bizForm.name,
                    category: bizForm.category,
                    description: bizForm.description,
                    address: bizForm.address,
                    phone: bizForm.phone,
                    whatsapp: bizForm.whatsapp,
                    email: bizForm.email,
                    hours: bizForm.hours,
                    services: bizForm.services ? bizForm.services.split(',') : [],
                    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'
                  });
                  setShowAddForm(false);
                  showNotification('Successfully registered your business listing!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Submit Listing
              </button>
            </motion.div>
          )}

          {/* Businesses */}
          <div className="space-y-6">
            {filteredBusinesses.map((biz) => (
              <div key={biz.id} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-all space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <img src={biz.image} alt={biz.name} className="w-24 h-24 rounded-xl object-cover border shrink-0" />
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-stone-950">{biz.name}</h3>
                      {biz.isFeatured && (
                        <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-amber-700 font-semibold">{biz.category}</p>
                    <p className="text-xs text-stone-600 leading-normal">{biz.description}</p>
                    <p className="text-[11px] text-stone-450">📍 {biz.address}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs border-t border-b border-stone-100 py-3">
                  <p>🕒 Hours: {biz.hours}</p>
                  <p>📞 Phone: {biz.phone}</p>
                  {biz.whatsapp && (
                    <a href={`https://wa.me/${biz.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                      💬 WhatsApp: {biz.whatsapp}
                    </a>
                  )}
                </div>

                {/* Reviews List */}
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">User Reviews ({biz.reviews.length})</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {biz.reviews.map((rev, idx) => (
                      <div key={idx} className="bg-stone-50 p-2.5 rounded-xl border border-stone-150 text-[11px]">
                        <div className="flex justify-between items-center font-bold text-stone-800">
                          <span>{rev.user}</span>
                          <span className="text-amber-500">⭐ {rev.rating}/5</span>
                        </div>
                        <p className="text-stone-600 mt-1 font-sans">{rev.comment}</p>
                        <span className="text-[9px] text-stone-400 font-mono block mt-1">{rev.date}</span>
                      </div>
                    ))}
                  </div>

                  {/* Add Review */}
                  <div className="flex gap-2 pt-1 text-xs">
                    <input 
                      type="text" 
                      placeholder="Your name" 
                      value={reviewForm[biz.id]?.user || ''} 
                      onChange={e => setReviewForm(prev => ({ ...prev, [biz.id]: { ...(prev[biz.id] || { rating: 5, comment: '' }), user: e.target.value } }))} 
                      className="bg-stone-50 border px-2 py-1 rounded-lg w-1/4" 
                    />
                    <select 
                      value={reviewForm[biz.id]?.rating || 5} 
                      onChange={e => setReviewForm(prev => ({ ...prev, [biz.id]: { ...(prev[biz.id] || { user: '', comment: '' }), rating: Number(e.target.value) } }))} 
                      className="bg-stone-50 border px-1 py-1 rounded-lg"
                    >
                      <option value={5}>5 stars</option>
                      <option value={4}>4 stars</option>
                      <option value={3}>3 stars</option>
                      <option value={2}>2 stars</option>
                      <option value={1}>1 star</option>
                    </select>
                    <input 
                      type="text" 
                      placeholder="Write your comment..." 
                      value={reviewForm[biz.id]?.comment || ''} 
                      onChange={e => setReviewForm(prev => ({ ...prev, [biz.id]: { ...(prev[biz.id] || { user: '', rating: 5 }), comment: e.target.value } }))} 
                      className="bg-stone-50 border px-2 py-1 rounded-lg flex-1" 
                    />
                    <button 
                      onClick={() => handleReviewSubmit(biz.id)}
                      className="bg-stone-900 text-white font-semibold px-3 py-1 rounded-lg text-xs"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 7. REAL ESTATE ================= */}
      {activeTab === 'Real Estate' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Real Estate & Properties</h2>
              <p className="text-xs text-stone-500">Bungalows, offices, plots, and apartments for sale or rent in Hyderabad.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Post Property
              </button>
              <select 
                value={propTypeFilter} 
                onChange={(e) => setPropTypeFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700"
              >
                <option value="">All Transactions</option>
                <option value="Buy">Buy</option>
                <option value="Rent">Rent</option>
                <option value="Sell">Sell</option>
              </select>
            </div>
          </div>

          {/* Submit Real Estate Property Form */}
          {showAddForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Post Property Advertisement</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Property Title (e.g. 120 Sq Yds Bungalow)" value={propForm.title} onChange={e => setPropForm({...propForm, title: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={propForm.type} onChange={e => setPropForm({...propForm, type: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Buy">For Sale / Buy</option>
                  <option value="Rent">For Rent</option>
                  <option value="Sell">Owner Selling Direct</option>
                </select>
                <select value={propForm.propertyType} onChange={e => setPropForm({...propForm, propertyType: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial Shop / Office</option>
                  <option value="Plot">Plot Land</option>
                  <option value="Apartment">Apartment Flat</option>
                </select>
                <input type="text" placeholder="Location in Hyderabad" value={propForm.location} onChange={e => setPropForm({...propForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Price (e.g. PKR 1.5 Crore or 45,000/mo)" value={propForm.price} onChange={e => setPropForm({...propForm, price: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Owner / Agent Name" value={propForm.ownerName} onChange={e => setPropForm({...propForm, ownerName: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Contact Phone Number" value={propForm.contact} onChange={e => setPropForm({...propForm, contact: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Key Amenities (separated by commas)" value={propForm.amenities} onChange={e => setPropForm({...propForm, amenities: e.target.value})} className="bg-white border p-2 rounded-lg" />
              </div>
              <textarea placeholder="Detailed property outline and nearby details..." rows={3} value={propForm.description} onChange={e => setPropForm({...propForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!propForm.title || !propForm.price) return;
                  onAddProperty({
                    title: propForm.title,
                    type: propForm.type,
                    propertyType: propForm.propertyType,
                    location: propForm.location,
                    price: propForm.price,
                    ownerName: propForm.ownerName,
                    contact: propForm.contact,
                    amenities: propForm.amenities ? propForm.amenities.split(',') : [],
                    description: propForm.description,
                    image: propForm.image
                  });
                  setShowAddForm(false);
                  showNotification('Successfully posted your property advertisement!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Advertisement
              </button>
            </motion.div>
          )}

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProperties.map((prop) => (
              <div key={prop.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all">
                <img src={prop.image} alt={prop.title} className="w-full h-48 object-cover" />
                <div className="p-4 space-y-3">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded border border-emerald-200">
                        For {prop.type} • {prop.propertyType}
                      </span>
                      <p className="text-xs font-bold text-emerald-700">{prop.price}</p>
                    </div>
                    <h3 className="text-sm font-bold text-stone-900 mt-1.5">{prop.title}</h3>
                    <p className="text-[11px] text-stone-500">📍 {prop.location}</p>
                  </div>

                  <p className="text-[11px] text-stone-600 line-clamp-3 leading-normal">{prop.description}</p>
                  
                  <div className="flex flex-wrap gap-1">
                    {prop.amenities.map((am, idx) => (
                      <span key={idx} className="bg-stone-50 text-stone-700 text-[9px] border border-stone-200 px-1.5 py-0.5 rounded">
                        {am}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-xs">
                    <p className="text-stone-400">Agent: {prop.ownerName}</p>
                    <a href={`tel:${prop.contact}`} className="bg-stone-900 hover:bg-stone-800 text-white font-semibold px-3 py-1.5 rounded-xl text-[11px]">
                      Call agent: {prop.contact}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 8. COMMUNITY & DISCUSSIONS ================= */}
      {activeTab === 'Community' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Hyderabad Community Q&A</h2>
              <p className="text-xs text-stone-500">Discuss local happenings, ask for school recommendations, or post alerts.</p>
            </div>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
            >
              <Plus size={14} /> Ask a Question
            </button>
          </div>

          {/* Ask Community Question Form */}
          {showAddForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Start a Local Discussion</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Topic Title (e.g. Best Biryani in Qasimabad?)" value={commForm.title} onChange={e => setCommForm({...commForm, title: e.target.value})} className="bg-white border p-2 rounded-lg col-span-2" />
                <input type="text" placeholder="Your Name" value={commForm.author} onChange={e => setCommForm({...commForm, author: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={commForm.category} onChange={e => setCommForm({...commForm, category: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Discussions">General Discussions</option>
                  <option value="Recommendations">Recommendations</option>
                  <option value="Announcements">Announcements</option>
                  <option value="Polls">Polls</option>
                  <option value="Public Notices">Public Notices</option>
                </select>
              </div>
              <textarea placeholder="Write full description..." rows={3} value={commForm.content} onChange={e => setCommForm({...commForm, content: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!commForm.title || !commForm.content) return;
                  onAddCommunityPost({
                    title: commForm.title,
                    category: commForm.category,
                    content: commForm.content,
                    author: commForm.author || 'Hyderabad Resident'
                  });
                  setShowAddForm(false);
                  showNotification('Successfully posted your discussion on the portal!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Post to Feed
              </button>
            </motion.div>
          )}

          {/* Discussion feed list */}
          <div className="space-y-6">
            {filteredCommunity.map((post) => (
              <div key={post.id} className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-all space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-stone-100 text-stone-700 font-bold px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 mt-1">{post.title}</h3>
                    <p className="text-[10px] text-stone-400">Asked by {post.author} on {post.date}</p>
                  </div>
                  <button 
                    onClick={() => onLikePost(post.id)}
                    className="flex items-center gap-1 bg-stone-50 hover:bg-amber-50 text-stone-700 hover:text-amber-700 px-2.5 py-1 rounded-xl text-xs border border-stone-250 transition-all font-semibold"
                  >
                    <ThumbsUp size={12} /> {post.likes} Upvotes
                  </button>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed font-sans">{post.content}</p>

                {/* Replies Thread */}
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-150 space-y-3">
                  <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Responses ({post.replies.length})</h4>
                  
                  {post.replies.length > 0 ? (
                    <div className="space-y-2.5">
                      {post.replies.map((rep, idx) => (
                        <div key={idx} className="bg-white p-2.5 rounded-lg border border-stone-150 text-xs">
                          <p className="font-bold text-stone-800 text-[11px]">{rep.author} <span className="text-[9px] text-stone-400 font-mono font-normal">on {rep.date}</span></p>
                          <p className="text-stone-600 mt-1">{rep.content}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-stone-400 italic">No answers posted yet. Be the first to share your recommendation!</p>
                  )}

                  {/* Submit Reply */}
                  <div className="flex gap-2 pt-2 border-t border-stone-150">
                    <input 
                      type="text" 
                      placeholder="Your name" 
                      value={replyInput[post.id]?.author || ''} 
                      onChange={e => setReplyInput(prev => ({ ...prev, [post.id]: { ...(prev[post.id] || { content: '' }), author: e.target.value } }))} 
                      className="bg-white border text-xs px-2 py-1 rounded-lg w-1/4" 
                    />
                    <input 
                      type="text" 
                      placeholder="Your helpful response..." 
                      value={replyInput[post.id]?.content || ''} 
                      onChange={e => setReplyInput(prev => ({ ...prev, [post.id]: { ...(prev[post.id] || { author: '' }), content: e.target.value } }))} 
                      className="bg-white border text-xs px-2 py-1 rounded-lg flex-1" 
                    />
                    <button 
                      onClick={() => handleReplySubmit(post.id)}
                      className="bg-stone-900 text-white font-semibold px-3 py-1 rounded-lg text-xs"
                    >
                      Answer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 9. BLOOD DONORS ================= */}
      {activeTab === 'Blood Donors' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950 text-red-600">Blood Donor Directory</h2>
              <p className="text-xs text-stone-500">Contact active voluntary blood donors in Latifabad, Qasimabad, and central areas.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-red-650 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Volunteer Now
              </button>
              <select 
                value={donorGroupFilter} 
                onChange={(e) => setDonorGroupFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700"
              >
                <option value="">All Blood Groups</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>

          {/* Submit Donor Volunteer Form */}
          {showAddForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-red-50 p-5 rounded-2xl border border-red-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-red-800">Register as a Volunteer Blood Donor</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Full Name" value={donorForm.name} onChange={e => setDonorForm({...donorForm, name: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={donorForm.bloodGroup} onChange={e => setDonorForm({...donorForm, bloodGroup: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="O+">O Positive (O+)</option>
                  <option value="O-">O Negative (O-)</option>
                  <option value="A+">A Positive (A+)</option>
                  <option value="A-">A Negative (A-)</option>
                  <option value="B+">B Positive (B+)</option>
                  <option value="B-">B Negative (B-)</option>
                  <option value="AB+">AB Positive (AB+)</option>
                  <option value="AB-">AB Negative (AB-)</option>
                </select>
                <input type="text" placeholder="Living Area in Hyd (e.g. Qasimabad Phase 1)" value={donorForm.area} onChange={e => setDonorForm({...donorForm, area: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Phone Number" value={donorForm.phone} onChange={e => setDonorForm({...donorForm, phone: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="WhatsApp Number" value={donorForm.whatsapp} onChange={e => setDonorForm({...donorForm, whatsapp: e.target.value})} className="bg-white border p-2 rounded-lg" />
              </div>
              <button 
                onClick={() => {
                  if(!donorForm.name || !donorForm.phone) return;
                  onAddDonor(donorForm);
                  setShowAddForm(false);
                  showNotification('Thank you so much! Your voluntary donor registration is successfully live.');
                }}
                className="bg-red-600 text-white font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Registration
              </button>
            </motion.div>
          )}

          {/* List donors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredDonors.map((donor) => (
              <div key={donor.id} className="bg-white border border-stone-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-black text-sm border border-red-200">
                    {donor.bloodGroup}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-stone-900">{donor.name}</h3>
                    <p className="text-[10px] text-stone-500">📍 Area: {donor.area}</p>
                    <p className="text-[9px] text-stone-400">Last donation: {donor.lastDonation}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 text-[10px] text-right font-semibold">
                  <span className={`px-2 py-0.5 rounded ${donor.available ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 'bg-stone-100 text-stone-500'}`}>
                    {donor.available ? '● Available' : 'Temporary Busy'}
                  </span>
                  <div className="flex gap-1.5 justify-end">
                    <a href={`tel:${donor.phone}`} className="text-stone-700 hover:underline">Call</a>
                    <a href={`https://wa.me/${donor.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">WA</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 10. EMERGENCY DIRECTORY ================= */}
      {activeTab === 'Emergency' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-stone-950 text-red-600">Emergency & Helpline Directory</h2>
            <p className="text-xs text-stone-500">Immediate telephone numbers for police, fire department, hospital beds, and utility centres.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {emergency.map((em) => (
              <div key={em.id} className="bg-stone-50 border border-stone-200 rounded-2xl p-4 flex items-center justify-between hover:shadow-xs transition-all">
                <div>
                  <span className="text-[9px] bg-stone-200 text-stone-700 font-mono font-bold px-1.5 py-0.5 rounded uppercase">
                    {em.category}
                  </span>
                  <h3 className="text-xs font-bold text-stone-900 mt-1">{em.name}</h3>
                  <p className="text-[10px] text-stone-500 mt-0.5">{em.description}</p>
                </div>
                <a 
                  href={`tel:${em.phone}`} 
                  className="bg-red-600 hover:bg-red-700 text-white font-mono font-black text-sm px-4 py-2 rounded-xl border border-red-700 shadow-sm transition-all"
                >
                  {em.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 11. LOST & FOUND ================= */}
      {activeTab === 'Lost & Found' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Lost & Found Hub</h2>
              <p className="text-xs text-stone-500">Report missing items or register recovered pets, wallets, and documents.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Report Item
              </button>
              <select 
                value={lfTypeFilter} 
                onChange={(e) => setLfTypeFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700"
              >
                <option value="">All Categories</option>
                <option value="Lost">Lost</option>
                <option value="Found">Found</option>
              </select>
            </div>
          </div>

          {/* Submit Lost & Found Form */}
          {showAddForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">File Lost & Found Report</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Title (e.g. Lost Black Wallet)" value={lfForm.title} onChange={e => setLfForm({...lfForm, title: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={lfForm.type} onChange={e => setLfForm({...lfForm, type: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Lost">Lost Item (Missing)</option>
                  <option value="Found">Found Item (Recovered)</option>
                </select>
                <select value={lfForm.category} onChange={e => setLfForm({...lfForm, category: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Pet">Pet animal</option>
                  <option value="Document">Identity Document / File</option>
                  <option value="Mobile Phone">Mobile Phone / Device</option>
                  <option value="Vehicle">Vehicle / Motorcycle</option>
                  <option value="Other">Other Miscellaneous</option>
                </select>
                <input type="text" placeholder="Location in Hyderabad where happened" value={lfForm.location} onChange={e => setLfForm({...lfForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Reward amount (Optional)" value={lfForm.reward} onChange={e => setLfForm({...lfForm, reward: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Contact number" value={lfForm.contact} onChange={e => setLfForm({...lfForm, contact: e.target.value})} className="bg-white border p-2 rounded-lg" />
              </div>
              <textarea placeholder="Describe the item clearly (identifying features)..." rows={3} value={lfForm.description} onChange={e => setLfForm({...lfForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!lfForm.title || !lfForm.location) return;
                  onAddLostFound(lfForm);
                  setShowAddForm(false);
                  showNotification('Successfully registered your Lost & Found claim report!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Claim Report
              </button>
            </motion.div>
          )}

          {/* List items */}
          <div className="space-y-4">
            {filteredLostFound.map((item) => (
              <div key={item.id} className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-all space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase ${item.type === 'Lost' ? 'bg-red-50 text-red-800 border-red-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200'}`}>
                      {item.type} • {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 mt-1">{item.title}</h3>
                    <p className="text-[10px] text-stone-400">Date filed: {item.date}</p>
                  </div>
                  {item.reward && <span className="bg-amber-100 text-amber-900 text-xs font-extrabold px-2.5 py-1 rounded-xl">Reward: {item.reward}</span>}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-sans">{item.description}</p>
                <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-xs text-stone-500">
                  <p>📍 Location: **{item.location}**</p>
                  <a href={`tel:${item.contact}`} className="bg-stone-900 hover:bg-stone-800 text-white font-semibold px-3 py-1.5 rounded-xl text-[11px]">
                    Call claimant: {item.contact}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 12. LOCAL NEWS ================= */}
      {activeTab === 'News' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-stone-950">Hyderabad Local Circular & News</h2>
            <p className="text-xs text-stone-500">Short-form updates keeping you aware of community reforms, school admissions, and roads.</p>
          </div>

          <div className="space-y-4">
            {filteredNews.map((n) => (
              <div key={n.id} className={`p-5 rounded-2xl border transition-all ${n.isBreaking ? 'bg-amber-50/70 border-amber-300 shadow-sm' : 'bg-white border-stone-200 hover:shadow-sm'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${n.isBreaking ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-stone-100 text-stone-600'}`}>
                    {n.isBreaking ? '💥 Breaking News' : n.category}
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono">{n.date}</span>
                </div>
                <h3 className="text-sm font-bold text-stone-900">{n.title}</h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed font-sans">{n.description}</p>
                <div className="mt-3 text-[10px] text-stone-400 flex items-center gap-1.5 border-t border-stone-100/50 pt-2 font-semibold">
                  <span>Source: {n.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 12.A SCHOOLS & UNIVERSITIES ================= */}
      {activeTab === 'Schools' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Schools & Universities</h2>
              <p className="text-xs text-stone-500">Academic institutions, primary campuses, and degree programs in Hyderabad, Sindh.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddEduForm(!showAddEduForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Register Campus
              </button>
              
              <select 
                value={eduTypeFilter} 
                onChange={(e) => setEduTypeFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700 font-bold"
              >
                <option value="">All Types</option>
                <option value="School">School</option>
                <option value="University">University</option>
              </select>
            </div>
          </div>

          {/* Add Campus Form */}
          {showAddEduForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Register Hyderabad Educational Institution</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Institution Name (e.g. Mehran University)" value={eduForm.name} onChange={e => setEduForm({...eduForm, name: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={eduForm.type} onChange={e => setEduForm({...eduForm, type: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="School">School</option>
                  <option value="University">University</option>
                </select>
                <input type="text" placeholder="Location (e.g. Jamshoro Road)" value={eduForm.location} onChange={e => setEduForm({...eduForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Fee Structure (e.g. PKR 20k/semester)" value={eduForm.fees} onChange={e => setEduForm({...eduForm, fees: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Admissions Status (e.g. Open till Sep 10)" value={eduForm.admissions} onChange={e => setEduForm({...eduForm, admissions: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Contact Phone Number" value={eduForm.contact} onChange={e => setEduForm({...eduForm, contact: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Programs (comma separated, e.g. BSCS, BBA)" value={eduForm.programs} onChange={e => setEduForm({...eduForm, programs: e.target.value})} className="bg-white border p-2 rounded-lg col-span-1 sm:col-span-2" />
                <input type="text" placeholder="Facilities (comma separated, e.g. Library, Lab)" value={eduForm.facilities} onChange={e => setEduForm({...eduForm, facilities: e.target.value})} className="bg-white border p-2 rounded-lg col-span-1 sm:col-span-2" />
              </div>
              <button 
                onClick={() => {
                  if(!eduForm.name) return;
                  const newEdu = {
                    id: `edu-${Date.now()}`,
                    name: eduForm.name,
                    type: eduForm.type,
                    programs: eduForm.programs.split(',').map(s => s.trim()).filter(Boolean),
                    facilities: eduForm.facilities.split(',').map(s => s.trim()).filter(Boolean),
                    fees: eduForm.fees || 'On Inquiry',
                    admissions: eduForm.admissions || 'Consult administration',
                    location: eduForm.location,
                    contact: eduForm.contact,
                    rating: 5.0
                  };
                  setLocalEdu(prev => [newEdu, ...prev]);
                  setShowAddEduForm(false);
                  setEduForm({ name: '', type: 'School', programs: '', fees: '', admissions: '', facilities: '', location: '', contact: '' });
                  showNotification('Educational campus registered successfully for review!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Submit for Registration
              </button>
            </motion.div>
          )}

          {/* Combined Lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...localEdu, ...filteredInstitutions].filter(i => !eduTypeFilter || i.type === eduTypeFilter).map((inst) => (
              <div key={inst.id} className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${inst.type === 'University' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                        {inst.type}
                      </span>
                      <h3 className="text-base font-bold text-stone-900 mt-1.5">{inst.name}</h3>
                      <p className="text-xs text-stone-500 font-semibold mt-0.5">📍 {inst.location}</p>
                    </div>
                    <span className="text-xs font-bold text-amber-600">⭐ {inst.rating}</span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {inst.programs && inst.programs.length > 0 && (
                      <div>
                        <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Key Programs</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {inst.programs.map((p: string, idx: number) => (
                            <span key={idx} className="bg-stone-100 text-stone-700 text-[10px] px-2 py-0.5 rounded border border-stone-200">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {inst.facilities && inst.facilities.length > 0 && (
                      <div>
                        <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Campus Facilities</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {inst.facilities.map((f: string, idx: number) => (
                            <span key={idx} className="bg-emerald-50 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded border border-emerald-100">
                              ✓ {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-stone-100 pt-3 flex flex-col gap-1 text-xs text-stone-600 font-semibold">
                  <p>💰 Tuition: <span className="text-stone-850">{inst.fees}</span></p>
                  <p>📅 Admissions: <span className="text-amber-800">{inst.admissions}</span></p>
                  <div className="flex justify-between items-center pt-2 mt-1 border-t border-stone-50">
                    <span className="text-stone-400 font-mono">Contact: {inst.contact}</span>
                    <a href={`tel:${inst.contact}`} className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1 rounded-lg text-[10px] transition-all">
                      Call Campus
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 12.B HOSTELS DIRECTORY ================= */}
      {activeTab === 'Hostels' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Student & Family Hostels</h2>
              <p className="text-xs text-stone-500">Safe, clean, and budget boarding options near LUMHS, MUET, Sindh University, and Qasimabad.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddHostelForm(!showAddHostelForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Add Hostel
              </button>
              
              <select 
                value={hostelTypeFilter} 
                onChange={(e) => setHostelTypeFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700 font-bold"
              >
                <option value="">All Boarders</option>
                <option value="Boys">Boys Only</option>
                <option value="Girls">Girls Only</option>
                <option value="Family">Family Boarding</option>
              </select>
            </div>
          </div>

          {/* Add Hostel Form */}
          {showAddHostelForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Publish New Hostel Accommodation</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Hostel Name (e.g. Shaheen Residency)" value={hostelForm.name} onChange={e => setHostelForm({...hostelForm, name: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={hostelForm.type} onChange={e => setHostelForm({...hostelForm, type: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Boys">Boys Only</option>
                  <option value="Girls">Girls Only</option>
                  <option value="Family">Family Only</option>
                </select>
                <input type="text" placeholder="Rent (e.g. PKR 12,000 / month)" value={hostelForm.rent} onChange={e => setHostelForm({...hostelForm, rent: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Area Location (e.g. Saddar near LUMHS)" value={hostelForm.location} onChange={e => setHostelForm({...hostelForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Contact Mobile (+92...)" value={hostelForm.contact} onChange={e => setHostelForm({...hostelForm, contact: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Image URL (optional)" value={hostelForm.image} onChange={e => setHostelForm({...hostelForm, image: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Facilities (comma separated, e.g. Wi-Fi, Food, Security)" value={hostelForm.facilities} className="bg-white border p-2 rounded-lg col-span-1 sm:col-span-2" onChange={e => setHostelForm({...hostelForm, facilities: e.target.value})} />
              </div>
              <button 
                onClick={() => {
                  if(!hostelForm.name) return;
                  const newHostel = {
                    id: `hostel-${Date.now()}`,
                    name: hostelForm.name,
                    type: hostelForm.type,
                    rent: hostelForm.rent || 'Contact Owner',
                    facilities: hostelForm.facilities.split(',').map(s => s.trim()).filter(Boolean),
                    image: hostelForm.image || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80',
                    location: hostelForm.location,
                    contact: hostelForm.contact
                  };
                  setLocalHostels(prev => [newHostel, ...prev]);
                  setShowAddHostelForm(false);
                  setHostelForm({ name: '', type: 'Boys', rent: '', facilities: '', location: '', contact: '', image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80' });
                  showNotification('Hostel listing published successfully!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Hostel Ad
              </button>
            </motion.div>
          )}

          {/* Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...localHostels, ...filteredHostels].filter(h => !hostelTypeFilter || h.type === hostelTypeFilter).map((hst) => (
              <div key={hst.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col sm:flex-row">
                <img src={hst.image} alt={hst.name} className="w-full sm:w-40 h-44 object-cover shrink-0" />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border uppercase ${hst.type === 'Girls' ? 'bg-pink-50 text-pink-700 border-pink-200' : hst.type === 'Boys' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>
                        {hst.type}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-stone-900 mt-2">{hst.name}</h3>
                    <p className="text-[11px] text-stone-500 font-semibold mt-0.5">📍 {hst.location}</p>
                    
                    <div className="flex flex-wrap gap-1 mt-3">
                      {hst.facilities.map((fac: string, idx: number) => (
                        <span key={idx} className="bg-stone-100 text-stone-600 text-[9px] px-1.5 py-0.5 rounded border border-stone-200">
                          {fac}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-stone-100 pt-3 mt-3 text-xs">
                    <div>
                      <p className="text-[9px] text-stone-400 font-bold uppercase tracking-wider">Monthly Rent</p>
                      <p className="font-extrabold text-stone-900 text-[11px]">{hst.rent}</p>
                    </div>
                    <a href={`tel:${hst.contact}`} className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-[10px] transition-all">
                      Book Room
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 12.C EVENTS CALENDAR ================= */}
      {activeTab === 'Events' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Hyderabad Events & Expos</h2>
              <p className="text-xs text-stone-500">Upcoming festivals, tech conferences, university summits, and cultural shows in Hyderabad.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddEventForm(!showAddEventForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Post Event
              </button>
              
              <select 
                value={eventTypeFilter} 
                onChange={(e) => setEventTypeFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700 font-bold"
              >
                <option value="">All Categories</option>
                <option value="Seminar">Seminar</option>
                <option value="Sports">Sports</option>
                <option value="Exhibition">Exhibition</option>
                <option value="Concert">Concert</option>
                <option value="University">University</option>
                <option value="Wedding Expo">Wedding Expo</option>
              </select>
            </div>
          </div>

          {/* Add Event Form */}
          {showAddEventForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Submit New Community or Business Event</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Event Title" value={eventForm.title} onChange={e => setEventForm({...eventForm, title: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={eventForm.type} onChange={e => setEventForm({...eventForm, type: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Free">Free Ticket</option>
                  <option value="Paid">Paid Ticketed Entry</option>
                </select>
                <select value={eventForm.category} onChange={e => setEventForm({...eventForm, category: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Seminar">Seminar</option>
                  <option value="Sports">Sports</option>
                  <option value="Exhibition">Exhibition</option>
                  <option value="Concert">Concert</option>
                  <option value="University">University</option>
                  <option value="Wedding Expo">Wedding Expo</option>
                </select>
                <input type="date" placeholder="Date" value={eventForm.date} onChange={e => setEventForm({...eventForm, date: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Timings (e.g. 5 PM - 10 PM)" value={eventForm.time} onChange={e => setEventForm({...eventForm, time: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Venue Location (e.g. Rani Bagh Open Air)" value={eventForm.location} onChange={e => setEventForm({...eventForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Organizer Name" value={eventForm.organizer} onChange={e => setEventForm({...eventForm, organizer: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Contact Mobile/Inquiries" value={eventForm.contact} onChange={e => setEventForm({...eventForm, contact: e.target.value})} className="bg-white border p-2 rounded-lg" />
              </div>
              <textarea placeholder="Event details and agenda..." rows={3} value={eventForm.description} onChange={e => setEventForm({...eventForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!eventForm.title) return;
                  onAddEvent(eventForm);
                  setShowAddEventForm(false);
                  setEventForm({ title: '', type: 'Free', category: 'Seminar', date: '', time: '', location: '', organizer: '', contact: '', description: '' });
                  showNotification('Event has been successfully scheduled on the Hyderabad Hub calendar!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Public Event
              </button>
            </motion.div>
          )}

          {/* Events Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.filter(e => !eventTypeFilter || e.category === eventTypeFilter).map((evt) => (
              <div key={evt.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between">
                <div className="p-5 space-y-4">
                  {/* Calendar Sheet Style Date Header */}
                  <div className="flex items-center gap-4">
                    <div className="bg-amber-500 text-stone-950 font-extrabold rounded-2xl w-14 h-14 flex flex-col items-center justify-center border border-amber-400 shrink-0 shadow-xs">
                      <span className="text-[10px] uppercase tracking-wider leading-none">Aug/Sep</span>
                      <span className="text-xl leading-none mt-1">{evt.date.split('-')[2] || '12'}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded border uppercase ${evt.type === 'Free' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
                          {evt.type} ENTRY
                        </span>
                        <span className="bg-stone-100 text-stone-600 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">{evt.category}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-stone-900 mt-1 leading-snug">{evt.title}</h3>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">{evt.description}</p>
                </div>

                <div className="bg-stone-50 border-t border-stone-150 p-4 space-y-2 text-xs text-stone-600">
                  <p className="font-semibold">🕒 **Schedule**: {evt.time} • {evt.date}</p>
                  <p className="font-semibold">📍 **Venue**: {evt.location}</p>
                  <p className="font-semibold">🏷️ **Organizer**: {evt.organizer}</p>
                  <div className="flex justify-between items-center pt-2 mt-2 border-t border-stone-200/60">
                    <span className="text-stone-400 font-mono">Inquiry: {evt.contact}</span>
                    <a href={`tel:${evt.contact}`} className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-[10px] transition-all">
                      Contact Organizer
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 12.D DEALS & VOUCHERS ================= */}
      {activeTab === 'Deals' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Local Deals & Coupons</h2>
              <p className="text-xs text-stone-500">Save money with hyper-local promotional coupons from restaurants, stores, and service outlets in Hyderabad.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddDealForm(!showAddDealForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Publish Voucher
              </button>
              
              <select 
                value={dealCategoryFilter} 
                onChange={(e) => setDealCategoryFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700 font-bold"
              >
                <option value="">All Categories</option>
                <option value="Restaurants">Restaurants</option>
                <option value="Clothing">Clothing</option>
                <option value="Electronics">Electronics</option>
                <option value="Medical">Medical</option>
                <option value="Super Markets">Super Markets</option>
                <option value="Education">Education</option>
              </select>
            </div>
          </div>

          {/* Add Voucher Form */}
          {showAddDealForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Submit New Promotional Deal / Coupon Code</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Business Name (e.g. Bombay Bakery)" value={dealForm.businessName} onChange={e => setDealForm({...dealForm, businessName: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Deal Title (e.g. Flat 15% Off Cakes)" value={dealForm.title} onChange={e => setDealForm({...dealForm, title: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Discount Value (e.g. 15% OFF)" value={dealForm.discount} onChange={e => setDealForm({...dealForm, discount: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={dealForm.category} onChange={e => setDealForm({...dealForm, category: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Restaurants">Restaurants</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Medical">Medical</option>
                  <option value="Super Markets">Super Markets</option>
                  <option value="Education">Education</option>
                </select>
                <input type="text" placeholder="Promo / Coupon Code (e.g. BOMBAY15)" value={dealForm.couponCode} onChange={e => setDealForm({...dealForm, couponCode: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="date" placeholder="Expiry Date" value={dealForm.expiryDate} onChange={e => setDealForm({...dealForm, expiryDate: e.target.value})} className="bg-white border p-2 rounded-lg" />
              </div>
              <textarea placeholder="Deal conditions and terms of use..." rows={3} value={dealForm.description} onChange={e => setDealForm({...dealForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!dealForm.businessName || !dealForm.title) return;
                  const newOfferObj = {
                    id: `offer-${Date.now()}`,
                    businessName: dealForm.businessName,
                    title: dealForm.title,
                    discount: dealForm.discount || 'Special Discount',
                    category: dealForm.category,
                    couponCode: dealForm.couponCode || 'HYDHUB',
                    expiryDate: dealForm.expiryDate || '2026-12-31',
                    description: dealForm.description
                  };
                  setLocalOffers(prev => [newOfferObj, ...prev]);
                  setShowAddDealForm(false);
                  setDealForm({ businessName: '', title: '', discount: '', category: 'Restaurants', couponCode: '', expiryDate: '', description: '' });
                  showNotification('Voucher has been published to the active deals portal!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Coupon Deal
              </button>
            </motion.div>
          )}

          {/* Coupon Listings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[...localOffers, ...filteredOffers].filter(o => !dealCategoryFilter || o.category === dealCategoryFilter).map((off) => (
              <div key={off.id} className="relative bg-amber-50/40 border-2 border-dashed border-amber-300 rounded-3xl p-6 flex flex-col justify-between overflow-hidden hover:shadow-md transition-all">
                {/* Decorative scissors and dash border cut effect */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-stone-50 border-b border-l border-stone-200 rounded-bl-full" />
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-amber-800">{off.businessName}</span>
                    <span className="bg-amber-600 text-stone-950 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-amber-500">
                      {off.discount}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-stone-900 leading-snug">{off.title}</h3>
                    <p className="text-xs text-stone-600 mt-1.5 leading-relaxed font-medium">{off.description}</p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-stone-250 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[11px] font-bold text-stone-500">
                    <span>Category: {off.category}</span>
                    <span className="text-red-600">Expires: {off.expiryDate}</span>
                  </div>

                  <div className="flex items-center justify-between bg-white border border-stone-200 rounded-2xl p-2 pl-3">
                    <code className="font-mono text-sm font-extrabold text-stone-900 tracking-wider uppercase">{off.couponCode}</code>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(off.couponCode);
                        setCopiedOfferId(off.id);
                        setTimeout(() => setCopiedOfferId(null), 2000);
                      }}
                      className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-4 py-1.5 rounded-xl text-xs transition-all shrink-0"
                    >
                      {copiedOfferId === off.id ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 12.E PRAYER TIMETABLE ================= */}
      {activeTab === 'Prayer Times' && (
        <div className="space-y-6">
          <div className="border-b border-stone-200 pb-4">
            <h2 className="text-xl font-extrabold text-stone-950">Hyderabad Prayer Timings & Islamic Calendar</h2>
            <p className="text-xs text-stone-500">Accurate daily prayer timings, Islamic date, and congregational jamat listings for Hyderabad, Sindh.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Islamic Date Card */}
            <div className="bg-stone-900 text-white rounded-3xl p-6 flex flex-col justify-between space-y-4">
              <div>
                <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full">
                  Sindh Islamic Circle
                </span>
                <h3 className="text-2xl font-black mt-4 font-sans text-amber-400">
                  {prayerTimes?.islamicDate || 'Safar 5, 1448 AH'}
                </h3>
                <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                  Calculated based on local sighting and coordinates (Hyderabad, Sindh, Pakistan). Jamaat times might vary slightly by sector.
                </p>
              </div>

              <div className="border-t border-stone-800 pt-4 text-xs space-y-1.5 text-stone-300">
                <p>📍 Location: **25.3960° N, 68.3578° E**</p>
                <p>📅 Solar Date: **{prayerTimes?.date || 'July 20, 2026'}**</p>
                <p>⚡ Time Zone: **GMT+5 (PKT)**</p>
              </div>
            </div>

            {/* Timetable Dashboard */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 md:col-span-2 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">Today's Congregational Timings</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: 'Fajr', time: prayerTimes?.fajr || '04:18 AM', icon: '🌅' },
                  { name: 'Sunrise', time: prayerTimes?.sunrise || '05:42 AM', icon: '☀️' },
                  { name: 'Dhuhr', time: prayerTimes?.dhuhr || '12:35 PM', icon: '🌤️' },
                  { name: 'Asr', time: prayerTimes?.asr || '05:12 PM', icon: '⛅' },
                  { name: 'Maghrib', time: prayerTimes?.maghrib || '07:22 PM', icon: '🌇' },
                  { name: 'Isha', time: prayerTimes?.isha || '08:46 PM', icon: '🌃' }
                ].map((pr) => (
                  <div key={pr.name} className={`border rounded-2xl p-4 text-center transition-all ${pr.name === 'Maghrib' ? 'bg-amber-50 border-amber-300 ring-1 ring-amber-300' : 'bg-stone-50/50 border-stone-200 hover:bg-stone-50'}`}>
                    <span className="text-xl">{pr.icon}</span>
                    <p className="text-xs font-extrabold text-stone-900 mt-1">{pr.name}</p>
                    <p className="text-sm font-black text-amber-800 mt-0.5">{pr.time}</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-stone-700 leading-normal flex gap-2">
                <span className="text-base">📢</span>
                <p>**Alert**: Friday congregational Jumu'ah sermons across major mosques of Latifabad, Qasimabad and Saddar generally commence between **01:15 PM and 01:45 PM**.</p>
              </div>
            </div>
          </div>

          {/* Historical Mosques List */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-stone-950">Verified Major Congregational Mosques</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: 'Jamia Masjid Cantonment', location: 'Saddar Cantonment Road', capacity: '3,000+ worshippers', timing: 'Jumu\'ah 01:30 PM' },
                { name: 'Ghausia Masjid Qasimabad', location: 'Main Qasimabad Chowk', capacity: '1,500+ worshippers', timing: 'Jumu\'ah 01:15 PM' },
                { name: 'Masjid-e-Ali Latifabad Unit 6', location: 'Unit 6 Near Citizen Club', capacity: '2,000+ worshippers', timing: 'Jumu\'ah 01:30 PM' }
              ].map((mosque, idx) => (
                <div key={idx} className="bg-white border border-stone-200 rounded-2xl p-4 hover:shadow-sm transition-all space-y-1">
                  <h4 className="text-xs font-bold text-stone-900">{mosque.name}</h4>
                  <p className="text-[11px] text-stone-500 font-semibold">📍 Location: {mosque.location}</p>
                  <p className="text-[11px] text-stone-600">👥 Capacity: {mosque.capacity}</p>
                  <p className="text-[11px] text-amber-800 font-bold">📅 Jumu'ah Schedule: {mosque.timing}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= 12.F WEATHER STATION ================= */}
      {activeTab === 'Weather' && (
        <div className="space-y-6">
          <div className="border-b border-stone-200 pb-4">
            <h2 className="text-xl font-extrabold text-stone-950">Hyderabad Hyperlocal Weather & Climate</h2>
            <p className="text-xs text-stone-500">Live climate reports, air quality indexes, wind speed, and summer advisories for Hyderabad, Sindh.</p>
          </div>

          {/* Bento Style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Main Temp Card */}
            <div className="bg-amber-100 border border-amber-300 rounded-3xl p-6 flex flex-col justify-between space-y-6">
              <div>
                <span className="bg-amber-600 text-stone-950 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-amber-500 uppercase tracking-wider">
                  Live station
                </span>
                <div className="flex items-center gap-4 mt-6">
                  <span className="text-5xl">☀️</span>
                  <div>
                    <p className="text-5xl font-black text-stone-950 tracking-tight">
                      {weather?.temp || '38'}°C
                    </p>
                    <p className="text-xs font-extrabold text-amber-900 mt-1 uppercase tracking-wider">
                      {weather?.condition || 'Extremely Hot / Sunny'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-amber-200 pt-4 text-xs font-semibold text-stone-700 space-y-1">
                <p>💨 Wind: **{weather?.windSpeed || '18 km/h'}** From Arab Sea</p>
                <p>💦 Humidity: **{weather?.humidity || '45%'}** (Coastal breeze)</p>
                <p>☔ Precipitation: **{weather?.rainChance || '5%'}**</p>
              </div>
            </div>

            {/* AQI & Comfort Index */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Environment Indicators</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-black text-emerald-800">
                    {weather?.aqi || '65'}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                    Moderate AQI
                  </span>
                </div>
                <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                  Air quality is acceptable for most citizens. Slight sensitivity might occur for people with asthma or lung conditions near highways.
                </p>
              </div>

              <div className="bg-stone-50 rounded-2xl p-3 border border-stone-200 text-[11px] font-semibold text-stone-600">
                🌱 **Eco Tip**: Plant Neem trees in your garden block to counter local summer heatwaves and purify air!
              </div>
            </div>

            {/* Summer Heatwave Advisory */}
            <div className="bg-red-50 border border-red-200 rounded-3xl p-6 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-red-800">🌞 Heat Advisory Notice</h3>
                <h4 className="text-sm font-black text-stone-900 mt-3 leading-tight">Peak Afternoon Summer Heat Alert</h4>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  During peak summer months in Hyderabad, temperatures regularly cross 40°C. Residents are strongly advised to limit direct sun exposure between 12:00 PM and 4:00 PM.
                </p>
              </div>

              <div className="text-xs font-bold text-red-800 space-y-1 bg-white/70 border border-red-100 p-2.5 rounded-xl">
                <p>🥤 Stay Hydrated: Drink water & Thadal</p>
                <p>🧢 Wear lightweight caps & shades</p>
                <p>🚰 Keep water bowls outside for birds</p>
              </div>
            </div>
          </div>

          {/* 7-Day Forecast */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-stone-950">7-Day Local Forecast</h3>
            <div className="bg-white border border-stone-250 rounded-2xl overflow-x-auto">
              <div className="min-w-[600px] divide-y divide-stone-100 text-xs text-stone-700">
                <div className="grid grid-cols-4 p-3 bg-stone-50 font-extrabold uppercase tracking-wider text-stone-400 text-[10px]">
                  <span>Day</span>
                  <span>Temperature</span>
                  <span>Condition</span>
                  <span>Recommended Outfit / Activity</span>
                </div>
                
                {(weather?.forecast || [
                  { day: 'Monday', temp: 38, condition: 'Sunny & Hot' },
                  { day: 'Tuesday', temp: 39, condition: 'Sunny' },
                  { day: 'Wednesday', temp: 37, condition: 'Intermittent Clouds' },
                  { day: 'Thursday', temp: 36, condition: 'Partly Cloudy' },
                  { day: 'Friday', temp: 35, condition: 'Windy Coastal Breeze' },
                  { day: 'Saturday', temp: 36, condition: 'Sunny' },
                  { day: 'Sunday', temp: 37, condition: 'Clear Sky' }
                ]).map((fc, idx) => (
                  <div key={idx} className="grid grid-cols-4 p-3 items-center hover:bg-stone-50">
                    <span className="font-extrabold text-stone-900">{fc.day}</span>
                    <span className="font-bold text-amber-800">{fc.temp}°C</span>
                    <span>{fc.condition}</span>
                    <span className="text-[11px] text-stone-500 font-medium">
                      {fc.temp >= 38 ? 'Loose cotton dress, indoor activity' : 'Perfect for late-evening walk at Bypass'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 12.G TRAFFIC UPDATES ================= */}
      {activeTab === 'Traffic' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Live Traffic Alerts & Road Status</h2>
              <p className="text-xs text-stone-500">Local construction advisories, bypass congestion, and blockades reported by citizens of Hyderabad.</p>
            </div>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all self-start sm:self-auto"
            >
              <AlertTriangle size={14} /> Report Incident
            </button>
          </div>

          {/* Report Traffic Incident Form */}
          {showAddForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">Report Live Traffic Congestion or Hazard</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Location Name (e.g. Wadhu Wah Crossing)" value={jobForm.location} onChange={e => setJobForm({...jobForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select 
                  onChange={e => setJobForm({...jobForm, type: e.target.value as any})}
                  className="bg-white border p-2 rounded-lg"
                >
                  <option value="Alert">Traffic Jam / Congestion</option>
                  <option value="Construction">Road Construction</option>
                  <option value="Road Closure">Road Blocked</option>
                  <option value="Accident">Accident Blockage</option>
                </select>
                <input type="text" placeholder="Suggested Alternate Route (e.g. Bypass road)" value={jobForm.applyLink} onChange={e => setJobForm({...jobForm, applyLink: e.target.value})} className="bg-white border p-2 rounded-lg sm:col-span-2" />
              </div>
              <textarea placeholder="Briefly describe the block, severity and lane status..." rows={2} value={jobForm.description} onChange={e => setJobForm({...jobForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!jobForm.location || !jobForm.description) return;
                  onAddTrafficAlert({
                    type: (jobForm.type || 'Alert') as any,
                    location: jobForm.location,
                    description: jobForm.description,
                    suggestedRoute: jobForm.applyLink || 'Follow primary lanes'
                  });
                  setShowAddForm(false);
                  setJobForm({ title: '', company: '', type: 'Private' as any, category: 'Technology', location: '', salary: '', experience: '', education: '', description: '', whatsappApply: '', applyLink: '' });
                  showNotification('Thank you! Your traffic report has been broadcasted to all citizens.');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Broadcast Incident Alert
              </button>
            </motion.div>
          )}

          {/* Traffic Advisories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-stone-200 rounded-3xl p-5 md:col-span-2 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Current Active Reports</h3>
              <div className="space-y-4">
                {traffic.map((alert) => (
                  <div key={alert.id} className="border border-stone-150 rounded-2xl p-4 flex gap-3 hover:bg-stone-50/50 transition-all">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-extrabold text-sm ${alert.type === 'Road Closure' ? 'bg-red-50 text-red-800' : alert.type === 'Construction' ? 'bg-amber-50 text-amber-800' : 'bg-orange-50 text-orange-800'}`}>
                      ⚠️
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="font-extrabold text-stone-900 text-xs leading-none">{alert.location}</span>
                        <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${alert.type === 'Road Closure' ? 'bg-red-50 text-red-700 border-red-200' : alert.type === 'Construction' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                          {alert.type}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 font-medium">{alert.description}</p>
                      <p className="text-[10px] text-stone-500 font-bold pt-1">🛣️ Suggested Alternate: <span className="text-amber-800">{alert.suggestedRoute}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Major Traffic Bottlenecks */}
            <div className="bg-white border border-stone-250 rounded-3xl p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Regular Bottlenecks to Avoid</h3>
              
              <div className="space-y-3 text-xs">
                {[
                  { spot: 'Wadhu Wah Junction', issue: 'Dense peak hour commute between Qasimabad & Latifabad', time: '08:00 AM - 10:00 AM' },
                  { spot: 'Poonam Square Chowk', issue: 'Narrow commercial corridor, parking double-laning', time: '06:00 PM - 09:30 PM' },
                  { spot: 'Latifabad Unit 7 Market Road', issue: 'High pedestrian rush, shoppers, rickshaws', time: '07:00 PM - 10:00 PM' }
                ].map((bot, idx) => (
                  <div key={idx} className="bg-stone-50 p-3 rounded-xl border border-stone-150">
                    <p className="font-extrabold text-stone-900">{bot.spot}</p>
                    <p className="text-stone-500 text-[11px] mt-0.5 leading-tight">{bot.issue}</p>
                    <span className="inline-block mt-2 text-[9px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-1.5 rounded uppercase">
                      ⏱️ Heavy: {bot.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 12.H CLASSIFIEDS MARKETPLACE ================= */}
      {activeTab === 'Marketplace' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-950">Hyderabad Local Classifieds Marketplace</h2>
              <p className="text-xs text-stone-500">Buy and sell authentic Sindhi Ajrak, Hala Pottery, electronics, and household goods within the city.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAddMarketForm(!showAddMarketForm)}
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-all"
              >
                <Plus size={14} /> Sell Something
              </button>
              
              <select 
                value={marketCategoryFilter} 
                onChange={(e) => setMarketCategoryFilter(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs text-stone-700 font-bold"
              >
                <option value="">All Categories</option>
                <option value="Hala Pottery">Hala Pottery</option>
                <option value="Ajrak & Traditional Clothing">Traditional Clothing</option>
                <option value="Electronics">Electronics</option>
                <option value="Vehicles">Vehicles</option>
                <option value="Books & Education">Books & Education</option>
                <option value="Other">Other Items</option>
              </select>
            </div>
          </div>

          {/* Add Classified Item Form */}
          {showAddMarketForm && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600">List Your Item for Sale</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input type="text" placeholder="Item Title (e.g. Original Hala clay vase)" value={marketForm.title} onChange={e => setMarketForm({...marketForm, title: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={marketForm.category} onChange={e => setMarketForm({...marketForm, category: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Hala Pottery">Hala Pottery</option>
                  <option value="Ajrak & Traditional Clothing">Ajrak & Traditional Clothing</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Vehicles">Vehicles</option>
                  <option value="Books & Education">Books & Education</option>
                  <option value="Other">Other Items</option>
                </select>
                <input type="text" placeholder="Price (e.g. PKR 1,500)" value={marketForm.price} onChange={e => setMarketForm({...marketForm, price: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <select value={marketForm.condition} onChange={e => setMarketForm({...marketForm, condition: e.target.value as any})} className="bg-white border p-2 rounded-lg">
                  <option value="Brand New">Brand New</option>
                  <option value="New with Tags">New with Tags</option>
                  <option value="Like New">Like New</option>
                  <option value="Good Condition">Good Condition</option>
                  <option value="Used">Used</option>
                </select>
                <input type="text" placeholder="Location (e.g. Saddar Bazaar, Hyderabad)" value={marketForm.location} onChange={e => setMarketForm({...marketForm, location: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Contact WhatsApp / Phone" value={marketForm.contact} onChange={e => setMarketForm({...marketForm, contact: e.target.value})} className="bg-white border p-2 rounded-lg" />
                <input type="text" placeholder="Image URL (optional)" value={marketForm.image} onChange={e => setMarketForm({...marketForm, image: e.target.value})} className="bg-white border p-2 rounded-lg sm:col-span-2" />
              </div>
              <textarea placeholder="Describe your item, warranty, delivery terms..." rows={3} value={marketForm.description} onChange={e => setMarketForm({...marketForm, description: e.target.value})} className="w-full text-xs bg-white border p-2 rounded-lg"></textarea>
              <button 
                onClick={() => {
                  if(!marketForm.title || !marketForm.price) return;
                  const newMarketItem = {
                    id: `market-${Date.now()}`,
                    title: marketForm.title,
                    category: marketForm.category,
                    price: marketForm.price,
                    condition: marketForm.condition,
                    location: marketForm.location,
                    contact: marketForm.contact,
                    image: marketForm.image || 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=400&q=80',
                    description: marketForm.description
                  };
                  setMarketplaceItems(prev => [newMarketItem, ...prev]);
                  setShowAddMarketForm(false);
                  setMarketForm({ title: '', category: 'Hala Pottery', price: '', condition: 'Brand New', location: '', contact: '', image: '', description: '' });
                  showNotification('Your classified item has been published in the Hyderabad marketplace!');
                }}
                className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                List Item for Sale
              </button>
            </motion.div>
          )}

          {/* Classified Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketplaceItems.filter(item => 
              (!marketCategoryFilter || item.category === marketCategoryFilter) &&
              (matchesSearch(item.title) || matchesSearch(item.description) || matchesSearch(item.category))
            ).map((item) => (
              <div key={item.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="relative h-44 bg-stone-100">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-stone-900/80 backdrop-blur-xs text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                      {item.condition}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 uppercase">
                        {item.category}
                      </span>
                      <p className="font-extrabold text-stone-900 text-sm">{item.price}</p>
                    </div>

                    <h3 className="text-xs font-bold text-stone-900 line-clamp-2 leading-snug">{item.title}</h3>
                    <p className="text-[11px] text-stone-500 line-clamp-3 leading-relaxed mt-1">{item.description}</p>
                  </div>
                </div>

                <div className="p-4 border-t border-stone-100 bg-stone-50/50 flex flex-col gap-1.5 text-[11px] text-stone-600 font-semibold">
                  <p>📍 Location: <span className="text-stone-850">{item.location}</span></p>
                  <div className="flex justify-between items-center pt-2 border-t border-stone-100/50 mt-1">
                    <span className="text-stone-400 font-mono">Dial Seller: {item.contact}</span>
                    <a href={`tel:${item.contact}`} className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-3 py-1.5 rounded-xl text-[9px] transition-all">
                      Call Seller
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 13. USER DASHBOARD ================= */}
      {activeTab === 'User Dashboard' && (
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
            <div className="w-12 h-12 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-lg border border-amber-400">
              U
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-950">Resident Companion Panel</h2>
              <p className="text-xs text-stone-500">Manage bookmarks, local applications, and view registered volunteer profiles.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Bookmarked items */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase">My Saved Listings</h3>
              <div className="space-y-3">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-150 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-stone-850">Bombay Bakery Cakes</h4>
                    <p className="text-[10px] text-stone-400">Saddar Cantonment Bazaar</p>
                  </div>
                  <button onClick={() => setActiveTab('Businesses')} className="text-amber-700 hover:underline">View</button>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-150 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-stone-850">Senior Medical Officer Job</h4>
                    <p className="text-[10px] text-stone-400">Rajputana Hospital Latifabad</p>
                  </div>
                  <button onClick={() => setActiveTab('Jobs')} className="text-amber-700 hover:underline">View</button>
                </div>
              </div>
            </div>

            {/* Profile Settings */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase">My Quick Preferences</h3>
              <div className="space-y-3 text-xs text-stone-700">
                <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded-lg">
                  <span>Push News Circular Alerts</span>
                  <span className="font-semibold text-emerald-700">Enabled</span>
                </div>
                <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded-lg">
                  <span>Hesco Load Shedding Notifications</span>
                  <span className="font-semibold text-emerald-700">Enabled</span>
                </div>
                <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded-lg">
                  <span>Primary Living Sector</span>
                  <span className="font-semibold text-stone-600">Qasimabad, Hyd</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ================= 14. BUSINESS DASHBOARD ================= */}
      {activeTab === 'Business Dashboard' && (
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
            <div className="w-12 h-12 rounded-full bg-stone-900 text-amber-500 flex items-center justify-center font-bold text-lg border border-stone-800">
              B
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-950">Local Business Center</h2>
              <p className="text-xs text-stone-500">Manage premium profile leads, submit discount codes, and track customer rating analytics.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-stone-50 border p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-stone-400 uppercase">Lead Views</p>
              <p className="text-2xl font-black text-stone-900 mt-1">4,820</p>
              <span className="text-[9px] text-emerald-700 font-semibold">+12% this week</span>
            </div>
            <div className="bg-stone-50 border p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-stone-400 uppercase">WhatsApp Clicks</p>
              <p className="text-2xl font-black text-stone-900 mt-1">391</p>
              <span className="text-[9px] text-emerald-700 font-semibold">+8% this week</span>
            </div>
            <div className="bg-stone-50 border p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-stone-400 uppercase">Reviews Score</p>
              <p className="text-2xl font-black text-stone-900 mt-1">4.9 / 5.0</p>
              <span className="text-[9px] text-amber-600 font-semibold">Top Rated Status</span>
            </div>
          </div>

          {/* Business actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase">Active Offers Published</h3>
              <div className="space-y-2">
                {offers.slice(0, 2).map((off) => (
                  <div key={off.id} className="p-3 bg-amber-50/70 border border-amber-100 rounded-xl text-xs">
                    <div className="flex justify-between items-center font-bold text-stone-850">
                      <span>{off.title}</span>
                      <span className="text-amber-800">{off.couponCode}</span>
                    </div>
                    <p className="text-[10px] text-stone-500 mt-1">{off.description}</p>
                    <span className="text-[9px] text-red-500 font-semibold mt-1 block">Expires: {off.expiryDate}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase">Lead Management</h3>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-150">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-stone-800">Sania Memon</span>
                    <span className="text-[10px] text-stone-400 font-mono">10 min ago</span>
                  </div>
                  <p className="text-stone-600 mt-1">"Is the Macaroon cake available today for pickup?"</p>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-150">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-stone-800">Faraz Ghouri</span>
                    <span className="text-[10px] text-stone-400 font-mono">1 hour ago</span>
                  </div>
                  <p className="text-stone-600 mt-1">"Wanted to book corporate event lunch. Please call back."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 14.5 MODERATOR DASHBOARD ================= */}
      {activeTab === 'Moderator Dashboard' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-lg border border-amber-400">
                M
              </div>
              <div>
                <h2 className="text-lg font-bold text-stone-950">Community Moderator Dashboard</h2>
                <p className="text-xs text-stone-500">Monitor reports, validate listings, verify credentials, and maintain civil conversations in Hyderabad Hub.</p>
              </div>
            </div>
            {/* Active Queue indicator */}
            <div className="bg-orange-50 border border-orange-200 text-[10px] text-orange-800 font-extrabold px-3 py-1.5 rounded-xl uppercase tracking-wider">
              {moderationItems.length} Pending Tasks
            </div>
          </div>

          {/* Quick status cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-stone-50 border p-4 rounded-2xl">
              <p className="text-[10px] font-black text-stone-400 uppercase">Trust Score</p>
              <p className="text-xl font-black text-stone-900 mt-1">99.2%</p>
              <span className="text-[9px] text-stone-500 font-semibold">City average</span>
            </div>
            <div className="bg-stone-50 border p-4 rounded-2xl">
              <p className="text-[10px] font-black text-stone-400 uppercase">Response SLA</p>
              <p className="text-xl font-black text-stone-900 mt-1">12 minutes</p>
              <span className="text-[9px] text-emerald-700 font-semibold">Excellent queue clearance</span>
            </div>
            <div className="bg-stone-50 border p-4 rounded-2xl">
              <p className="text-[10px] font-black text-stone-400 uppercase">Verified Badges</p>
              <p className="text-xl font-black text-stone-900 mt-1">284 Businesses</p>
              <span className="text-[9px] text-amber-700 font-semibold">14 pending verify</span>
            </div>
          </div>

          {/* Moderation Queue */}
          <div className="bg-white border border-stone-200 rounded-3xl p-5 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="text-xs font-black tracking-widest text-stone-400 uppercase">Current Flagged Queue</h3>
              <span className="text-[9.5px] font-bold text-stone-400">Action logged to central RBAC database</span>
            </div>

            <div className="space-y-4">
              {moderationItems.length === 0 ? (
                <div className="p-8 text-center space-y-2">
                  <span className="text-3xl">🎉</span>
                  <h4 className="font-bold text-stone-900 text-sm">Clear Horizon!</h4>
                  <p className="text-xs text-stone-400 max-w-xs mx-auto">There are no pending review, listing, or forum flags in the moderator queue.</p>
                </div>
              ) : (
                moderationItems.map((item) => (
                  <div key={item.id} className="bg-stone-50/50 hover:bg-stone-50 p-4 rounded-2xl border border-stone-150 flex flex-col md:flex-row justify-between gap-4 transition-all">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${
                          item.type === 'Review Report' 
                            ? 'bg-rose-50 text-rose-800 border-rose-200'
                            : item.type === 'Community Flag'
                            ? 'bg-orange-50 text-orange-800 border-orange-200'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}>
                          {item.type}
                        </span>
                        <span className="text-[10px] font-mono text-stone-400">Flagged by {item.reportedBy}</span>
                      </div>
                      <h4 className="text-xs font-bold text-stone-900">Target Section: <span className="text-stone-600">{item.target}</span></h4>
                      <p className="text-xs text-stone-500 font-semibold mt-1">Reason: <span className="text-stone-850 font-bold">{item.reason}</span></p>
                      <div className="bg-white p-3 rounded-xl border text-xs text-stone-700 italic font-medium mt-2 leading-relaxed">
                        {item.content}
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col justify-end gap-2 shrink-0 self-end md:self-center">
                      <button
                        onClick={() => {
                          setModerationItems(prev => prev.filter(m => m.id !== item.id));
                          // Add audit trail log
                          const newLog = {
                            id: `log-${Date.now()}`,
                            user: 'Ali Memon',
                            role: 'Moderator',
                            action: `Approved & Cleared item: ${item.target}`,
                            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                            target: item.target,
                            ip: '192.168.1.5'
                          };
                          setActivityLogs(prev => [newLog, ...prev]);
                          showNotification(`Cleared report on ${item.target}. Approved!`);
                        }}
                        className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold px-3 py-1.5 rounded-xl text-[10px] transition-all cursor-pointer"
                      >
                        Approve & Clear
                      </button>
                      <button
                        onClick={() => {
                          setModerationItems(prev => prev.filter(m => m.id !== item.id));
                          // Add audit trail log
                          const newLog = {
                            id: `log-${Date.now()}`,
                            user: 'Ali Memon',
                            role: 'Moderator',
                            action: `Flagged & Restricted item: ${item.target}`,
                            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                            target: item.target,
                            ip: '192.168.1.5'
                          };
                          setActivityLogs(prev => [newLog, ...prev]);
                          showNotification(`Flagged item on ${item.target} as restricted.`);
                        }}
                        className="bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold px-3 py-1.5 rounded-xl text-[10px] transition-all cursor-pointer"
                      >
                        Flag & Restrict
                      </button>
                      <button
                        onClick={() => {
                          setModerationItems(prev => prev.filter(m => m.id !== item.id));
                          // Add audit trail log
                          const newLog = {
                            id: `log-${Date.now()}`,
                            user: 'Ali Memon',
                            role: 'Moderator',
                            action: `Permanently deleted reported content of ${item.target}`,
                            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                            target: item.target,
                            ip: '192.168.1.5'
                          };
                          setActivityLogs(prev => [newLog, ...prev]);
                          showNotification(`Permanently deleted reported content of ${item.target}.`);
                        }}
                        className="bg-red-50 hover:bg-red-100 text-red-800 border border-red-200 font-bold px-3 py-1.5 rounded-xl text-[10px] transition-all cursor-pointer"
                      >
                        Delete Content
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= 15. ADMIN PANEL ================= */}
      {activeTab === 'Admin Panel' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="text-red-600 shrink-0" size={32} />
              <div>
                <h2 className="text-lg font-bold text-stone-950">Central Administration Headquarters</h2>
                <p className="text-xs text-stone-500">Manage role-based permissions, monitor audit trails, broadcast bulletins, and review revenue streams.</p>
              </div>
            </div>
            {/* Quick switcher badge */}
            <div className="bg-amber-50 border border-amber-200/60 rounded-xl px-3 py-1.5 flex items-center gap-2 self-start sm:self-center">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase text-amber-900 tracking-wider">Super Control Level</span>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-stone-100 pb-1.5 overflow-x-auto no-scrollbar gap-1">
            {[
              { id: 'overview', label: 'Overview & Monetization', count: null },
              { id: 'rbac', label: 'User Roles & Permissions', count: userAccounts.length },
              { id: 'logs', label: 'System Audit Logs', count: activityLogs.length },
              { id: 'broadcast', label: 'Direct Broadcast Desk', count: null },
            ].map((sub) => (
              <button
                key={sub.id}
                onClick={() => setAdminSubTab(sub.id as any)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  adminSubTab === sub.id
                    ? 'bg-amber-500 text-stone-950 shadow-xs scale-[1.01]'
                    : 'text-stone-550 hover:bg-stone-50 hover:text-stone-850'
                }`}
              >
                {sub.label}
                {sub.count !== null && (
                  <span className={`text-[9px] font-mono font-black px-1.5 py-0.2 rounded-md ${
                    adminSubTab === sub.id ? 'bg-amber-600 text-white' : 'bg-stone-100 text-stone-500'
                  }`}>
                    {sub.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab 1: OVERVIEW & MONETIZATION */}
          {adminSubTab === 'overview' && (
            <div className="space-y-6">
              {/* Quick Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Registered Users', val: userAccounts.length, change: '+18% growth' },
                  { label: 'Verified Listings', val: businesses.length, change: '9 new listings' },
                  { label: 'Pending Moderation', val: moderationItems.length, change: 'Action required' },
                  { label: 'Platform Rev (MTD)', val: `PKR ${adminStats.revenue?.total || '142,500'}`, change: '12 premium subs' }
                ].map((st, idx) => (
                  <div key={idx} className="bg-white border border-stone-200 p-4 rounded-2xl">
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">{st.label}</p>
                    <p className="text-xl font-black text-stone-900 mt-1">{st.val}</p>
                    <span className="text-[9px] text-emerald-700 font-semibold mt-0.5 block">{st.change}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Premium Monetization Ledger */}
                <div className="lg:col-span-2 bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                    <h3 className="text-xs font-extrabold tracking-wider text-stone-800 uppercase">Premium Subs Ledger</h3>
                    <span className="text-[9px] font-mono text-stone-400">Live transaction feed</span>
                  </div>
                  <div>
                    {/* Desktop View */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-stone-150 text-stone-400 font-bold">
                            <th className="pb-2">Merchant Name</th>
                            <th className="pb-2">Plan</th>
                            <th className="pb-2">Amount</th>
                            <th className="pb-2">Date</th>
                            <th className="pb-2 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100 font-medium text-stone-700">
                          {[
                            { name: 'Royal Taj Family Restaurant', plan: 'Quarterly Premium', amount: 'PKR 15,000', date: '2026-07-19', status: 'Settled' },
                            { name: 'Saddar Medical Diagnostics', plan: 'Annual Premium', amount: 'PKR 45,000', date: '2026-07-18', status: 'Settled' },
                            { name: 'Latifabad Boys Hostel', plan: 'Monthly Showcase', amount: 'PKR 5,000', date: '2026-07-15', status: 'Settled' },
                            { name: 'Bombay Bakery (Saddar)', plan: 'Premium Verified', amount: 'PKR 12,000', date: '2026-07-10', status: 'Settled' },
                            { name: 'Citizen Scholars Academy', plan: 'Basic Showcase', amount: 'PKR 4,500', date: '2026-07-08', status: 'Settled' }
                          ].map((tx, idx) => (
                            <tr key={idx} className="hover:bg-stone-50/50">
                              <td className="py-2.5 font-bold text-stone-900">{tx.name}</td>
                              <td className="py-2.5 text-stone-500">{tx.plan}</td>
                              <td className="py-2.5 font-mono text-stone-850">{tx.amount}</td>
                              <td className="py-2.5 text-stone-400 font-mono text-[10px]">{tx.date}</td>
                              <td className="py-2.5 text-right"><span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] px-1.5 py-0.5 rounded-md font-bold">Paid</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="md:hidden space-y-3">
                      {[
                        { name: 'Royal Taj Family Restaurant', plan: 'Quarterly Premium', amount: 'PKR 15,000', date: '2026-07-19', status: 'Settled' },
                        { name: 'Saddar Medical Diagnostics', plan: 'Annual Premium', amount: 'PKR 45,000', date: '2026-07-18', status: 'Settled' },
                        { name: 'Latifabad Boys Hostel', plan: 'Monthly Showcase', amount: 'PKR 5,000', date: '2026-07-15', status: 'Settled' },
                        { name: 'Bombay Bakery (Saddar)', plan: 'Premium Verified', amount: 'PKR 12,000', date: '2026-07-10', status: 'Settled' },
                        { name: 'Citizen Scholars Academy', plan: 'Basic Showcase', amount: 'PKR 4,500', date: '2026-07-08', status: 'Settled' }
                      ].map((tx, idx) => (
                        <div key={idx} className="bg-stone-50 border border-stone-150 p-3.5 rounded-xl space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-bold text-stone-950 text-xs">{tx.name}</p>
                              <p className="text-[10px] text-stone-550 font-medium">{tx.plan}</p>
                            </div>
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] px-1.5 py-0.5 rounded-md font-bold">Paid</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px] font-mono border-t border-stone-100 pt-2 text-stone-400">
                            <span>{tx.date}</span>
                            <span className="font-bold text-stone-850">{tx.amount}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ads placement banner status */}
                <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
                  <h3 className="text-xs font-extrabold tracking-wider text-stone-800 uppercase">Banner Advertising Hub</h3>
                  <div className="space-y-2.5 text-xs">
                    {adminStats.ads?.map((ad: any) => (
                      <div key={ad.id} className="p-3 bg-stone-50 border rounded-xl flex justify-between items-center">
                        <div>
                          <p className="font-bold text-stone-850">{ad.title}</p>
                          <p className="text-[10px] text-stone-400">Section: {ad.position}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-emerald-800">Status: {ad.status}</p>
                          <p className="text-[10px] text-stone-400 font-mono">{ad.impressions} Views</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: USER ROLES & PERMISSIONS */}
          {adminSubTab === 'rbac' && (
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-6">
              <div className="border-b border-stone-100 pb-3">
                <h3 className="text-xs font-extrabold tracking-wider text-stone-800 uppercase">Live RBAC Access Matrix</h3>
                <p className="text-[10px] text-stone-400 mt-1">Directly elevate users, change roles, assign write permissions, and lock access credentials.</p>
              </div>

              <div>
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-stone-150 text-stone-400 font-black">
                        <th className="pb-2">User Details</th>
                        <th className="pb-2">System Role</th>
                        <th className="pb-2">Assigned Permissions</th>
                        <th className="pb-2">Status</th>
                        <th className="pb-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 font-medium text-stone-700">
                      {userAccounts.map((account) => {
                        const allPermissions: Permission[] = [
                          'create_business', 'edit_business', 'delete_business', 'approve_content', 'manage_users', 'manage_settings', 'view_analytics', 'manage_ads'
                        ];
                        return (
                          <tr key={account.id} className="hover:bg-stone-50/50">
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-lg bg-stone-100 flex items-center justify-center font-bold text-stone-700">
                                  {account.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                  <p className="font-bold text-stone-900">{account.name}</p>
                                  <p className="text-[10px] text-stone-400 font-mono">{account.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3">
                              <select
                                value={account.role}
                                onChange={(e) => {
                                  const newRole = e.target.value as UserRole;
                                  // update userAccount role
                                  setUserAccounts(prev => prev.map(u => {
                                    if (u.id === account.id) {
                                      // Auto populate base permissions for simplified admin flow
                                      let perms: Permission[] = [];
                                      if (newRole === 'super_admin' || newRole === 'admin') {
                                        perms = ['create_business', 'edit_business', 'delete_business', 'approve_content', 'manage_users', 'manage_settings', 'view_analytics', 'manage_ads'];
                                      } else if (newRole === 'moderator') {
                                        perms = ['approve_content'];
                                      } else if (newRole === 'business') {
                                        perms = ['create_business', 'edit_business', 'view_analytics'];
                                      }
                                      return { ...u, role: newRole, permissions: perms };
                                    }
                                    return u;
                                  }));
                                  // add log
                                  const newLog: ActivityLog = {
                                    id: `log-${Date.now()}`,
                                    user: 'Muntaha Sheikh',
                                    role: 'Super Admin',
                                    action: `Role updated for user ${account.name}`,
                                    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                                    target: `Role -> ${newRole}`,
                                    ip: '192.168.1.1'
                                  };
                                  setActivityLogs(prev => [newLog, ...prev]);
                                  showNotification(`Security role for ${account.name} updated to ${newRole}`);
                                }}
                                className="bg-stone-50 border border-stone-200 rounded-lg p-1 text-[11px] font-bold text-stone-800 focus:outline-none"
                              >
                                <option value="super_admin">Super Admin</option>
                                <option value="admin">Hub Admin</option>
                                <option value="moderator">Moderator</option>
                                <option value="business">Merchant</option>
                                <option value="user">Resident User</option>
                                <option value="guest">Guest</option>
                              </select>
                            </td>
                            <td className="py-3 max-w-xs">
                              <div className="flex flex-wrap gap-1">
                                {allPermissions.map(p => {
                                  const hasPerm = account.permissions.includes(p);
                                  return (
                                    <button
                                      key={p}
                                      onClick={() => {
                                        setUserAccounts(prev => prev.map(u => {
                                          if (u.id === account.id) {
                                            const nextPerms = hasPerm
                                              ? u.permissions.filter(perm => perm !== p)
                                              : [...u.permissions, p];
                                            return { ...u, permissions: nextPerms };
                                          }
                                          return u;
                                        }));
                                        // add log
                                        const newLog: ActivityLog = {
                                          id: `log-${Date.now()}`,
                                          user: 'Muntaha Sheikh',
                                          role: 'Super Admin',
                                          action: `${hasPerm ? 'Revoked' : 'Granted'} permission "${p}" for ${account.name}`,
                                          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                                          target: account.name,
                                          ip: '192.168.1.1'
                                        };
                                        setActivityLogs(prev => [newLog, ...prev]);
                                        showNotification(`Permissions modified for ${account.name}`);
                                      }}
                                      className={`text-[8px] font-mono px-1.5 py-0.5 rounded border font-semibold uppercase ${
                                        hasPerm
                                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                                          : 'bg-stone-50 text-stone-350 border-stone-200 hover:border-stone-400'
                                      }`}
                                    >
                                      {p.replace('_', ' ')}
                                    </button>
                                  );
                                })}
                              </div>
                            </td>
                            <td className="py-3">
                              <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold ${
                                account.status === 'Active' ? 'text-emerald-700' : 'text-red-700'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${account.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                {account.status}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <button
                                onClick={() => {
                                  const nextStatus = account.status === 'Active' ? 'Suspended' : 'Active';
                                  setUserAccounts(prev => prev.map(u => {
                                    if (u.id === account.id) return { ...u, status: nextStatus };
                                    return u;
                                  }));
                                  // add log
                                  const newLog: ActivityLog = {
                                    id: `log-${Date.now()}`,
                                    user: 'Muntaha Sheikh',
                                    role: 'Super Admin',
                                    action: `User access status changed to ${nextStatus} for ${account.name}`,
                                    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                                    target: account.name,
                                    ip: '192.168.1.1'
                                  };
                                  setActivityLogs(prev => [newLog, ...prev]);
                                  showNotification(`Account status for ${account.name} is now ${nextStatus}`);
                                }}
                                className={`text-[9.5px] font-black px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                                  account.status === 'Active'
                                    ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
                                    : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                }`}
                              >
                                {account.status === 'Active' ? 'Suspend' : 'Activate'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card View */}
                <div className="md:hidden space-y-4">
                  {userAccounts.map((account) => {
                    const allPermissions: Permission[] = [
                      'create_business', 'edit_business', 'delete_business', 'approve_content', 'manage_users', 'manage_settings', 'view_analytics', 'manage_ads'
                    ];
                    return (
                      <div key={account.id} className="bg-stone-50 border border-stone-150 p-4 rounded-2xl space-y-3.5">
                        <div className="flex items-center gap-2.5 justify-between">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-xl bg-stone-200 text-stone-700 flex items-center justify-center font-bold text-xs shrink-0">
                              {account.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-stone-900 text-xs truncate">{account.name}</p>
                              <p className="text-[10px] text-stone-400 font-mono truncate">{account.email}</p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold shrink-0">
                            <span className={`w-1.5 h-1.5 rounded-full ${account.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                            <span className={account.status === 'Active' ? 'text-emerald-700' : 'text-red-700'}>{account.status}</span>
                          </span>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-black uppercase tracking-wider text-stone-400">System Role</label>
                          <select
                            value={account.role}
                            onChange={(e) => {
                              const newRole = e.target.value as UserRole;
                              setUserAccounts(prev => prev.map(u => {
                                if (u.id === account.id) {
                                  let perms: Permission[] = [];
                                  if (newRole === 'super_admin' || newRole === 'admin') {
                                    perms = ['create_business', 'edit_business', 'delete_business', 'approve_content', 'manage_users', 'manage_settings', 'view_analytics', 'manage_ads'];
                                  } else if (newRole === 'moderator') {
                                    perms = ['approve_content'];
                                  } else if (newRole === 'business') {
                                    perms = ['create_business', 'edit_business', 'view_analytics'];
                                  }
                                  return { ...u, role: newRole, permissions: perms };
                                }
                                return u;
                              }));
                              const newLog: ActivityLog = {
                                id: `log-${Date.now()}`,
                                user: 'Muntaha Sheikh',
                                role: 'Super Admin',
                                action: `Role updated for user ${account.name}`,
                                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                                target: `Role -> ${newRole}`,
                                ip: '192.168.1.1'
                              };
                              setActivityLogs(prev => [newLog, ...prev]);
                              showNotification(`Security role for ${account.name} updated to ${newRole}`);
                            }}
                            className="w-full bg-white border border-stone-200 rounded-xl p-2 text-xs font-bold text-stone-800 focus:outline-none"
                          >
                            <option value="super_admin">Super Admin</option>
                            <option value="admin">Hub Admin</option>
                            <option value="moderator">Moderator</option>
                            <option value="business">Merchant</option>
                            <option value="user">Resident User</option>
                            <option value="guest">Guest</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-black uppercase tracking-wider text-stone-400">Permissions Matrix</label>
                          <div className="flex flex-wrap gap-1 bg-white p-2.5 rounded-xl border border-stone-150">
                            {allPermissions.map(p => {
                              const hasPerm = account.permissions.includes(p);
                              return (
                                <button
                                  key={p}
                                  onClick={() => {
                                    setUserAccounts(prev => prev.map(u => {
                                      if (u.id === account.id) {
                                        const nextPerms = hasPerm
                                          ? u.permissions.filter(perm => perm !== p)
                                          : [...u.permissions, p];
                                        return { ...u, permissions: nextPerms };
                                      }
                                      return u;
                                    }));
                                    const newLog: ActivityLog = {
                                      id: `log-${Date.now()}`,
                                      user: 'Muntaha Sheikh',
                                      role: 'Super Admin',
                                      action: `${hasPerm ? 'Revoked' : 'Granted'} permission "${p}" for ${account.name}`,
                                      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                                      target: account.name,
                                      ip: '192.168.1.1'
                                    };
                                    setActivityLogs(prev => [newLog, ...prev]);
                                    showNotification(`Permissions modified for ${account.name}`);
                                  }}
                                  className={`text-[8px] font-mono px-1.5 py-0.5 rounded border font-semibold uppercase ${
                                    hasPerm
                                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                                      : 'bg-stone-50 text-stone-350 border-stone-200 hover:border-stone-400'
                                  }`}
                                >
                                  {p.replace('_', ' ')}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex justify-end pt-2 border-t border-stone-100">
                          <button
                            onClick={() => {
                              const nextStatus = account.status === 'Active' ? 'Suspended' : 'Active';
                              setUserAccounts(prev => prev.map(u => {
                                if (u.id === account.id) return { ...u, status: nextStatus };
                                return u;
                              }));
                              const newLog: ActivityLog = {
                                id: `log-${Date.now()}`,
                                user: 'Muntaha Sheikh',
                                role: 'Super Admin',
                                action: `User access status changed to ${nextStatus} for ${account.name}`,
                                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                                target: account.name,
                                ip: '192.168.1.1'
                              };
                              setActivityLogs(prev => [newLog, ...prev]);
                              showNotification(`Account status for ${account.name} is now ${nextStatus}`);
                            }}
                            className={`w-full text-center font-black py-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                              account.status === 'Active'
                                ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            }`}
                          >
                            {account.status === 'Active' ? 'Suspend Account' : 'Activate Account'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: SYSTEM AUDIT LOGS */}
          {adminSubTab === 'logs' && (
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                <div>
                  <h3 className="text-xs font-extrabold tracking-wider text-stone-800 uppercase">Real-Time Core Audit Logs</h3>
                  <p className="text-[10px] text-stone-400 mt-1">Secured, immutable ledger of all administrative, moderator, and role-change transactions.</p>
                </div>
                <button
                  onClick={() => {
                    setActivityLogs([]);
                    showNotification('Audit log cache cleared locally.');
                  }}
                  className="text-[9px] font-black text-red-600 hover:underline animate-pulse"
                >
                  Clear Console View
                </button>
              </div>

              <div className="overflow-y-auto max-h-[400px] border border-stone-100 rounded-xl divide-y divide-stone-100">
                {activityLogs.length === 0 ? (
                  <p className="p-6 text-center text-[11px] text-stone-400 font-medium">No activity records stored in current session console.</p>
                ) : (
                  activityLogs.map((log) => (
                    <div key={log.id} className="p-3 bg-stone-50/50 hover:bg-stone-50 flex flex-col sm:flex-row justify-between gap-2 text-[11px]">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-stone-900">{log.user}</span>
                          <span className="text-[8px] font-mono bg-stone-200 text-stone-600 px-1 py-0.2 rounded uppercase tracking-wider">{log.role}</span>
                        </div>
                        <p className="text-stone-755 font-medium">{log.action}</p>
                        <p className="text-[10px] text-amber-800 font-semibold">Focus target: <span className="text-stone-550 font-bold">{log.target}</span></p>
                      </div>
                      <div className="sm:text-right flex sm:flex-col justify-between sm:justify-start items-center sm:items-end text-[10px] text-stone-400 font-mono">
                        <p>{log.timestamp}</p>
                        <p className="text-[9px] text-stone-400 mt-1 bg-white border border-stone-200/80 px-1.5 py-0.2 rounded">IP: {log.ip}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab 4: DIRECT BROADCAST DESK */}
          {adminSubTab === 'broadcast' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Broadcast Alert form */}
              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
                <h3 className="text-xs font-extrabold tracking-wider text-stone-800 uppercase text-orange-600">Broadcast High-Priority Road Advisory</h3>
                <div className="space-y-3 text-xs">
                  <input 
                    type="text" 
                    placeholder="Location venue (e.g. Autobahn Road unit 2)" 
                    id="admin-traffic-loc"
                    className="w-full bg-stone-50 border p-2 rounded-lg" 
                  />
                  <select id="admin-traffic-type" className="w-full bg-stone-50 border p-2 rounded-lg">
                    <option value="Road Closure">Road Closure</option>
                    <option value="Construction">Construction</option>
                    <option value="Alert">Alert Advisory</option>
                    <option value="Accident">Accident Blockage</option>
                  </select>
                  <input 
                    type="text" 
                    placeholder="Suggested bypass route (e.g. Qasimabad bypass)" 
                    id="admin-traffic-route"
                    className="w-full bg-stone-50 border p-2 rounded-lg" 
                  />
                  <textarea 
                    placeholder="Full situation summary details..." 
                    id="admin-traffic-desc"
                    rows={2} 
                    className="w-full bg-stone-50 border p-2 rounded-lg"
                  ></textarea>
                  <button 
                    onClick={() => {
                      const locEl = document.getElementById('admin-traffic-loc') as HTMLInputElement;
                      const typeEl = document.getElementById('admin-traffic-type') as HTMLSelectElement;
                      const routeEl = document.getElementById('admin-traffic-route') as HTMLInputElement;
                      const descEl = document.getElementById('admin-traffic-desc') as HTMLTextAreaElement;
                      if(!locEl?.value || !descEl?.value) return;
                      onAddTrafficAlert({
                        location: locEl.value,
                        type: typeEl.value as any,
                        suggestedRoute: routeEl.value,
                        description: descEl.value
                      });
                      // add log
                      const newLog: ActivityLog = {
                        id: `log-${Date.now()}`,
                        user: 'Muntaha Sheikh',
                        role: 'Super Admin',
                        action: `Broadcasted traffic advisory alert for ${locEl.value}`,
                        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                        target: locEl.value,
                        ip: '192.168.1.1'
                      };
                      setActivityLogs(prev => [newLog, ...prev]);
                      locEl.value = '';
                      descEl.value = '';
                      showNotification('High-priority road advisory broadcasted successfully.');
                    }}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold p-2 rounded-xl transition-all"
                  >
                    Broadcast Advisory Alert
                  </button>
                </div>
              </div>

              {/* General Circular Announcement */}
              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
                <h3 className="text-xs font-extrabold tracking-wider text-stone-800 uppercase text-amber-600">Broadcast General Circular Announcement</h3>
                <div className="space-y-3 text-xs">
                  <input 
                    type="text" 
                    placeholder="Announcement Title (e.g. Hala Naka Roadworks Complete)" 
                    id="admin-ann-title"
                    className="w-full bg-stone-50 border p-2 rounded-lg" 
                  />
                  <select id="admin-ann-priority" className="w-full bg-stone-50 border p-2 rounded-lg">
                    <option value="Normal">Normal Notification</option>
                    <option value="Featured">Featured Hub Bulletin</option>
                    <option value="Emergency">Emergency Alert</option>
                  </select>
                  <textarea 
                    placeholder="Provide full description bulletin for resident news boards..." 
                    id="admin-ann-content"
                    rows={3} 
                    className="w-full bg-stone-50 border p-2 rounded-lg"
                  ></textarea>
                  <button 
                    onClick={() => {
                      const titleEl = document.getElementById('admin-ann-title') as HTMLInputElement;
                      const priorityEl = document.getElementById('admin-ann-priority') as HTMLSelectElement;
                      const contentEl = document.getElementById('admin-ann-content') as HTMLTextAreaElement;
                      if (!titleEl?.value || !contentEl?.value) return;
                      // add log
                      const newLog: ActivityLog = {
                        id: `log-${Date.now()}`,
                        user: 'Muntaha Sheikh',
                        role: 'Super Admin',
                        action: `Broadcasted general circular: "${titleEl.value}"`,
                        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                        target: titleEl.value,
                        ip: '192.168.1.1'
                      };
                      setActivityLogs(prev => [newLog, ...prev]);
                      titleEl.value = '';
                      contentEl.value = '';
                      showNotification('Circular announcement published onto news hub.');
                    }}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-stone-950 font-bold p-2.5 rounded-xl transition-all"
                  >
                    Broadcast Hub Bulletin
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= 16. BLOG / ARTICLES VIEW ================= */}
      {activeTab === 'Blog' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-stone-950">Hyderabad Hub Local Blog</h2>
            <p className="text-xs text-stone-500">Read curated travel guides, educational comparisons, and food diaries of Hyderabad.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogs.map((b) => (
              <div key={b.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all">
                <img src={b.image} alt={b.title} className="w-full h-48 object-cover" />
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-bold text-amber-700 uppercase">
                    <span>{b.category}</span>
                    <span className="text-stone-400 font-mono font-normal">{b.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-stone-900 font-sans leading-tight">{b.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans line-clamp-3">{b.content}</p>
                  <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-[11px] text-stone-400">
                    <span>By {b.author}</span>
                    <span>{b.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 17. ABOUT VIEW ================= */}
      {activeTab === 'About' && (
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs leading-relaxed">
          <div className="space-y-2 text-center">
            <span className="text-xs font-bold tracking-widest text-amber-600 uppercase">Explore the Rich Heritage</span>
            <h2 className="text-2xl font-black text-stone-950">About Hyderabad, Sindh</h2>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Hyderabad is the second-largest city in the province of Sindh, Pakistan. Founded in 1768 by Mian Ghulam Shah Kalhoro of the Kalhora Dynasty, it served as the royal capital of Sindh before the British conquest. 
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-stone-50 p-4 rounded-xl border">
              <h4 className="font-bold text-stone-900 mb-1">🏰 Pacco Qillo (The Strong Fort)</h4>
              <p className="text-stone-500">Built in 1768 by Ghulam Shah Kalhoro, the historic fortified brick fortress still guards the heart of the old city.</p>
            </div>
            <div className="bg-stone-50 p-4 rounded-xl border">
              <h4 className="font-bold text-stone-900 mb-1">🍰 Cultured Taste Buds</h4>
              <p className="text-stone-500">Famous nationwide for delicious **Rabri sweets** in Shahi Bazar, crisp badam thadal, and the unblemished recipes of the 110 year old **Bombay Bakery** cakes.</p>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-stone-150">
            <p className="text-xs text-stone-400">Hyderabad Hub is developed to celebrate, preserve, and provide a secure digital infrastructure for this incredible historic city.</p>
          </div>
        </div>
      )}

      {/* ================= 18. CONTACT VIEW ================= */}
      {activeTab === 'Contact' && (
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 max-w-xl mx-auto space-y-6 shadow-xs">
          <div className="space-y-1 text-center">
            <h2 className="text-xl font-extrabold text-stone-950">Get in Touch</h2>
            <p className="text-xs text-stone-500">Have queries regarding verified listings, advertisements, or technical support?</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); showNotification('Thank you! Your message has been routed to our admin support team.'); }} className="space-y-4 text-xs text-stone-750">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-stone-600">Full Name</label>
                <input required type="text" placeholder="e.g. Yasir Memon" className="w-full bg-stone-50 border p-2 rounded-lg" />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-stone-600">Email Address</label>
                <input required type="email" placeholder="e.g. yasir@gmail.com" className="w-full bg-stone-50 border p-2 rounded-lg" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-stone-600">Subject</label>
              <input required type="text" placeholder="e.g. Premium listing query" className="w-full bg-stone-50 border p-2 rounded-lg" />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-stone-600">Your Message</label>
              <textarea required rows={4} placeholder="What can we help you with?" className="w-full bg-stone-50 border p-2 rounded-lg"></textarea>
            </div>
            <button type="submit" className="w-full bg-amber-600 text-stone-950 font-bold p-2.5 rounded-xl transition-all">
              Send Secure Message
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
