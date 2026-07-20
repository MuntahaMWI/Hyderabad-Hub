import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, MapPin, Sparkles, Bell, User, Clock, CloudSun, Menu, Shield, 
  ChevronDown, X, Briefcase, Building, Utensils, Activity, Stethoscope, 
  GraduationCap, BedDouble, Calendar, Tag, Newspaper, Heart, Flame, 
  AlertTriangle, HelpCircle, LogOut, Settings, Mic, Moon, Sun, 
  Plus, CheckCircle, TrendingUp, History, Info, PhoneCall, ShoppingBag, 
  Compass, ArrowUpRight, Check, Sparkle, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Job, Hospital, Doctor, Restaurant, EducationalInstitution, Hostel, 
  RealEstateProperty, BusinessListing, EventListing, OfferDeal, NewsItem, 
  EmergencyContact, BloodDonor, LostFoundItem, CommunityPost, BlogArticle, 
  PrayerTimes, WeatherInfo, TrafficAlert, UserRole 
} from '../types';

interface HeaderProps {
  weather: WeatherInfo | null;
  prayer: PrayerTimes | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  globalSearch: string;
  setGlobalSearch: (search: string) => void;
  triggerAISuggestion: (term: string) => void;
  toggleSidebar: () => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  onAddBusiness?: (biz: Omit<BusinessListing, 'id' | 'rating' | 'reviews' | 'isFeatured'>) => void;
}

