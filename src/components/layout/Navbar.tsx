import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, Bell, MessageSquare, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = cn(
    'fixed top-0 w-full z-50 transition-all duration-300 border-b',
    isHome && !isScrolled
      ? 'bg-transparent border-transparent text-white'
      : 'bg-white border-gray-200 text-slate-900 shadow-sm'
  );

  return (
    <header className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-3xl font-black tracking-tighter">
                fiverr<span className="text-green-500">.</span>
              </span>
            </Link>

            {(!isHome || isScrolled) && (
              <div className="hidden md:flex items-center relative w-full max-w-md">
                <input
                  type="text"
                  placeholder="What service are you looking for today?"
                  className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm text-slate-900"
                />
                <button className="absolute right-0 top-0 h-full px-3 bg-slate-900 text-white rounded-r-md hover:bg-slate-800 transition-colors">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
            <Link to="/search" className="hover:text-green-500 transition-colors">Explore</Link>
            <Link to="/search?lang=en" className="hover:text-green-500 transition-colors flex items-center gap-1">
              English
            </Link>
            <Link to="/onboarding" className="hover:text-green-500 transition-colors">Become a Seller</Link>
            <Link to="/login" className="hover:text-green-500 transition-colors">Sign In</Link>
            <Link
              to="/login"
              className={cn(
                "px-5 py-2 rounded-md border transition-all font-semibold",
                isHome && !isScrolled
                  ? "border-white hover:bg-white hover:text-slate-900"
                  : "border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
              )}
            >
              Join
            </Link>
          </nav>

          <div className="md:hidden flex items-center gap-4">
            <button className="p-2">
              <Search className="w-6 h-6" />
            </button>
            <button className="p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Categories Subnav */}
      {(!isHome || isScrolled) && (
        <div className="hidden md:block border-t border-gray-200 bg-white text-slate-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center justify-between py-3 text-sm overflow-x-auto no-scrollbar whitespace-nowrap gap-6">
              <li className="hover:text-green-500 cursor-pointer transition-colors">Graphics & Design</li>
              <li className="hover:text-green-500 cursor-pointer transition-colors">Programming & Tech</li>
              <li className="hover:text-green-500 cursor-pointer transition-colors">Digital Marketing</li>
              <li className="hover:text-green-500 cursor-pointer transition-colors">Video & Animation</li>
              <li className="hover:text-green-500 cursor-pointer transition-colors">Writing & Translation</li>
              <li className="hover:text-green-500 cursor-pointer transition-colors">Music & Audio</li>
              <li className="hover:text-green-500 cursor-pointer transition-colors">Business</li>
              <li className="hover:text-green-500 cursor-pointer transition-colors">AI Services</li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
