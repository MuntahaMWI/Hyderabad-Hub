import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Compass,
  Briefcase,
  Building,
  Utensils,
  Activity,
  GraduationCap,
  MapPin,
  Calendar,
  Tag,
  Newspaper,
  Users,
  Heart,
  HelpCircle,
  CloudSun,
  AlertTriangle,
  Clock,
  Flame,
  Star,
  ChevronRight,
  ChevronLeft,
  X,
  Search,
  Plus,
  Settings,
  LogOut,
  Sparkles,
  Map,
  TrendingUp,
  User,
  MapPinned,
  ChevronDown,
  Bell,
  Shield,
  ShieldAlert,
  BarChart3,
  UserCheck,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../types';

interface SidebarItem {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  tab: string;
  badge?: string;
  badgeColor?: string;
  badgeCount?: number;
}

interface SidebarSection {
  id: string;
  title: string;
  items: SidebarItem[];
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean; // Mobile open state
  setIsOpen: (open: boolean) => void; // Mobile setter
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen,
  currentRole,
  setCurrentRole
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedArea, setSelectedArea] = useState('All Areas');
  const [showAreaDropdown, setShowAreaDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  
  // Collapse state for desktop, persists in localStorage
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebar_collapsed');
    return saved === 'true';
  });

  const toggleCollapse = () => {
    setIsCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('sidebar_collapsed', String(next));
      return next;
    });
  };

  const handleNavClick = (tabName: string) => {
    setActiveTab(tabName);
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
      if (areaRef.current && !areaRef.current.contains(event.target as Node)) {
        setShowAreaDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Hyderabad Local Areas list
  const hyderabadAreas = [
    'All Areas',
    'Autobahn Road',
    'Saddar',
    'Latifabad',
    'Qasimabad',
    'Citizen Colony',
    'Gorakh Hill (Base)',
    'Hirabad'
  ];

  // Structured sidebar navigation items dynamically loaded based on role
  const sections: SidebarSection[] = (() => {
    if (currentRole === 'super_admin' || currentRole === 'admin') {
      return [
        {
          id: 'admin_dashboard',
          title: 'Admin Command',
          items: [
            { id: 'Admin Panel', name: 'Overview & Analytics', icon: BarChart3, tab: 'Admin Panel' },
          ]
        },
        {
          id: 'content_mgmt',
          title: 'Platform Content',
          items: [
            { id: 'Businesses', name: 'Manage Listings', icon: Building, tab: 'Businesses', badge: 'Active' },
            { id: 'Restaurants', name: 'Manage Restaurants', icon: Utensils, tab: 'Restaurants' },
            { id: 'Healthcare', name: 'Manage Doctors', icon: Activity, tab: 'Doctors' },
            { id: 'Education', name: 'Manage Schools', icon: GraduationCap, tab: 'Schools' },
            { id: 'Property', name: 'Manage Properties', icon: MapPin, tab: 'Real Estate' },
            { id: 'Jobs', name: 'Manage Jobs', icon: Briefcase, tab: 'Jobs' },
            { id: 'Events', name: 'Manage Events', icon: Calendar, tab: 'Events' },
            { id: 'News', name: 'Manage Local News', icon: Newspaper, tab: 'News' },
            { id: 'Community', name: 'Manage Forums', icon: Users, tab: 'Community' },
            { id: 'Blood Donors', name: 'Manage Donors', icon: Heart, tab: 'Blood Donors' },
            { id: 'Lost & Found', name: 'Manage Claimants', icon: HelpCircle, tab: 'Lost & Found' },
          ]
        },
        {
          id: 'resident_views',
          title: 'Resident Portal',
          items: [
            { id: 'Home', name: 'Home View', icon: Home, tab: 'Home' },
            { id: 'Explore', name: 'Explore Listings', icon: Compass, tab: 'Businesses' },
            { id: 'Traffic', name: 'Road Broadcasts', icon: AlertTriangle, tab: 'Traffic' }
          ]
        }
      ];
    } else if (currentRole === 'moderator') {
      return [
        {
          id: 'mod_control',
          title: 'Moderator Desk',
          items: [
            { id: 'Moderator Dashboard', name: 'Moderation Feed', icon: Shield, tab: 'Moderator Dashboard', badge: 'Active', badgeColor: 'bg-indigo-600 text-white' },
          ]
        },
        {
          id: 'community_control',
          title: 'Moderated Services',
          items: [
            { id: 'Community', name: 'Resident Forums', icon: Users, tab: 'Community' },
            { id: 'News', name: 'Local Circulars', icon: Newspaper, tab: 'News' },
            { id: 'Lost & Found', name: 'Lost & Found Claims', icon: HelpCircle, tab: 'Lost & Found' },
            { id: 'Reviews', name: 'Reviews Audit', icon: Star, tab: 'Businesses' }
          ]
        },
        {
          id: 'resident_views',
          title: 'Resident Portal',
          items: [
            { id: 'Home', name: 'Home View', icon: Home, tab: 'Home' },
            { id: 'Explore', name: 'Explore Listings', icon: Compass, tab: 'Businesses' }
          ]
        }
      ];
    } else if (currentRole === 'business') {
      return [
        {
          id: 'business_control',
          title: 'Merchant Desk',
          items: [
            { id: 'Business Dashboard', name: 'Business Hub', icon: Building, tab: 'Business Dashboard', badge: 'Active' },
            { id: 'Offers', name: 'Promos & Offers', icon: Tag, tab: 'Deals' },
          ]
        },
        {
          id: 'resident_views',
          title: 'Resident Portal',
          items: [
            { id: 'Home', name: 'Home Feed', icon: Home, tab: 'Home' },
            { id: 'Explore', name: 'Explore Listings', icon: Compass, tab: 'Businesses' },
            { id: 'News', name: 'Local News', icon: Newspaper, tab: 'News' }
          ]
        }
      ];
    } else if (currentRole === 'guest') {
      return [
        {
          id: 'guest_discover',
          title: 'City Companion',
          items: [
            { id: 'Home', name: 'Home Feed', icon: Home, tab: 'Home' },
            { id: 'Explore', name: 'Explore City', icon: Compass, tab: 'Businesses' },
            { id: 'Trending', name: 'Trending Circulars', icon: TrendingUp, tab: 'News', badge: 'Guest' },
          ]
        },
        {
          id: 'guest_services',
          title: 'Services (Read Only)',
          items: [
            { id: 'Businesses', name: 'Local Businesses', icon: Building, tab: 'Businesses' },
            { id: 'Restaurants', name: 'Fine Dining', icon: Utensils, tab: 'Restaurants' },
            { id: 'Healthcare', name: 'Doctors & Care', icon: Activity, tab: 'Doctors' },
            { id: 'Education', name: 'Academic Camps', icon: GraduationCap, tab: 'Schools' },
            { id: 'Property', name: 'Real Estate Listings', icon: MapPin, tab: 'Real Estate' },
            { id: 'Events', name: 'Upcoming Events', icon: Calendar, tab: 'Events' }
          ]
        },
        {
          id: 'guest_community',
          title: 'Community (Read Only)',
          items: [
            { id: 'News', name: 'Local News Feed', icon: Newspaper, tab: 'News' },
            { id: 'Community', name: 'Forums & Discussions', icon: Users, tab: 'Community' },
            { id: 'Blood Donors', name: 'Blood Bank Directory', icon: Heart, tab: 'Blood Donors' },
            { id: 'Lost & Found', name: 'Local Claims Log', icon: HelpCircle, tab: 'Lost & Found' }
          ]
        }
      ];
    } else {
      // Normal Resident User role sections
      return [
        {
          id: 'discover',
          title: 'Discover',
          items: [
            { id: 'Home', name: 'Home', icon: Home, tab: 'Home' },
            { id: 'Explore', name: 'Explore City', icon: Compass, tab: 'Businesses' },
            { id: 'Trending', name: 'Trending', icon: TrendingUp, tab: 'News', badge: 'Hot', badgeColor: 'bg-orange-500 text-white' },
            { id: 'Nearby', name: 'Nearby Places', icon: MapPinned, tab: 'Businesses' }
          ]
        },
        {
          id: 'services',
          title: 'Services',
          items: [
            { id: 'Jobs', name: 'Jobs Feed', icon: Briefcase, tab: 'Jobs', badge: 'New', badgeColor: 'bg-blue-500 text-white' },
            { id: 'Businesses', name: 'Businesses', icon: Building, tab: 'Businesses' },
            { id: 'Restaurants', name: 'Restaurants', icon: Utensils, tab: 'Restaurants' },
            { id: 'Healthcare', name: 'Healthcare', icon: Activity, tab: 'Doctors' },
            { id: 'Education', name: 'Education', icon: GraduationCap, tab: 'Schools' },
            { id: 'Property', name: 'Property', icon: MapPin, tab: 'Real Estate' },
            { id: 'Events', name: 'Events', icon: Calendar, tab: 'Events' }
          ]
        },
        {
          id: 'community',
          title: 'Community',
          items: [
            { id: 'News', name: 'Local News', icon: Newspaper, tab: 'News' },
            { id: 'Community', name: 'Community Discussions', icon: Users, tab: 'Community' },
            { id: 'Blood Donors', name: 'Blood Donors', icon: Heart, tab: 'Blood Donors', badge: 'Critical', badgeColor: 'bg-red-500 text-white animate-pulse' },
            { id: 'Lost & Found', name: 'Lost & Found', icon: HelpCircle, tab: 'Lost & Found' },
            { id: 'Reviews', name: 'Reviews', icon: Star, tab: 'Businesses' }
          ]
        },
        {
          id: 'utilities',
          title: 'City Utilities',
          items: [
            { id: 'Weather', name: 'Weather Forecast', icon: CloudSun, tab: 'Weather' },
            { id: 'Traffic', name: 'Traffic Advisories', icon: AlertTriangle, tab: 'Traffic' },
            { id: 'Prayer Times', name: 'Prayer Times', icon: Clock, tab: 'Prayer Times' },
            { id: 'Emergency', name: 'Emergency Lines', icon: Flame, tab: 'Emergency' }
          ]
        }
      ];
    }
  })();

  // Quick suggestions for the search box
  const searchSuggestions = [
    { text: 'Bombay Bakery', tab: 'Businesses' },
    { text: 'Biryani places', tab: 'Restaurants' },
    { text: 'LUMHS Medical Clinic', tab: 'Doctors' },
    { text: 'Plots for Sale', tab: 'Real Estate' },
    { text: 'SPSC Jobs', tab: 'Jobs' }
  ];

  // Filter sections in real-time based on sidebar search query
  const filteredSections = sections.map(section => {
    const items = section.items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tab.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...section, items };
  }).filter(section => section.items.length > 0);

  const getIsActive = (item: SidebarItem) => {
    return activeTab === item.tab;
  };

  const getItemClasses = (item: SidebarItem) => {
    const isActive = getIsActive(item);
    if (isCollapsed) {
      return `relative flex items-center justify-center p-3 rounded-2xl transition-all duration-300 group/item ${
        isActive
          ? 'bg-amber-500 text-white shadow-md shadow-amber-500/10 scale-[1.03] font-black'
          : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
      }`;
    }
    return `relative flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-[11px] font-bold tracking-wide transition-all duration-200 group/item ${
      isActive
        ? 'bg-amber-500/5 text-amber-900 border border-amber-200/40 shadow-3xs scale-[1.01] font-black'
        : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
    }`;
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-stone-950/20 backdrop-blur-xs lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR MAIN CONTAINER */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-white border-r border-stone-150 transition-all duration-300 shadow-xs flex flex-col ${
          isOpen
            ? 'translate-x-0 w-72'
            : '-translate-x-full lg:translate-x-0'
        } ${
          isCollapsed ? 'lg:w-22' : 'lg:w-72'
        } lg:sticky lg:top-[73px] lg:h-[calc(100vh-73px)] h-screen overflow-visible select-none`}
      >
        {/* Collapse Button (Desktop Only) */}
        <button
          onClick={toggleCollapse}
          className="hidden lg:flex absolute -right-3.5 top-6 bg-white border border-stone-200 shadow-md rounded-full p-1 z-50 hover:bg-stone-50 text-stone-500 hover:text-amber-600 transition-all duration-200 cursor-pointer"
          title={isCollapsed ? "Expand Navigation" : "Collapse Navigation"}
        >
          {isCollapsed ? <ChevronRight size={13} className="stroke-[2.5]" /> : <ChevronLeft size={13} className="stroke-[2.5]" />}
        </button>



        {/* 3. Navigation Sections */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar px-3.5 py-4 space-y-4">
          {filteredSections.map((section) => (
            <div key={section.id} className="space-y-1.5">
              {/* Category Header */}
              {!isCollapsed ? (
                <div className="flex items-center justify-between px-3 mb-1">
                  <h3 className="text-[9px] font-black tracking-widest text-stone-400 uppercase leading-relaxed">
                    {section.title}
                  </h3>
                  {section.id === 'discover' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                  )}
                </div>
              ) : (
                <div className="border-b border-stone-100 my-2.5 mx-2" />
              )}

              {/* Items List */}
              <div className="space-y-[3px]">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = getIsActive(item);
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.tab)}
                      className={getItemClasses(item)}
                    >
                      <div className="flex items-center gap-3">
                        {/* Interactive Left Indicator Line */}
                        {!isCollapsed && isActive && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-amber-500 rounded-r-md" />
                        )}
                        <Icon 
                          size={15} 
                          className={`transition-all duration-300 shrink-0 group-hover/item:scale-110 ${
                            isActive
                              ? 'text-amber-600'
                              : 'text-stone-500 group-hover/item:text-amber-600'
                          }`}
                        />
                        {!isCollapsed && (
                          <span className={`transition-colors duration-200 ${isActive ? 'text-amber-950 font-black' : 'text-stone-650 group-hover/item:text-stone-900'}`}>
                            {item.name}
                          </span>
                        )}
                      </div>

                      {/* Badges / Badge count */}
                      {!isCollapsed && item.badge && (
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                          item.badge === 'Critical'
                            ? 'bg-red-50 text-red-650 border border-red-100'
                            : item.badge === 'Hot'
                              ? 'bg-orange-50 text-orange-650 border border-orange-100'
                              : 'bg-amber-100 text-amber-800'
                        }`}>
                          {item.badge}
                        </span>
                      )}

                      {!isCollapsed && item.badgeCount && (
                        <span className="w-4 h-4 rounded-full bg-amber-500 text-white font-mono text-[9px] font-black flex items-center justify-center">
                          {item.badgeCount}
                        </span>
                      )}

                      {/* Collapse Tooltip */}
                      {isCollapsed && (
                        <div className="absolute left-16 scale-0 group-hover/item:scale-100 transition-all origin-left duration-150 bg-stone-900 text-white text-[10px] py-1.5 px-3 rounded-lg shadow-lg border border-stone-800 z-50 pointer-events-none whitespace-nowrap">
                          {item.name}
                          {item.badge && <span className="ml-1.5 text-amber-400 font-extrabold">({item.badge})</span>}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* 4. Featured Promo Card */}
          {!isCollapsed && (
            <div className="relative mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-4 text-left shadow-lg shadow-amber-500/10 group/promo">
              {/* Abstract decorative graphic circles */}
              <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-white/10 rounded-full blur-md pointer-events-none group-hover/promo:scale-110 transition-transform duration-300" />
              <div className="absolute -left-4 -top-4 w-12 h-12 bg-white/5 rounded-full blur-md pointer-events-none" />

              <div className="relative z-10">
                <span className="flex items-center gap-1.5 text-[8.5px] font-black text-amber-100 uppercase tracking-widest mb-1">
                  <Sparkles size={11} className="animate-pulse" /> Grow Your Business
                </span>
                <h4 className="text-[11px] font-black text-white leading-tight mt-0.5">
                  List your company on Hyderabad's Hub!
                </h4>
                <p className="text-[9.5px] text-amber-50/80 leading-normal mt-1 font-medium">
                  Boost your local reach & attract verified Sindhi customers daily.
                </p>
                <button
                  onClick={() => handleNavClick('User Dashboard')}
                  className="mt-3 bg-white text-stone-900 hover:bg-stone-50 text-[9px] font-black uppercase tracking-wider py-1.5 px-3 rounded-xl shadow-xs transition-all duration-200 active:scale-95 cursor-pointer flex items-center gap-1"
                >
                  <Plus size={10} className="stroke-[2.5]" /> Add Business
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 5. Fixed User Profile Card at Bottom */}
        <div className="p-4 border-t border-stone-100 bg-stone-50/70 shrink-0">
          {!isCollapsed ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Profile Image / Avatar */}
                  <div className={`relative w-9 h-9 rounded-xl border flex items-center justify-center font-extrabold shrink-0 ${
                    currentRole === 'super_admin' ? 'bg-rose-100 border-rose-200 text-rose-700' :
                    currentRole === 'admin' ? 'bg-orange-100 border-orange-200 text-orange-700' :
                    currentRole === 'moderator' ? 'bg-indigo-100 border-indigo-200 text-indigo-700' :
                    currentRole === 'business' ? 'bg-zinc-900 border-zinc-800 text-amber-400' :
                    currentRole === 'user' ? 'bg-amber-100 border-amber-200 text-amber-700' :
                    'bg-stone-100 border-stone-200 text-stone-600'
                  }`}>
                    {currentRole === 'super_admin' ? 'SA' :
                     currentRole === 'admin' ? 'AD' :
                     currentRole === 'moderator' ? 'MD' :
                     currentRole === 'business' ? 'BO' :
                     currentRole === 'user' ? 'SQ' : 'G'}
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="text-[11px] font-black text-stone-900 truncate">
                      {currentRole === 'super_admin' ? 'Muntaha Sheikh' :
                       currentRole === 'admin' ? 'Sajid Junejo' :
                       currentRole === 'moderator' ? 'Faraz Ghouri' :
                       currentRole === 'business' ? 'Ali Memon' :
                       currentRole === 'user' ? 'Sania Qureshi' : 'Anonymous Guest'}
                    </p>
                    <p className="text-[8.5px] text-stone-550 font-bold truncate capitalize">
                      {currentRole === 'super_admin' ? 'Super Admin' :
                       currentRole === 'admin' ? 'Hub Admin' :
                       currentRole === 'moderator' ? 'Moderator' :
                       currentRole === 'business' ? 'Merchant' :
                       currentRole === 'user' ? 'Resident' : 'Visitor Mode'}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if (currentRole === 'super_admin' || currentRole === 'admin') {
                      handleNavClick('Admin Panel');
                    } else if (currentRole === 'moderator') {
                      handleNavClick('Moderator Dashboard');
                    } else if (currentRole === 'business') {
                      handleNavClick('Business Dashboard');
                    } else {
                      handleNavClick('User Dashboard');
                    }
                  }}
                  className="text-[9.5px] font-black text-amber-600 hover:text-amber-700 cursor-pointer hover:underline shrink-0"
                >
                  View
                </button>
              </div>

              {/* Action Buttons Row */}
              <div className="flex items-center justify-between gap-1.5 border-t border-stone-200/50 pt-2 bg-transparent">
                <button
                  onClick={() => {
                    if (currentRole === 'super_admin' || currentRole === 'admin') {
                      handleNavClick('Admin Panel');
                    } else if (currentRole === 'moderator') {
                      handleNavClick('Moderator Dashboard');
                    } else if (currentRole === 'business') {
                      handleNavClick('Business Dashboard');
                    } else {
                      handleNavClick('User Dashboard');
                    }
                  }}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold text-stone-650 hover:bg-stone-100 hover:text-stone-900 transition-all cursor-pointer border border-stone-200/40"
                  title="Dashboard Portal"
                >
                  <Settings size={11} />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => {
                    setCurrentRole('guest');
                    handleNavClick('Home');
                  }}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold text-red-650 hover:bg-red-50 hover:text-red-700 transition-all cursor-pointer border border-red-200/20"
                  title="Logout to Guest"
                >
                  <LogOut size={11} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <button 
                onClick={() => {
                  if (currentRole === 'super_admin' || currentRole === 'admin') {
                    handleNavClick('Admin Panel');
                  } else if (currentRole === 'moderator') {
                    handleNavClick('Moderator Dashboard');
                  } else if (currentRole === 'business') {
                    handleNavClick('Business Dashboard');
                  } else {
                    handleNavClick('User Dashboard');
                  }
                }}
                className={`relative w-9 h-9 rounded-xl border flex items-center justify-center font-extrabold shrink-0 cursor-pointer ${
                  currentRole === 'super_admin' ? 'bg-rose-100 border-rose-200 text-rose-700' :
                  currentRole === 'admin' ? 'bg-orange-100 border-orange-200 text-orange-700' :
                  currentRole === 'moderator' ? 'bg-indigo-100 border-indigo-200 text-indigo-700' :
                  currentRole === 'business' ? 'bg-zinc-900 border-zinc-800 text-amber-400' :
                  currentRole === 'user' ? 'bg-amber-100 border-amber-200 text-amber-700' :
                  'bg-stone-100 border-stone-200 text-stone-600'
                }`}
                title="View Dashboard Portal"
              >
                {currentRole === 'super_admin' ? 'SA' :
                 currentRole === 'admin' ? 'AD' :
                 currentRole === 'moderator' ? 'MD' :
                 currentRole === 'business' ? 'BO' :
                 currentRole === 'user' ? 'SQ' : 'G'}
                <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border border-white rounded-full" />
              </button>
              <button 
                onClick={() => {
                  setCurrentRole('guest');
                  handleNavClick('Home');
                }}
                className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                title="Logout to Guest"
              >
                <LogOut size={13} />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
