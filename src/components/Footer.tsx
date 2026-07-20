import React from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Sparkles } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [subscribed, setSubscribed] = React.useState(false);

  return (
    <footer className="bg-stone-50 text-stone-600 mt-12 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo and Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setActiveTab('Home')}>
              <span className="text-2xl font-black tracking-tight text-stone-900">
                Hyderabad<span className="text-amber-600">Hub</span>
              </span>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed">
              Everything Hyderabad in One Place. Discover local jobs, premium businesses, upcoming events, hospital contacts, and connect with fellow residents on the ultimate hyperlocal companion platform.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 bg-white hover:bg-amber-500 hover:text-stone-950 rounded-lg text-stone-500 transition-all border border-stone-200/60 shadow-xs">
                <Facebook size={16} />
              </a>
              <a href="#" className="p-2 bg-white hover:bg-amber-500 hover:text-stone-950 rounded-lg text-stone-500 transition-all border border-stone-200/60 shadow-xs">
                <Twitter size={16} />
              </a>
              <a href="#" className="p-2 bg-white hover:bg-amber-500 hover:text-stone-950 rounded-lg text-stone-500 transition-all border border-stone-200/60 shadow-xs">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Directory Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-stone-800 uppercase">Hyperlocal Directories</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => setActiveTab('Jobs')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Jobs</button>
              <button onClick={() => setActiveTab('Businesses')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Businesses</button>
              <button onClick={() => setActiveTab('Restaurants')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Restaurants</button>
              <button onClick={() => setActiveTab('Hospitals')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Hospitals</button>
              <button onClick={() => setActiveTab('Doctors')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Doctors</button>
              <button onClick={() => setActiveTab('Schools')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Schools</button>
              <button onClick={() => setActiveTab('Real Estate')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Properties</button>
              <button onClick={() => setActiveTab('Events')} className="text-left text-stone-500 hover:text-amber-600 transition-all font-medium">Events</button>
            </div>
          </div>

          {/* Quick Emergency Helplines */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-red-600 uppercase">Emergency Numbers</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex justify-between items-center bg-white p-2 rounded-lg border border-stone-200/60 shadow-2xs">
                <span className="font-semibold text-stone-700">Police Assistance</span>
                <span className="text-red-600 font-mono font-bold">15</span>
              </li>
              <li className="flex justify-between items-center bg-white p-2 rounded-lg border border-stone-200/60 shadow-2xs">
                <span className="font-semibold text-stone-700">Ambulance (Edhi)</span>
                <span className="text-red-600 font-mono font-bold">115</span>
              </li>
              <li className="flex justify-between items-center bg-white p-2 rounded-lg border border-stone-200/60 shadow-2xs">
                <span className="font-semibold text-stone-700">Fire Brigade</span>
                <span className="text-red-600 font-mono font-bold">16</span>
              </li>
              <li className="flex justify-between items-center bg-white p-2 rounded-lg border border-stone-200/60 shadow-2xs">
                <span className="font-semibold text-stone-700">HESCO Complaint</span>
                <span className="text-amber-600 font-mono font-bold">118</span>
              </li>
            </ul>
          </div>

          {/* Local Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-stone-800 uppercase">Hyderabad Digest</h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              Subscribe to our weekly local circular to get new jobs, discount coupon releases, and upcoming community events in Hyderabad.
            </p>
            {subscribed ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold">
                🎉 Shukriya! You have subscribed successfully.
              </div>
            ) : (
              <form 
                onSubmit={(e) => { 
                  e.preventDefault(); 
                  setSubscribed(true); 
                }} 
                className="flex gap-2"
              >
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  className="flex-1 bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 shadow-2xs"
                />
                <button
                  type="submit"
                  className="bg-stone-900 hover:bg-amber-600 hover:text-stone-950 text-white px-3 rounded-xl transition-all flex items-center justify-center shadow-xs cursor-pointer"
                >
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>

        </div>

        <div className="border-t border-stone-200/80 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500">
          <p>© 2026 Hyderabad Hub. Built with care for Hyderabad, Sindh.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <button onClick={() => setActiveTab('About')} className="hover:text-stone-800 transition-all font-medium">About Us</button>
            <button onClick={() => setActiveTab('Contact')} className="hover:text-stone-800 transition-all font-medium">Contact Support</button>
            <a href="#" className="hover:text-stone-800 transition-all font-medium">Privacy Policy</a>
            <a href="#" className="hover:text-stone-800 transition-all font-bold text-amber-600 flex items-center gap-1">
              <Sparkles size={11} /> Jiye Sindh
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
