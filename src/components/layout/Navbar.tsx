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
            <Link to="/" className="flex items-center gap-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm" aria-label="Fiverr Homepage">
              <span className="text-3xl font-black tracking-tighter" aria-hidden="true">
                fiverr<span className="text-green-500">.</span>
              </span>
            </Link>

            {(!isHome || isScrolled) && (
              <form role="search" className="hidden md:flex items-center relative w-full max-w-md">
                <label htmlFor="nav-search" className="sr-only">Search for services</label>
                <input
                  id="nav-search"
                  type="search"
                  placeholder="What service are you looking for today?"
                  className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-4 focus:ring-green-500 focus:border-transparent text-sm text-slate-900"
                />
                <button type="submit" aria-label="Submit search" className="absolute right-0 top-0 h-full px-3 bg-slate-900 text-white rounded-r-md hover:bg-slate-800 transition-colors focus:outline-none focus:ring-4 focus:ring-green-500">
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          <nav className="hidden md:flex items-center gap-6 font-medium text-sm" aria-label="Main Navigation">
            <Link to="/search?q=student+help" className="text-green-600 hover:text-green-700 font-bold transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Student Hub</Link>
            <Link to="/search" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Explore</Link>
            <Link to="/search?lang=en" className="hover:text-green-500 transition-colors flex items-center gap-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1" aria-label="Change language, currently English">
              English
            </Link>
            <Link to="/onboarding" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Become a Seller</Link>
            <Link to="/login" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Sign In</Link>
            <Link
              to="/login"
              className={cn(
                "px-5 py-2 rounded-md border transition-all font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500",
                isHome && !isScrolled
                  ? "border-white hover:bg-white hover:text-slate-900"
                  : "border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
              )}
            >
              Join
            </Link>
          </nav>

          <div className="md:hidden flex items-center gap-4">
            <button aria-label="Open search" className="p-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-md">
              <Search className="w-6 h-6" aria-hidden="true" />
            </button>
            <button aria-label="Open menu" className="p-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-md">
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Categories Subnav */}
      {(!isHome || isScrolled) && (
        <nav aria-label="Categories Navigation" className="hidden md:block border-t border-gray-200 bg-white text-slate-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center justify-between py-3 text-sm overflow-x-auto no-scrollbar whitespace-nowrap gap-6">
              <li><Link to="/search?q=graphics" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Graphics & Design</Link></li>
              <li><Link to="/search?q=programming" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Programming & Tech</Link></li>
              <li><Link to="/search?q=marketing" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Digital Marketing</Link></li>
              <li><Link to="/search?q=video" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Video & Animation</Link></li>
              <li><Link to="/search?q=writing" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Writing & Translation</Link></li>
              <li><Link to="/search?q=music" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Music & Audio</Link></li>
              <li><Link to="/search?q=business" className="hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Business</Link></li>
              <li><Link to="/search?q=student+tutoring" className="text-green-600 font-bold hover:text-green-700 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 rounded-sm px-1">Student Tutoring</Link></li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
