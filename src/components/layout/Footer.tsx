import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <nav aria-label="Categories">
            <h4 className="font-bold text-slate-900 mb-4">Categories</h4>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Graphics & Design</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Digital Marketing</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Writing & Translation</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Video & Animation</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Music & Audio</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Programming & Tech</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Data</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Business</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Lifestyle</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Photography</Link></li>
              <li><Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">End-to-End Projects</Link></li>
            </ul>
          </nav>
          <nav aria-label="About">
            <h4 className="font-bold text-slate-900 mb-4">About</h4>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Careers</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Press & News</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Partnerships</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Terms of Service</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Intellectual Property Claims</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Investor Relations</Link></li>
            </ul>
          </nav>
          <nav aria-label="Support and Education">
            <h4 className="font-bold text-slate-900 mb-4">Support and Education</h4>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Help & Support</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Trust & Safety</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Selling on Fiverr</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Buying on Fiverr</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Fiverr Guides</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Fiverr Workspace</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Learn</Link></li>
            </ul>
          </nav>
          <nav aria-label="Community">
            <h4 className="font-bold text-slate-900 mb-4">Community</h4>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Customer Success Stories</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Community Hub</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Forum</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Events</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Blog</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Influencers</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Affiliates</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Podcasts</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Invite a Friend</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Become a Seller</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Community Standards</Link></li>
            </ul>
          </nav>
          <nav aria-label="Business Solutions">
            <h4 className="font-bold text-slate-900 mb-4">Business Solutions</h4>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">About Business Solutions</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Fiverr Pro</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Fiverr Certified</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Fiverr Enterprise</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">ClearVoice</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Working Not Working</Link></li>
              <li><Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Contact Sales</Link></li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-black tracking-tighter text-slate-400">
              fiverr<span className="text-slate-400">.</span>
            </span>
            <span className="text-slate-400 text-sm">
              © Fiverr International Ltd. {new Date().getFullYear()}
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400">
              <a href="#" className="hover:text-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm" aria-label="Twitter"><Twitter className="w-5 h-5" aria-hidden="true" /></a>
              <a href="#" className="hover:text-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm" aria-label="Facebook"><Facebook className="w-5 h-5" aria-hidden="true" /></a>
              <a href="#" className="hover:text-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm" aria-label="LinkedIn"><Linkedin className="w-5 h-5" aria-hidden="true" /></a>
              <a href="#" className="hover:text-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm" aria-label="Instagram"><Instagram className="w-5 h-5" aria-hidden="true" /></a>
            </div>
            
            <div className="flex items-center gap-4 text-slate-600 text-sm font-medium">
              <button className="flex items-center gap-2 hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm" aria-label="Change language, currently English">
                <Globe className="w-4 h-4" aria-hidden="true" />
                English
              </button>
              <button className="hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm" aria-label="Change currency, currently US Dollars">
                $ USD
              </button>
              <button className="hover:text-slate-900 transition-colors border border-slate-300 rounded-full w-8 h-8 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500" aria-label="Accessibility settings">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8C0 12.42 3.58 16 8 16C12.42 16 16 12.42 16 8C16 3.58 12.42 0 8 0ZM8 1.5C9.38 1.5 10.5 2.62 10.5 4C10.5 5.38 9.38 6.5 8 6.5C6.62 6.5 5.5 5.38 5.5 4C5.5 2.62 6.62 1.5 8 1.5ZM8 14.5C5.46 14.5 3.27 12.98 2.17 10.87C2.17 10.87 2.18 10.86 2.18 10.86C2.28 10.74 2.45 10.61 2.67 10.49C3.15 10.22 3.86 9.92 4.71 9.68C5.56 9.44 6.5 9.27 7.42 9.17C7.61 9.15 7.8 9.14 8 9.14C8.2 9.14 8.39 9.15 8.58 9.17C9.5 9.27 10.44 9.44 11.29 9.68C12.14 9.92 12.85 10.22 13.33 10.49C13.55 10.61 13.72 10.74 13.82 10.86C13.82 10.86 13.83 10.87 13.83 10.87C12.73 12.98 10.54 14.5 8 14.5Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