export const Header: React.FC<HeaderProps> = ({
  weather,
  prayer,
  activeTab,
  setActiveTab,
  globalSearch,
  setGlobalSearch,
  triggerAISuggestion,
  toggleSidebar,
  currentRole,
  setCurrentRole,
  onAddBusiness,
}) => {
  // Navigation & Scroll states
  const [scrolled, setScrolled] = useState(false);
  const [showExploreMega, setShowExploreMega] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSearchOverlay, setShowSearchOverlay] = useState(false);
  const [showAddBizModal, setShowAddBizModal] = useState(false);
  const [selectedArea, setSelectedArea] = useState('All Hyderabad');
  const [showAreaDropdown, setShowAreaDropdown] = useState(false);

  // Search UI State
  const [localSearchInput, setLocalSearchInput] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Bombay Bakery Coffee Cake',
    'Best Biryani Latifabad',
    'O+ Blood Donor Qasimabad',
    'LUMHS Jamshoro booking'
  ]);
  const [voiceSearchActive, setVoiceSearchActive] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState('');

  // Entirely premium light mode (State kept as false to maintain compatibility with any reference, but hardcoded to light)
  const darkMode = false;

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'alert', text: 'Heavy traffic rush reported near Autobahn Road flyover.', time: '5 mins ago', read: false },
    { id: 2, type: 'job', text: 'Sindh Public Service Commission announced new municipal officers jobs.', time: '1 hr ago', read: false },
    { id: 3, type: 'deal', text: 'Bombay Bakery: Fresh batch of Coffee Cakes is ready now.', time: '2 hrs ago', read: false },
    { id: 4, type: 'community', text: 'A new post "History of Pacco Qillo" is trending on the community tab.', time: '5 hrs ago', read: true }
  ]);

  // Form states for adding a business
  const [addBizForm, setAddBizForm] = useState({
    name: '',
    category: 'Bakery',
    description: '',
    address: '',
    phone: '',
    whatsapp: '',
    email: '',
    hours: '9:00 AM - 10:00 PM',
    services: ''
  });
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const exploreRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);

  // Timeout references for smooth hover opening and delayed closing to prevent flickering
  const exploreTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const notificationsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const profileTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const areaTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (exploreTimeoutRef.current) clearTimeout(exploreTimeoutRef.current);
      if (notificationsTimeoutRef.current) clearTimeout(notificationsTimeoutRef.current);
      if (profileTimeoutRef.current) clearTimeout(profileTimeoutRef.current);
      if (areaTimeoutRef.current) clearTimeout(areaTimeoutRef.current);
    };
  }, []);

  // Smooth hover event handlers for desktop
  const handleExploreMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      if (exploreTimeoutRef.current) clearTimeout(exploreTimeoutRef.current);
      setShowExploreMega(true);
    }
  };

  const handleExploreMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      exploreTimeoutRef.current = setTimeout(() => {
        setShowExploreMega(false);
      }, 250); // 250ms delay for ultra-smooth transition without flickering
    }
  };

  const handleAreaMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      if (areaTimeoutRef.current) clearTimeout(areaTimeoutRef.current);
      setShowAreaDropdown(true);
    }
  };

  const handleAreaMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      areaTimeoutRef.current = setTimeout(() => {
        setShowAreaDropdown(false);
      }, 250);
    }
  };

  const handleNotificationsMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      if (notificationsTimeoutRef.current) clearTimeout(notificationsTimeoutRef.current);
      setShowNotifications(true);
    }
  };

  const handleNotificationsMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      notificationsTimeoutRef.current = setTimeout(() => {
        setShowNotifications(false);
      }, 250);
    }
  };

  const handleProfileMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      if (profileTimeoutRef.current) clearTimeout(profileTimeoutRef.current);
      setShowProfile(true);
    }
  };

  const handleProfileMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      profileTimeoutRef.current = setTimeout(() => {
        setShowProfile(false);
      }, 250);
    }
  };

  // Helper for premium navigation button classes with clear separate states
  const getNavItemClasses = (tabName: string, isDisabled = false) => {
    if (isDisabled) {
      return "px-3.5 py-2 text-xs font-semibold text-stone-300 cursor-not-allowed select-none";
    }
    const isActive = activeTab === tabName;
    return `relative px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
      isActive
        ? 'text-amber-700 bg-amber-50/60 border-b-2 border-amber-600 rounded-b-none rounded-t-xl font-bold shadow-2xs'
        : 'text-stone-600 hover:text-amber-700 hover:bg-amber-50/50 rounded-xl'
    }`;
  };

  // Helper for Explore parent button classes with active state sync
  const getExploreButtonClasses = () => {
    const isUnderlyingActive = exploreColumns.some(c => c.items.some(i => i.tab === activeTab));
    const isShowingOrActive = showExploreMega || isUnderlyingActive;
    return `px-3.5 ${isUnderlyingActive ? 'pt-2 pb-1.5' : 'py-2'} text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-all duration-300 ${
      isUnderlyingActive
        ? 'text-amber-700 bg-amber-50/60 border-b-2 border-amber-600 rounded-b-none rounded-t-xl font-bold shadow-2xs'
        : isShowingOrActive
          ? 'text-amber-700 bg-amber-50/30 rounded-xl'
          : 'text-stone-600 hover:text-amber-700 hover:bg-amber-50/50 rounded-xl'
    }`;
  };

  // Monitor Window Scroll to Shrink Header & Trigger Glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor and force Light Theme
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(event.target as Node)) {
        setShowExploreMega(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false);
      }
      if (areaRef.current && !areaRef.current.contains(event.target as Node)) {
        setShowAreaDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync Global search overlay input with app globalSearch state
  useEffect(() => {
    if (showSearchOverlay) {
      setLocalSearchInput(globalSearch);
    }
  }, [showSearchOverlay, globalSearch]);

  // Voice Search Mocking
  const triggerVoiceSearch = () => {
    setVoiceSearchActive(true);
    setVoiceStatus('Listening to Hyderabad...');
    setTimeout(() => {
      setVoiceStatus('Analyzing local voice query...');
      setTimeout(() => {
        setLocalSearchInput('Bombay Bakery Coffee Cake');
        setVoiceStatus('Recognized: "Bombay Bakery Coffee Cake"');
        setTimeout(() => {
          setVoiceSearchActive(false);
          setVoiceStatus('');
          handleSearchSubmit('Bombay Bakery Coffee Cake');
        }, 1200);
      }, 1500);
    }, 1500);
  };

  const handleSearchSubmit = (term: string) => {
    const query = term.trim();
    if (!query) return;
    setGlobalSearch(query);
    triggerAISuggestion(query);
    if (!recentSearches.includes(query)) {
      setRecentSearches(prev => [query, ...prev.slice(0, 4)]);
    }
    setShowSearchOverlay(false);
    setActiveTab('Businesses');
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Hyderabad Areas for location selector
  const hyderabadAreas = [
    'All Hyderabad',
    'Latifabad',
    'Qasimabad',
    'Saddar',
    'Shahi Bazar',
    'Gari Khata',
    'Citizen Colony',
    'Autobahn Road',
    'Hirabad',
    'Hala Naka',
    'Jamshoro Road'
  ];

  // Explore Columns in the multi-column mega menu
  const exploreColumns = [
    {
      title: 'Discover',
      items: [
        { name: 'Jobs', icon: Briefcase, desc: 'Find local & government careers', tab: 'Jobs', badge: 'Hot' },
        { name: 'Businesses', icon: Building, desc: 'Local shops, services & details', tab: 'Businesses' },
        { name: 'Restaurants', icon: Utensils, desc: 'Best cafes, bakeries & food spots', tab: 'Restaurants' },
        { name: 'Hospitals', icon: Activity, desc: 'Clinics & emergency hospital centers', tab: 'Hospitals' },
        { name: 'Doctors', icon: Stethoscope, desc: 'Verified healthcare specialists', tab: 'Doctors' }
      ]
    },
    {
      title: 'Education & Career',
      items: [
        { name: 'Schools & Uni', icon: GraduationCap, desc: 'Top educational institutions', tab: 'Schools' },
        { name: 'Hostels', icon: BedDouble, desc: 'Secure student accommodations', tab: 'Hostels' },
        { name: 'Internships', icon: Briefcase, desc: 'Fresh openings & entry-level roles', tab: 'Jobs', badge: 'New' }
      ]
    },
    {
      title: 'Lifestyle',
      items: [
        { name: 'Events', icon: Calendar, desc: 'Local expos, festivals & matches', tab: 'Events' },
        { name: 'Deals', icon: Tag, desc: 'Active coupon savings & discounts', tab: 'Deals', badge: 'Save' },
        { name: 'Food Guide', icon: Utensils, desc: 'Traditional Biryani & tea stalls', tab: 'Restaurants' },
        { name: 'Shopping', icon: ShoppingBag, desc: 'Shahi Bazar & Autobahn malls', tab: 'Marketplace' }
      ]
    },
    {
      title: 'Community',
      items: [
        { name: 'Local News', icon: Newspaper, desc: 'Latest Hyderabad city updates', tab: 'News' },
        { name: 'Blood Donors', icon: Heart, desc: 'Urgent blood request connections', tab: 'Blood Donors', badge: 'Critical' },
        { name: 'Lost & Found', icon: HelpCircle, desc: 'Recover lost items in the city', tab: 'Lost & Found' },
        { name: 'Discussions', icon: Users, desc: 'Community Q&A and conversations', tab: 'Community' }
      ]
    },
    {
      title: 'City Services',
      items: [
        { name: 'Emergency', icon: Flame, desc: 'Fire, police & helpline numbers', tab: 'Emergency' },
        { name: 'Weather', icon: CloudSun, desc: 'Live temperature & forecast reports', tab: 'Weather' },
        { name: 'Traffic', icon: AlertTriangle, desc: 'Real-time road blocks & updates', tab: 'Traffic' },
        { name: 'Prayer Times', icon: Clock, desc: 'Accurate local prayer schedules', tab: 'Prayer Times' }
      ]
    }
  ];

  // Submission handler for Adding Business via CTA
  const handleAddBizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!addBizForm.name.trim() || !addBizForm.address.trim() || !addBizForm.phone.trim()) {
      setFormError('Business name, address, and contact phone are required.');
      return;
    }

    if (onAddBusiness) {
      onAddBusiness({
        name: addBizForm.name,
        category: addBizForm.category,
        description: addBizForm.description,
        address: addBizForm.address,
        phone: addBizForm.phone,
        whatsapp: addBizForm.whatsapp,
        email: addBizForm.email,
        hours: addBizForm.hours,
        services: addBizForm.services ? addBizForm.services.split(',').map(s => s.trim()) : [],
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'
      });
      setFormSuccess(true);
      setTimeout(() => {
        setFormSuccess(false);
        setShowAddBizModal(false);
        // Reset form
        setAddBizForm({
          name: '',
          category: 'Bakery',
          description: '',
          address: '',
          phone: '',
          whatsapp: '',
          email: '',
          hours: '9:00 AM - 10:00 PM',
          services: ''
        });
        setActiveTab('Businesses');
      }, 1500);
    } else {
      setFormError('Server listing integration is currently offline. Please try again.');
    }
  };

  return (
    <>
      {/* GLOBAL NAVBAR HEADER */}
      <header 
        className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
          scrolled 
            ? 'py-2 bg-white/90 backdrop-blur-md shadow-xs border-stone-200/80' 
            : 'py-3.5 bg-white border-stone-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
             {/* LEFT LOGO SECTION */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Mobile/Tablet Sidebar Hamburger Toggle (On Left for Tablet, Hidden on Mobile) */}
              <button 
                onClick={toggleSidebar}
                className="p-1.5 -ml-1 rounded-xl text-stone-600 hover:bg-stone-100 hidden md:block lg:hidden transition-all"
                aria-label="Toggle Sidebar"
              >
                <Menu size={22} />
              </button>
              
              {/* Brand Logo & Tooltip */}
              <div 
                onClick={() => setActiveTab('Home')}
                className="group relative cursor-pointer flex items-center gap-2 select-none"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-white shadow-md shadow-amber-500/10 group-hover:scale-105 transition-transform duration-200">
                  <span className="font-extrabold text-lg tracking-tight">H</span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold tracking-widest text-amber-600 uppercase">Salamat Sindh</span>
                  </div>
                  <h1 className="text-lg font-black tracking-tight text-stone-900 flex items-center leading-none">
                    Hyderabad<span className="text-amber-500 font-extrabold">Hub</span>
                  </h1>
                </div>

                {/* Tagline Tooltip */}
                <div className="absolute top-12 left-0 scale-0 group-hover:scale-100 transition-all origin-top duration-250 bg-stone-900 text-white text-[10px] py-1.5 px-3 rounded-lg shadow-lg border border-stone-800 z-50 pointer-events-none whitespace-nowrap leading-normal">
                  📌 <span className="font-bold">Everything Hyderabad</span> in one place • Saluting Sindhi Heritage
                </div>
              </div>
            </div>

            {/* CENTER DESKTOP & TABLET NAVIGATION STRUCTURE */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
              {/* Home */}
              <button
                onClick={() => setActiveTab('Home')}
                className={getNavItemClasses('Home')}
              >
                Home
              </button>

              {/* Explore ▼ with Mega Menu */}
              <div 
                className="lg:static relative" 
                ref={exploreRef}
                onMouseEnter={handleExploreMouseEnter}
                onMouseLeave={handleExploreMouseLeave}
              >
                <button
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      setShowExploreMega(!showExploreMega);
                    }
                  }}
                  className={getExploreButtonClasses()}
                >
                  Explore 
                  <ChevronDown size={14} className={`transition-transform duration-200 ${showExploreMega ? 'rotate-180 text-amber-600' : 'text-stone-400'}`} />
                </button>

                {/* EXPLORE MULTI-COLUMN MEGA MENU PANEL & DRAWER */}
                <AnimatePresence>
                  {showExploreMega && (
                    window.innerWidth >= 1024 ? (
                      // Desktop Mega Menu layout: Centered under the full-width header to completely avoid viewport overflow
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[1100px] max-w-[95vw] bg-white rounded-3xl shadow-2xl border border-stone-200/80 p-6 z-50 grid grid-cols-6 gap-6"
                      >
                        {/* Left 5 Columns: Interactive Categories */}
                        <div className="col-span-5 grid grid-cols-5 gap-x-5 gap-y-4">
                          {exploreColumns.map((col, colIdx) => (
                            <div key={colIdx} className="space-y-2.5">
                              <h3 className="text-[10px] font-bold text-amber-600 uppercase tracking-widest border-b border-stone-100 pb-1.5">
                                {col.title}
                              </h3>
                              <div className="grid grid-cols-1 gap-1">
                                {col.items.map((item, itemIdx) => {
                                  const Icon = item.icon;
                                  const isActive = activeTab === item.tab;
                                  return (
                                    <button
                                      key={itemIdx}
                                      onClick={() => {
                                        setActiveTab(item.tab);
                                        setShowExploreMega(false);
                                      }}
                                      className={`w-full flex items-start gap-2 p-1.5 rounded-xl text-left transition-all duration-200 group/mega ${
                                        isActive 
                                          ? 'bg-amber-50/70 text-stone-900 border border-amber-200/50 shadow-2xs' 
                                          : 'hover:bg-stone-50 text-stone-700 border border-transparent'
                                      }`}
                                    >
                                      <div className={`p-1.5 rounded-lg shrink-0 transition-transform duration-200 group-hover/mega:scale-105 ${isActive ? 'bg-amber-500 text-white' : 'bg-stone-100 text-amber-600'}`}>
                                        <Icon size={13} />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <h4 className="text-[11px] font-bold leading-tight flex items-center gap-1.5 text-stone-900 flex-wrap">
                                          <span className="truncate">{item.name}</span>
                                          {isActive && <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse shrink-0"></span>}
                                          {item.badge && (
                                            <span className={`text-[7px] font-black px-1.5 py-0.2 rounded-md tracking-wider shrink-0 uppercase ${
                                              item.badge === 'Critical'
                                                ? 'bg-red-50 text-red-650 border border-red-100'
                                                : item.badge === 'Hot'
                                                  ? 'bg-orange-50 text-orange-650 border border-orange-100'
                                                  : 'bg-amber-100 text-amber-800'
                                            }`}>
                                              {item.badge}
                                            </span>
                                          )}
                                        </h4>
                                        <p className="text-[9px] text-stone-500 leading-normal line-clamp-1 mt-0.5">{item.desc}</p>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Right 1 Column: Featured & Popular searches */}
                        <div className="col-span-1 border-l border-stone-150 pl-6 space-y-4 flex flex-col justify-between">
                          {/* Trending Section */}
                          <div className="space-y-2">
                            <span className="flex items-center gap-1 text-[9px] font-bold tracking-widest text-orange-600 uppercase">
                              <Sparkle size={10} className="animate-pulse" /> Trending Now
                            </span>
                            <div className="bg-gradient-to-br from-amber-50 to-orange-50/50 p-3 rounded-2xl border border-amber-200/40 space-y-1">
                              <h4 className="text-[11px] font-extrabold text-stone-900 leading-snug">
                                Rani Bagh Renovated!
                              </h4>
                              <p className="text-[9px] text-stone-500 leading-normal">
                                The historic zoo launches a PKR 10M upgrade drive for habitats and pedestrian paths.
                              </p>
                              <button 
                                onClick={() => {
                                  setActiveTab('News');
                                  setShowExploreMega(false);
                                }} 
                                className="text-[9px] font-bold text-amber-600 hover:text-amber-700 hover:underline flex items-center gap-0.5 pt-1.5"
                              >
                                Read Article <ArrowUpRight size={10} />
                              </button>
                            </div>
                          </div>

                          {/* Recent Listings Highlights */}
                          <div className="space-y-1.5">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Popular Tags</h4>
                            <div className="flex flex-wrap gap-1">
                              {['Bombay Bakery', 'LUMHS Clinic', 'Hostel Booking', 'Bungalows'].map((tag, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    setGlobalSearch(tag);
                                    triggerAISuggestion(tag);
                                    setShowExploreMega(false);
                                    setActiveTab('Businesses');
                                  }}
                                  className="text-[9px] font-semibold bg-stone-50 text-stone-650 hover:bg-amber-50 hover:text-amber-700 px-2 py-0.5 rounded border border-stone-200/60 transition-all duration-200"
                                >
                                  {tag}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      // Mobile/Tablet full-screen sliding bottom drawer
                      <motion.div
                        initial={{ opacity: 0, y: '100%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: '100%' }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="fixed inset-x-0 bottom-0 top-[12%] bg-white rounded-t-3xl shadow-2xl border-t border-stone-200 z-50 flex flex-col overflow-hidden"
                      >
                        {/* Drawer Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 shrink-0">
                          <div className="flex items-center gap-2">
                            <Compass className="text-amber-600 w-5 h-5 animate-spin-slow" />
                            <span className="text-sm font-bold text-stone-900 uppercase tracking-wider">Explore Hyderabad</span>
                          </div>
                          <button 
                            onClick={() => setShowExploreMega(false)}
                            className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-650 rounded-full transition-all"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        {/* Drawer Content - Scrollable Accordion categories */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-24">
                          {exploreColumns.map((col, colIdx) => (
                            <div key={colIdx} className="space-y-2">
                              <h3 className="text-xs font-bold text-amber-600 uppercase tracking-widest px-2 border-b border-stone-100 pb-1">
                                {col.title}
                              </h3>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {col.items.map((item, itemIdx) => {
                                  const Icon = item.icon;
                                  const isActive = activeTab === item.tab;
                                  return (
                                    <button
                                      key={itemIdx}
                                      onClick={() => {
                                        setActiveTab(item.tab);
                                        setShowExploreMega(false);
                                      }}
                                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                                        isActive 
                                          ? 'bg-amber-50 text-amber-900 border border-amber-200 font-bold shadow-xs' 
                                          : 'bg-stone-50 hover:bg-stone-100 text-stone-700'
                                      }`}
                                    >
                                      <div className={`p-2 rounded-lg shrink-0 ${isActive ? 'bg-amber-600 text-white' : 'bg-white text-amber-600 border border-stone-200'}`}>
                                        <Icon size={16} />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <h4 className="text-xs font-bold leading-tight truncate">{item.name}</h4>
                                        <p className="text-[10px] text-stone-500 leading-normal truncate mt-0.5">{item.desc}</p>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )
                  )}
                </AnimatePresence>
              </div>

              {/* Marketplace */}
              <button
                onClick={() => setActiveTab('Marketplace')}
                className={getNavItemClasses('Marketplace')}
              >
                Marketplace
              </button>

              {/* Community */}
              <button
                onClick={() => setActiveTab('Community')}
                className={getNavItemClasses('Community')}
              >
                Community
              </button>

              {/* Blog */}
              <button
                onClick={() => setActiveTab('Blog')}
                className={getNavItemClasses('Blog')}
              >
                Blog
              </button>

            </nav>

            {/* RIGHT DESKTOP ACTIONS & CONTROLS */}
            <div className="flex items-center gap-2.5 shrink-0">
              
              {/* GLOBAL SEARCH BUTTON (Opens Overlay) */}
              <button
                onClick={() => setShowSearchOverlay(true)}
                className="p-2 rounded-xl text-stone-600 hover:bg-stone-50 hover:text-stone-900 border border-stone-200/80 transition-all flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                title="Search Hyderabad Hub..."
              >
                <Search size={16} />
                <span className="hidden sm:inline text-stone-400">Search...</span>
              </button>

              {/* LOCATION SELECTOR */}
              <div 
                className="relative hidden md:block" 
                ref={areaRef}
                onMouseEnter={handleAreaMouseEnter}
                onMouseLeave={handleAreaMouseLeave}
              >
                <button
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      setShowAreaDropdown(!showAreaDropdown);
                    }
                  }}
                  className="px-2.5 py-1.5 bg-stone-50 hover:bg-stone-100 border border-stone-200/80 rounded-xl text-xs font-semibold text-stone-700 flex items-center gap-1 transition-all shadow-2xs"
                >
                  <MapPin size={13} className="text-amber-500" />
                  <span>{selectedArea}</span>
                  <ChevronDown size={12} className="text-stone-400" />
                </button>

                <AnimatePresence>
                  {showAreaDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-1.5 w-48 bg-white border border-stone-200/85 rounded-xl shadow-lg py-1 z-50 max-h-60 overflow-y-auto"
                    >
                      {hyderabadAreas.map((area) => (
                        <button
                          key={area}
                          onClick={() => {
                            setSelectedArea(area);
                            setGlobalSearch(area === 'All Hyderabad' ? '' : area);
                            setShowAreaDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition-colors duration-150 ${
                            selectedArea === area 
                              ? 'bg-amber-50 text-amber-700 font-semibold' 
                              : 'text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          <span>{area}</span>
                          {selectedArea === area && <Check size={12} className="text-amber-500" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* NOTIFICATIONS DROPDOWN (Hidden on Mobile) */}
              <div 
                className="relative hidden md:block" 
                ref={notificationsRef}
                onMouseEnter={handleNotificationsMouseEnter}
                onMouseLeave={handleNotificationsMouseLeave}
              >
                <button
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      setShowNotifications(!showNotifications);
                    }
                  }}
                  className="p-2 rounded-xl text-stone-600 hover:bg-stone-50 hover:text-stone-900 border border-stone-200/80 relative transition-all"
                >
                  <Bell size={16} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                  )}
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>

                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-72 bg-white border border-stone-200/85 rounded-2xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="px-4 py-2.5 border-b border-stone-100 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                          Alerts & Updates ({unreadCount})
                        </span>
                        {unreadCount > 0 && (
                          <button 
                            onClick={markAllNotificationsRead}
                            className="text-[10px] text-amber-600 hover:underline font-bold"
                          >
                            Mark read
                          </button>
                        )}
                      </div>
                      <div className="max-h-64 overflow-y-auto divide-y divide-stone-50">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-xs text-stone-400">
                            No notifications at this time
                          </div>
                        ) : (
                          notifications.map((notif) => (
                            <div 
                              key={notif.id} 
                              className={`p-3 text-xs flex gap-2 hover:bg-stone-50 transition-all ${!notif.read ? 'bg-amber-50/20' : ''}`}
                            >
                              <div className="mt-0.5 text-amber-500">
                                {notif.type === 'alert' ? <AlertTriangle size={14} className="text-orange-500" /> : <Sparkles size={14} />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`text-[11px] leading-relaxed ${!notif.read ? 'font-bold text-stone-900' : 'text-stone-600'}`}>
                                  {notif.text}
                                </p>
                                <span className="text-[9px] text-stone-400 mt-1 block font-mono">{notif.time}</span>
                              </div>
                              <button 
                                onClick={(e) => clearNotification(notif.id, e)}
                                className="text-stone-300 hover:text-stone-500 self-start animate-fade-in"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme is locked to Premium Light Theme */}

              {/* USER PROFILE & LOGGED IN DRILLDOWN (Hidden on Mobile) */}
              <div 
                className="relative hidden md:block" 
                ref={profileRef}
                onMouseEnter={handleProfileMouseEnter}
                onMouseLeave={handleProfileMouseLeave}
              >
                <button
                  onClick={() => {
                    setShowProfile(!showProfile);
                  }}
                  className="flex items-center gap-1.5 p-1 bg-stone-50 border border-stone-200/80 rounded-2xl text-xs font-semibold text-stone-800 hover:bg-stone-100 transition-all shadow-xs"
                >
                  {currentRole === 'super_admin' && (
                    <>
                      <div className="w-7 h-7 rounded-xl bg-rose-600 text-white font-black flex items-center justify-center shadow-inner text-[10px]">SA</div>
                      <span className="hidden sm:inline font-bold pr-1 text-[11px] text-rose-700">Super Admin</span>
                    </>
                  )}
                  {currentRole === 'admin' && (
                    <>
                      <div className="w-7 h-7 rounded-xl bg-orange-500 text-white font-black flex items-center justify-center shadow-inner text-[10px]">AD</div>
                      <span className="hidden sm:inline font-bold pr-1 text-[11px] text-orange-600">Admin</span>
                    </>
                  )}
                  {currentRole === 'moderator' && (
                    <>
                      <div className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center shadow-inner text-[10px]">MD</div>
                      <span className="hidden sm:inline font-bold pr-1 text-[11px] text-indigo-700">Moderator</span>
                    </>
                  )}
                  {currentRole === 'business' && (
                    <>
                      <div className="w-7 h-7 rounded-xl bg-stone-900 text-amber-400 font-black flex items-center justify-center shadow-inner text-[10px]">BO</div>
                      <span className="hidden sm:inline font-bold pr-1 text-[11px] text-stone-800">Business Owner</span>
                    </>
                  )}
                  {currentRole === 'user' && (
                    <>
                      <div className="w-7 h-7 rounded-xl bg-amber-500 text-white font-black flex items-center justify-center shadow-inner text-[10px]">R</div>
                      <span className="hidden sm:inline font-bold pr-1 text-[11px]">Resident</span>
                    </>
                  )}
                  {currentRole === 'guest' && (
                    <>
                      <div className="w-7 h-7 rounded-xl bg-stone-400 text-stone-900 font-black flex items-center justify-center shadow-inner text-[10px]">G</div>
                      <span className="hidden sm:inline font-bold pr-1 text-[11px] text-stone-500">Guest</span>
                    </>
                  )}
                  <ChevronDown size={12} className="text-stone-400 hidden sm:inline" />
                </button>

                <AnimatePresence>
                  {showProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-60 bg-white border border-stone-200/85 rounded-2xl shadow-xl z-50 py-1"
                    >
                      <div className="px-3.5 py-2.5 border-b border-stone-100">
                        {currentRole === 'super_admin' && (
                          <>
                            <p className="text-xs font-black text-rose-600 flex items-center gap-1">🛡️ Muntaha Sheikh</p>
                            <p className="text-[10px] text-stone-400 font-medium">Root Access Super Administrator</p>
                          </>
                        )}
                        {currentRole === 'admin' && (
                          <>
                            <p className="text-xs font-bold text-orange-600 flex items-center gap-1">👤 Sajid Junejo</p>
                            <p className="text-[10px] text-stone-400 font-medium">Central Hub Administrator</p>
                          </>
                        )}
                        {currentRole === 'moderator' && (
                          <>
                            <p className="text-xs font-bold text-indigo-600 flex items-center gap-1">⚖️ Faraz Ghouri</p>
                            <p className="text-[10px] text-stone-400 font-medium">Community Board Moderator</p>
                          </>
                        )}
                        {currentRole === 'business' && (
                          <>
                            <p className="text-xs font-bold text-stone-800 flex items-center gap-1">💼 Ali Memon</p>
                            <p className="text-[10px] text-stone-400 font-medium">Bombay Bakery Owner</p>
                          </>
                        )}
                        {currentRole === 'user' && (
                          <>
                            <p className="text-xs font-bold text-stone-850">Sania Qureshi</p>
                            <p className="text-[10px] text-stone-400 font-medium">Verified resident companion</p>
                          </>
                        )}
                        {currentRole === 'guest' && (
                          <>
                            <p className="text-xs font-bold text-stone-500">Anonymous Visitor</p>
                            <p className="text-[10px] text-stone-400 font-medium">Read-Only Restricted Mode</p>
                          </>
                        )}
                      </div>
                      
                      <div className="py-1 max-h-80 overflow-y-auto">
                        <div className="px-3 py-1">
                          <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">Switch Portal View</span>
                        </div>

                        {[
                          { role: 'super_admin', label: 'Super Admin HQ', tab: 'Admin Panel', color: 'text-rose-600' },
                          { role: 'admin', label: 'Admin Center', tab: 'Admin Panel', color: 'text-orange-600' },
                          { role: 'moderator', label: 'Moderator Desk', tab: 'Moderator Dashboard', color: 'text-indigo-600' },
                          { role: 'business', label: 'Business Portal', tab: 'Business Dashboard', color: 'text-stone-800' },
                          { role: 'user', label: 'Resident Space', tab: 'User Dashboard', color: 'text-amber-600' },
                          { role: 'guest', label: 'Guest Explorer', tab: 'Home', color: 'text-stone-500' }
                        ].map((roleObj) => (
                          <button
                            key={roleObj.role}
                            onClick={() => {
                              setCurrentRole(roleObj.role as any);
                              setActiveTab(roleObj.tab);
                              setShowProfile(false);
                            }}
                            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between ${
                              currentRole === roleObj.role 
                                ? 'bg-amber-50 font-bold' 
                                : 'text-stone-700 hover:bg-stone-50'
                            }`}
                          >
                            <span className={roleObj.color}>{roleObj.label}</span>
                            {currentRole === roleObj.role && <Check size={12} className="text-amber-600" />}
                          </button>
                        ))}
                      </div>

                      <div className="border-t border-stone-100 py-1">
                        <button className="w-full text-left px-3.5 py-2 text-xs text-stone-600 hover:bg-stone-50 flex items-center gap-2">
                          <Settings size={13} />
                          <span>Settings</span>
                        </button>
                        <button 
                          onClick={() => {
                            setCurrentRole('guest');
                            setActiveTab('Home');
                            setShowProfile(false);
                          }}
                          className="w-full text-left px-3.5 py-2 text-xs text-red-600 hover:bg-stone-50 flex items-center gap-2"
                        >
                          <LogOut size={13} />
                          <span>Sign Out (Guest)</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ACTION CTA BUTTON: ADD BUSINESS */}
              <button
                onClick={() => setShowAddBizModal(true)}
                className="hidden lg:flex bg-stone-900 text-white hover:bg-stone-850 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm items-center gap-1.5 transition-all cursor-pointer"
              >
                <Plus size={14} /> Add Business
              </button>

              {/* Mobile Sidebar Hamburger Toggle (On Right for Mobile, Hidden on Tablet/Desktop) */}
              <button 
                onClick={toggleSidebar}
                className="p-2 rounded-xl text-stone-600 hover:bg-stone-100 md:hidden transition-all cursor-pointer"
                aria-label="Toggle Sidebar"
              >
                <Menu size={20} />
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM NAVIGATION BAR FOR DIRECT ACCESSIBILITY */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-stone-200 flex justify-around items-center py-2 px-1 shadow-2xl">
        {[
          { label: 'Home', icon: Clock, tab: 'Home' },
          { label: 'Explore', icon: Compass, tab: 'explore_drawer' },
          { label: 'Search', icon: Search, tab: 'search_overlay' },
          { label: 'Community', icon: Heart, tab: 'Community' },
          { label: 'Profile', icon: User, tab: 'profile_menu' }
        ].map((btn) => {
          const Icon = btn.icon;
          const isActive = activeTab === btn.tab || (btn.tab === 'explore_drawer' && showExploreMega);
          return (
            <button
              key={btn.label}
              onClick={() => {
                if (btn.tab === 'search_overlay') {
                  setShowSearchOverlay(true);
                } else if (btn.tab === 'explore_drawer') {
                  setShowExploreMega(true);
                } else if (btn.tab === 'profile_menu') {
                  setShowProfile(true);
                } else {
                  setActiveTab(btn.tab);
                }
              }}
              className="flex flex-col items-center gap-0.5 p-1 rounded-xl w-14 text-center transition-all"
            >
              <div className={`p-1 rounded-lg ${isActive ? 'text-amber-500' : 'text-stone-400'}`}>
                <Icon size={18} />
              </div>
              <span className={`text-[8.5px] font-bold ${isActive ? 'text-amber-500' : 'text-stone-400'}`}>
                {btn.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* FULL-SCREEN SEARCH OVERLAY EXPERIENCE */}
      <AnimatePresence>
        {showSearchOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/95 backdrop-blur-lg flex flex-col justify-start p-6 overflow-y-auto"
          >
            <div className="max-w-3xl mx-auto w-full space-y-8 pt-12">
              
              {/* Close Button & Title */}
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="text-amber-500 animate-spin-slow" size={20} />
                  <span className="text-xs font-bold tracking-widest text-stone-400 uppercase">AI Smart Local Engine</span>
                </div>
                <button
                  onClick={() => setShowSearchOverlay(false)}
                  className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-white transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Massive Search Input Box */}
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-stone-500">
                  <Search size={24} />
                </span>
                <input
                  type="text"
                  autoFocus
                  placeholder="Ask any question or search (e.g. Best Rabri in Shahi Bazar...)"
                  value={localSearchInput}
                  onChange={(e) => setLocalSearchInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearchSubmit(localSearchInput);
                  }}
                  className="w-full pl-14 pr-24 py-4 bg-stone-800/80 border-2 border-stone-700 rounded-2xl text-lg text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 focus:ring-0 transition-all"
                />
                
                {/* Voice / Mic Indicator */}
                <div className="absolute inset-y-0 right-2 flex items-center gap-2">
                  <button
                    onClick={triggerVoiceSearch}
                    className={`p-2.5 rounded-xl ${voiceSearchActive ? 'bg-red-500 text-white animate-pulse' : 'bg-stone-700 text-stone-300 hover:bg-stone-600'} transition-all`}
                    title="Speak Hyderabad query"
                  >
                    <Mic size={18} />
                  </button>
                  <button
                    onClick={() => handleSearchSubmit(localSearchInput)}
                    className="bg-amber-500 text-stone-950 font-black px-4 py-2 rounded-xl text-xs hover:bg-amber-400 transition-all"
                  >
                    Go
                  </button>
                </div>
              </div>

              {/* Voice status notice */}
              {voiceSearchActive && (
                <div className="flex items-center gap-2 text-red-400 text-xs justify-center bg-red-950/20 p-2 rounded-xl border border-red-900/30">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                  <span>{voiceStatus}</span>
                </div>
              )}

              {/* Suggestions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-white">
                
                {/* Recent Searches */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-1.5">
                    <h3 className="text-[10px] font-bold tracking-widest text-stone-400 uppercase flex items-center gap-1">
                      <History size={12} /> Recent Searches
                    </h3>
                    <button 
                      onClick={() => setRecentSearches([])}
                      className="text-[9px] text-stone-500 hover:text-stone-300 hover:underline font-bold"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {recentSearches.length === 0 ? (
                      <p className="text-xs text-stone-500 italic">No recent local queries</p>
                    ) : (
                      recentSearches.map((term, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setLocalSearchInput(term);
                            handleSearchSubmit(term);
                          }}
                          className="text-left text-xs text-stone-300 hover:text-amber-400 hover:bg-stone-850 p-2 rounded-xl transition-all flex items-center gap-2 bg-stone-900/50"
                        >
                          <Search size={12} className="text-stone-500 shrink-0" />
                          <span>{term}</span>
                        </button>
                      ))
                    )}
                  </div>
                </div>

                {/* Trending Queries */}
                <div className="space-y-3">
                  <div className="border-b border-stone-800 pb-1.5">
                    <h3 className="text-[10px] font-bold tracking-widest text-stone-400 uppercase flex items-center gap-1">
                      <TrendingUp size={12} /> Popular Searches in Sindh
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Bombay Bakery Coffee Cake',
                      'Best Rabri Shahi Bazar',
                      'LUMHS Doctor Booking',
                      'Private Schools Autobahn',
                      'Bungalow for Rent Latifabad',
                      'O+ Blood Donors',
                      'Traffic near Autobahn Flyover',
                      'Government Job Updates'
                    ].map((term, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setLocalSearchInput(term);
                          handleSearchSubmit(term);
                        }}
                        className="text-xs bg-stone-800 hover:bg-amber-500 hover:text-stone-950 px-3 py-1.5 rounded-xl border border-stone-700 transition-all font-semibold"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* AI-Powered Smart Recommendation Block */}
              <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-2xl p-4 border border-amber-500/20 space-y-2">
                <span className="flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-amber-500 uppercase">
                  <Sparkle size={12} className="text-amber-500 animate-pulse" /> AI smart recommendations
                </span>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Try asking things like: <span className="font-semibold text-white italic">"Find dental clinics near Autobahn road open after 6 PM"</span> or <span className="font-semibold text-white italic">"Is there heavy traffic near Shahi Bazar right now?"</span> to query the concierge instantly.
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL-SCREEN MOBILE NAV DRAWER EXPANSION */}
      <AnimatePresence>
        {showExploreMega && window.innerWidth < 1024 && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed inset-0 z-50 bg-white dark:bg-stone-900 flex flex-col p-6 overflow-y-auto lg:hidden"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-stone-150 dark:border-stone-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                  H
                </div>
                <h2 className="text-base font-extrabold text-stone-900 dark:text-white">Explore Categories</h2>
              </div>
              <button
                onClick={() => setShowExploreMega(false)}
                className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
              >
                <X size={18} />
              </button>
            </div>

            {/* Accordion Categorized Links */}
            <div className="space-y-6 pt-4 flex-1">
              {exploreColumns.map((col, idx) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-[10px] font-black text-amber-600 dark:text-amber-500 uppercase tracking-widest">
                    {col.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {col.items.map((item, keyIdx) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={keyIdx}
                          onClick={() => {
                            setActiveTab(item.tab);
                            setShowExploreMega(false);
                          }}
                          className="w-full flex items-center justify-between p-3 bg-stone-50 dark:bg-stone-850 hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800 rounded-xl text-left text-xs transition-all text-stone-700 dark:text-stone-200 font-bold"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 shrink-0">
                              <Icon size={14} />
                            </div>
                            <div>
                              <span>{item.name}</span>
                              <p className="text-[9px] text-stone-400 font-medium font-sans leading-none mt-0.5">{item.desc}</p>
                            </div>
                          </div>
                          <ArrowUpRight size={14} className="text-stone-300" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions at bottom */}
            <div className="border-t border-stone-150 dark:border-stone-800 pt-4 mt-6 space-y-2.5">
              <button
                onClick={() => {
                  setShowExploreMega(false);
                  setShowAddBizModal(true);
                }}
                className="w-full py-3 bg-amber-500 text-stone-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 shadow-md"
              >
                <Plus size={16} /> Register Local Business
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ADD BUSINESS OVERLAY MODAL */}
      <AnimatePresence>
        {showAddBizModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 max-w-xl w-full border border-stone-200 dark:border-stone-800 shadow-2xl relative space-y-4"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowAddBizModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 hover:text-stone-800 dark:text-stone-300 dark:hover:text-white"
              >
                <X size={16} />
              </button>

              <div className="space-y-1">
                <span className="px-2.5 py-0.5 bg-amber-100 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-900/30 text-amber-800 dark:text-amber-400 text-[9px] font-bold tracking-widest uppercase rounded-full">
                  Verified Local Merchant Registry
                </span>
                <h3 className="text-lg font-black tracking-tight text-stone-900 dark:text-white">
                  Add Your Local Business
                </h3>
                <p className="text-[11px] text-stone-500 leading-normal">
                  Publish your contact details, hours, and catalog for the residents of Latifabad, Qasimabad, and Saddar.
                </p>
              </div>

              {/* Success Screen inside modal */}
              {formSuccess ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-3 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 flex items-center justify-center animate-bounce">
                    <CheckCircle size={36} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-stone-900 dark:text-white">Listing Registered!</h4>
                    <p className="text-xs text-stone-500 mt-1">
                      Your business is now live inside the Hyderabad Hub Pages.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAddBizSubmit} className="space-y-3 text-xs">
                  {formError && (
                    <p className="bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 p-2.5 rounded-xl border border-red-200 dark:border-red-900/30 text-[11px]">
                      ⚠️ {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 dark:text-stone-300">Business Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Al-Madina Sweets" 
                        value={addBizForm.name} 
                        onChange={e => setAddBizForm({...addBizForm, name: e.target.value})}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 dark:text-stone-300">Category</label>
                      <select 
                        value={addBizForm.category} 
                        onChange={e => setAddBizForm({...addBizForm, category: e.target.value})}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all"
                      >
                        <option value="Bakery">Bakery / Sweets</option>
                        <option value="Cafe">Cafe / Tea Shop</option>
                        <option value="Restaurant">Restaurant</option>
                        <option value="Hospital">Hospital / Clinic</option>
                        <option value="Tech">IT Services / Repairs</option>
                        <option value="Supermarket">Supermarket / Grocery</option>
                        <option value="Boutique">Clothing Boutique</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 dark:text-stone-300">Phone Contact</label>
                      <input 
                        type="text" 
                        placeholder="e.g. +92 300 1234567" 
                        value={addBizForm.phone} 
                        onChange={e => setAddBizForm({...addBizForm, phone: e.target.value})}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 dark:text-stone-300">WhatsApp (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. +92 315 7654321" 
                        value={addBizForm.whatsapp} 
                        onChange={e => setAddBizForm({...addBizForm, whatsapp: e.target.value})}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all" 
                      />
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-stone-700 dark:text-stone-300">Complete Address</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Shop 4, Autobahn Road, Citizen Colony, Hyderabad" 
                        value={addBizForm.address} 
                        onChange={e => setAddBizForm({...addBizForm, address: e.target.value})}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all" 
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 dark:text-stone-300">Business Hours</label>
                      <input 
                        type="text" 
                        value={addBizForm.hours} 
                        onChange={e => setAddBizForm({...addBizForm, hours: e.target.value})}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 dark:text-stone-300">Key Services (Comma separated)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Rabri, Shahi Halwa, Cake Delivery" 
                        value={addBizForm.services} 
                        onChange={e => setAddBizForm({...addBizForm, services: e.target.value})}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all" 
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 dark:text-stone-300">About/Description</label>
                    <textarea 
                      placeholder="Briefly describe your products or specialty in Hyderabad..." 
                      rows={2} 
                      value={addBizForm.description} 
                      onChange={e => setAddBizForm({...addBizForm, description: e.target.value})}
                      className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white p-2 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-all"
                    ></textarea>
                  </div>

                  <div className="flex gap-2.5 pt-3">
                    <button 
                      type="button" 
                      onClick={() => setShowAddBizModal(false)}
                      className="w-1/2 py-2.5 border border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-850 rounded-xl font-bold transition-all text-stone-600 dark:text-stone-400"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="w-1/2 py-2.5 bg-amber-500 text-stone-950 hover:bg-amber-400 rounded-xl font-bold shadow-md transition-all"
                    >
                      Register Business
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
