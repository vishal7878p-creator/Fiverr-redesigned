import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Star, ChevronDown, Filter, Heart, Menu } from 'lucide-react';
import { motion } from 'motion/react';

const MOCK_RESULTS = Array.from({ length: 12 }).map((_, i) => ({
  id: `gig-${i}`,
  title: [
    'I will design a modern minimalist logo for your business',
    'I will build a responsive React website or web app',
    'I will write SEO optimized blog posts and articles',
    'I will manage your social media accounts',
    'I will create custom illustrations for your project',
    'I will edit your YouTube videos professionally'
  ][i % 6],
  freelancer: ['Sarah Jenkins', 'David Chen', 'Emma Wilson', 'Alex Rivera', 'Michael Scott', 'Pam Beesly'][i % 6],
  rating: (4.5 + Math.random() * 0.5).toFixed(1),
  reviews: Math.floor(Math.random() * 2000) + 50,
  price: Math.floor(Math.random() * 200) + 15,
  image: `https://images.unsplash.com/photo-${[
    '1626785774573-4b799315345d',
    '1555066931-4365d14bab8c',
    '1455390582262-044cdead2708',
    '1611162616305-c69b3fa7fbe0',
    '1561070791-2526d30994b5',
    '1574717024653-61fd2cf4d44d'
  ][i % 6]}?auto=format&fit=crop&q=80&w=600&h=400`,
  avatar: `https://images.unsplash.com/photo-${[
    '1494790108377-be9c29b29330',
    '1507003211169-0a1dd7228f2d',
    '1438761681033-6461ffad8d80',
    '1500648767791-00dcc994a43e',
    '1472099645785-5658abf4ff4e',
    '1544005313-94ddf0286df2'
  ][i % 6]}?auto=format&fit=crop&q=80&w=100&h=100`,
  level: ['Level 1 Seller', 'Level 2 Seller', 'Top Rated Seller'][Math.floor(Math.random() * 3)],
  pro: Math.random() > 0.8
}));

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || 'All Services';
  const [sortBy, setSortBy] = useState('Recommended');

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <Link to="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{query}</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Results for "{query}"</h1>
        <p className="text-slate-500">Explore the boundaries of art and technology with Fiverr's AI artists</p>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-y border-gray-200 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-semibold text-slate-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">
            Category <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-semibold text-slate-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">
            Service Options <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-semibold text-slate-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">
            Seller Details <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-semibold text-slate-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">
            Budget <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-semibold text-slate-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">
            Delivery Time <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Sort by</span>
            <button className="flex items-center gap-1 font-semibold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm px-1">
              {sortBy} <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MOCK_RESULTS.map((gig, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            key={gig.id} 
            className="group flex flex-col border border-gray-200 rounded-md overflow-hidden hover:shadow-lg transition-shadow bg-white"
          >
            <Link to={`/gig/${gig.id}`} className="relative aspect-[4/3] overflow-hidden block focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500" aria-label={`View gig: ${gig.title} by ${gig.freelancer}`}>
              <img 
                src={gig.image} 
                alt="" 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                aria-hidden="true"
              />
              <button aria-label="Save to favorites" className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hover:text-red-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 focus:opacity-100">
                <Heart className="w-4 h-4" aria-hidden="true" />
              </button>
            </Link>
            
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <img src={gig.avatar} alt={`Avatar of ${gig.freelancer}`} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <Link to={`/profile/${gig.freelancer.toLowerCase().replace(' ', '-')}`} className="font-semibold text-sm text-slate-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">
                    {gig.freelancer}
                  </Link>
                  <p className="text-xs text-slate-500">{gig.level}</p>
                </div>
                {gig.pro && (
                  <span className="ml-auto text-[10px] font-bold uppercase tracking-wider bg-[#e4e5e7] px-2 py-1 rounded text-slate-800" aria-label="Pro Seller">Pro</span>
                )}
              </div>
              
              <Link to={`/gig/${gig.id}`} className="text-slate-800 hover:text-green-500 transition-colors line-clamp-2 mb-2 flex-1 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">
                {gig.title}
              </Link>
              
              <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm mb-4" aria-label={`Rating ${gig.rating} out of 5 from ${gig.reviews} reviews`}>
                <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                <span aria-hidden="true">{gig.rating}</span>
                <span className="text-slate-400 font-normal" aria-hidden="true">({gig.reviews})</span>
              </div>
              
              <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                <button aria-label="More options" className="text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm p-1">
                  <Menu className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="flex flex-col items-end">
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Starting at</span>
                  <span className="text-lg font-bold text-slate-800">${gig.price}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <nav aria-label="Pagination" className="mt-12 flex justify-center">
        <div className="flex items-center gap-2">
          <button aria-label="Previous page" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-slate-400 hover:border-green-500 hover:text-green-500 transition-colors disabled:opacity-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500" disabled>
            <span aria-hidden="true">&lt;</span>
          </button>
          <button aria-label="Page 1" aria-current="page" className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500">
            1
          </button>
          <button aria-label="Page 2" className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center font-semibold text-slate-700 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500">
            2
          </button>
          <button aria-label="Page 3" className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center font-semibold text-slate-700 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500">
            3
          </button>
          <span className="text-slate-400" aria-hidden="true">...</span>
          <button aria-label="Page 10" className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center font-semibold text-slate-700 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500">
            10
          </button>
          <button aria-label="Next page" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-slate-700 hover:border-green-500 hover:text-green-500 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500">
            <span aria-hidden="true">&gt;</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
