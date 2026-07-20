import React, { useState, useEffect } from 'react';
import { Home, Compass, Search, MessageSquare, User } from 'lucide-react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { AIConcierge } from './components/AIConcierge';
import { Footer } from './components/Footer';

import {
  Job, Hospital, Doctor, Restaurant, EducationalInstitution, Hostel,
  RealEstateProperty, BusinessListing, EventListing, OfferDeal, NewsItem,
  EmergencyContact, BloodDonor, LostFoundItem, CommunityPost, BlogArticle,
  PrayerTimes, WeatherInfo, TrafficAlert, UserRole, Permission, UserAccount, ActivityLog
} from './types';

export default function App() {
  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Core navigation state
  const [activeTab, setActiveTab] = useState('Home');
  const [globalSearch, setGlobalSearch] = useState('');
  const [currentRole, setCurrentRole] = useState<UserRole>('user');

  // User Accounts for RBAC Management
  const [userAccounts, setUserAccounts] = useState<UserAccount[]>([
    { id: 'usr-1', name: 'Muntaha Sheikh', email: 'muntahasheikh991@gmail.com', role: 'super_admin', permissions: ['create_business', 'edit_business', 'delete_business', 'approve_content', 'manage_users', 'manage_settings', 'view_analytics', 'manage_ads'], status: 'Active' },
    { id: 'usr-2', name: 'Ali Memon', email: 'ali@hyderabadhub.com', role: 'business', permissions: ['create_business', 'edit_business', 'view_analytics'], status: 'Active' },
    { id: 'usr-3', name: 'Faraz Ghouri', email: 'faraz@gmail.com', role: 'moderator', permissions: ['approve_content'], status: 'Active' },
    { id: 'usr-4', name: 'Sania Qureshi', email: 'sania@gmail.com', role: 'user', permissions: [], status: 'Active' },
    { id: 'usr-5', name: 'Sajid Junejo', email: 'sajid@gmail.com', role: 'admin', permissions: ['create_business', 'edit_business', 'approve_content', 'manage_users', 'view_analytics'], status: 'Active' },
    { id: 'usr-6', name: 'Anonymous Guest', email: 'guest@hyderabadhub.com', role: 'guest', permissions: [], status: 'Active' }
  ]);

  // Activity logs state
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    { id: 'log-1', user: 'Muntaha Sheikh', role: 'Super Admin', action: 'Accessed Central Admin HQ', timestamp: '2026-07-20 02:30:11', target: 'System Dashboard', ip: '192.168.1.1' },
    { id: 'log-2', user: 'Faraz Ghouri', role: 'Moderator', action: 'Approved reviews batch', timestamp: '2026-07-20 02:15:43', target: 'Review Approvals', ip: '192.168.1.42' },
    { id: 'log-3', user: 'Ali Memon', role: 'Business Owner', action: 'Created new discount offer', timestamp: '2026-07-20 01:45:00', target: 'Royal Taj Discount Offer', ip: '192.168.2.11' }
  ]);

  // Database States loaded from full-stack API
  const [jobs, setJobs] = useState<Job[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [institutions, setInstitutions] = useState<EducationalInstitution[]>([]);
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [properties, setProperties] = useState<RealEstateProperty[]>([]);
  const [businesses, setBusinesses] = useState<BusinessListing[]>([]);
  const [events, setEvents] = useState<EventListing[]>([]);
  const [offers, setOffers] = useState<OfferDeal[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [emergency, setEmergency] = useState<EmergencyContact[]>([]);
  const [donors, setDonors] = useState<BloodDonor[]>([]);
  const [lostFound, setLostFound] = useState<LostFoundItem[]>([]);
  const [community, setCommunity] = useState<CommunityPost[]>([]);
  const [blogs, setBlogs] = useState<BlogArticle[]>([]);
  const [traffic, setTraffic] = useState<TrafficAlert[]>([]);
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [adminStats, setAdminStats] = useState<any>({
    usersCount: 0, businessesCount: 0, jobsCount: 0, estimatedPremiumRev: 0, ads: []
  });

  // Initial Fetching on Mount
  useEffect(() => {
    const loadAllData = async () => {
      try {
        const fetchAPI = async (endpoint: string) => {
          const res = await fetch(endpoint);
          return res.json();
        };

        const [
          jobsData, hospData, docsData, restsData, instsData, hostelsData,
          propsData, bizData, evsData, offersData, newsData, emergData,
          donorsData, lfData, commData, blogsData, trafficData, weatherData,
          prayersData, statsData
        ] = await Promise.all([
          fetchAPI('/api/jobs'),
          fetchAPI('/api/hospitals'),
          fetchAPI('/api/doctors'),
          fetchAPI('/api/restaurants'),
          fetchAPI('/api/institutions'),
          fetchAPI('/api/hostels'),
          fetchAPI('/api/properties'),
          fetchAPI('/api/businesses'),
          fetchAPI('/api/events'),
          fetchAPI('/api/offers'),
          fetchAPI('/api/news'),
          fetchAPI('/api/emergency'),
          fetchAPI('/api/donors'),
          fetchAPI('/api/lostfound'),
          fetchAPI('/api/community'),
          fetchAPI('/api/blogs'),
          fetchAPI('/api/traffic'),
          fetchAPI('/api/weather'),
          fetchAPI('/api/prayer-times'),
          fetchAPI('/api/admin/stats')
        ]);

        setJobs(jobsData);
        setHospitals(hospData);
        setDoctors(docsData);
        setRestaurants(restsData);
        setInstitutions(instsData);
        setHostels(hostelsData);
        setProperties(propsData);
        setBusinesses(bizData);
        setEvents(evsData);
        setOffers(offersData);
        setNews(newsData);
        setEmergency(emergData);
        setDonors(donorsData);
        setLostFound(lfData);
        setCommunity(commData);
        setBlogs(blogsData);
        setTraffic(trafficData);
        setWeather(weatherData);
        setPrayerTimes(prayersData);
        setAdminStats(statsData);
      } catch (err) {
        console.error('Error loading full-stack database logs:', err);
      }
    };

    loadAllData();
  }, []);

  // Sync admin stats whenever listings change locally (for realistic reactive feel)
  useEffect(() => {
    setAdminStats((prev: any) => ({
      ...prev,
      jobsCount: jobs.length,
      businessesCount: businesses.length,
    }));
  }, [jobs, businesses]);

  // ACTION CALLBACKS WITH SERVER PERSISTENCE

  const handleAddJob = async (newJob: Omit<Job, 'id' | 'postedDate'>) => {
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJob)
      });
      const saved = await res.json();
      setJobs(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddProperty = async (newProp: Omit<RealEstateProperty, 'id'>) => {
    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProp)
      });
      const saved = await res.json();
      setProperties(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddBusiness = async (newBiz: Omit<BusinessListing, 'id' | 'rating' | 'reviews' | 'isFeatured'>) => {
    try {
      const res = await fetch('/api/businesses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBiz)
      });
      const saved = await res.json();
      setBusinesses(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddReview = async (id: string, user: string, rating: number, comment: string) => {
    try {
      const res = await fetch(`/api/businesses/${id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, rating, comment })
      });
      const updatedBiz = await res.json();
      setBusinesses(prev => prev.map(b => b.id === id ? updatedBiz : b));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddEvent = async (newEvent: Omit<EventListing, 'id'>) => {
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEvent)
      });
      const saved = await res.json();
      setEvents(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddDonor = async (newDonor: Omit<BloodDonor, 'id' | 'lastDonation'>) => {
    try {
      const res = await fetch('/api/donors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDonor)
      });
      const saved = await res.json();
      setDonors(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddLostFound = async (newItem: Omit<LostFoundItem, 'id' | 'date'>) => {
    try {
      const res = await fetch('/api/lostfound', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem)
      });
      const saved = await res.json();
      setLostFound(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCommunityPost = async (newPost: Omit<CommunityPost, 'id' | 'date' | 'likes' | 'replies'>) => {
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost)
      });
      const saved = await res.json();
      setCommunity(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddReply = async (id: string, author: string, content: string) => {
    try {
      const res = await fetch(`/api/community/${id}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, content })
      });
      const savedPost = await res.json();
      setCommunity(prev => prev.map(p => p.id === id ? savedPost : p));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLikePost = async (id: string) => {
    try {
      const res = await fetch(`/api/community/${id}/likes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const savedPost = await res.json();
      setCommunity(prev => prev.map(p => p.id === id ? savedPost : p));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTrafficAlert = async (newAlert: Omit<TrafficAlert, 'id' | 'date'>) => {
    try {
      const res = await fetch('/api/traffic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAlert)
      });
      const saved = await res.json();
      setTraffic(prev => [saved, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100/50 flex flex-col font-sans text-stone-850 pb-16 md:pb-0">
      
      {/* Top Banner Navigation */}
      <Header
        weather={weather}
        prayer={prayerTimes}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        globalSearch={globalSearch}
        setGlobalSearch={setGlobalSearch}
        triggerAISuggestion={(term) => {
          setActiveTab('Businesses');
        }}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        onAddBusiness={handleAddBusiness}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
          currentRole={currentRole}
          setCurrentRole={setCurrentRole}
        />

        {/* Primary View Area */}
        <main className="flex-1 overflow-x-hidden">
          <DashboardView
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            globalSearch={globalSearch}
            setGlobalSearch={setGlobalSearch}
            jobs={jobs}
            hospitals={hospitals}
            doctors={doctors}
            restaurants={restaurants}
            institutions={institutions}
            hostels={hostels}
            properties={properties}
            businesses={businesses}
            events={events}
            offers={offers}
            news={news}
            emergency={emergency}
            donors={donors}
            lostFound={lostFound}
            community={community}
            blogs={blogs}
            traffic={traffic}
            weather={weather}
            prayerTimes={prayerTimes}
            adminStats={adminStats}
            currentRole={currentRole}
            setCurrentRole={setCurrentRole}
            userAccounts={userAccounts}
            setUserAccounts={setUserAccounts}
            activityLogs={activityLogs}
            setActivityLogs={setActivityLogs}
            onAddJob={handleAddJob}
            onAddProperty={handleAddProperty}
            onAddBusiness={handleAddBusiness}
            onAddReview={handleAddReview}
            onAddEvent={handleAddEvent}
            onAddDonor={handleAddDonor}
            onAddLostFound={handleAddLostFound}
            onAddCommunityPost={handleAddCommunityPost}
            onAddReply={handleAddReply}
            onLikePost={handleLikePost}
            onAddTrafficAlert={handleAddTrafficAlert}
          />
        </main>
      </div>

      {/* Floating AI Local Concierge (Gemini-powered) */}
      <AIConcierge currentTab={activeTab} globalSearch={globalSearch} />

      {/* Footer Details */}
      <Footer setActiveTab={setActiveTab} />

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-stone-200/80 px-4 py-1.5 z-40 flex items-center justify-around shadow-[0_-4px_12px_rgba(0,0,0,0.05)] pb-safe">
        {[
          { id: 'Home', name: 'Home', icon: Home, action: () => setActiveTab('Home') },
          { id: 'Explore', name: 'Explore', icon: Compass, action: () => setActiveTab('Businesses') },
          { id: 'Search', name: 'Search', icon: Search, action: () => {
              const searchBtn = document.querySelector('[title="Search Hyderabad Hub..."]') as HTMLButtonElement;
              if (searchBtn) {
                searchBtn.click();
              }
            }
          },
          { id: 'Community', name: 'Community', icon: MessageSquare, action: () => setActiveTab('Community') },
          { id: 'Profile', name: 'Profile', icon: User, action: () => setActiveTab('User Dashboard') }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || 
                           (item.id === 'Explore' && activeTab === 'Businesses') || 
                           (item.id === 'Profile' && (activeTab === 'User Dashboard' || activeTab === 'Business Dashboard' || activeTab === 'Admin Panel'));
          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 min-h-[44px] min-w-[44px] cursor-pointer ${
                isActive ? 'text-amber-600 font-bold' : 'text-stone-550 hover:text-amber-500'
              }`}
            >
              <Icon size={18} className={isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
              <span className="text-[9px] mt-0.5 tracking-tight font-semibold">{item.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
