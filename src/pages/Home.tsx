import React, { useState } from 'react';
import { Search as SearchIcon, CheckCircle2, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

const POPULAR_SERVICES = [
  { title: 'Math & Science Tutoring', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400&h=300' },
  { title: 'Essay Writing Help', image: 'https://images.unsplash.com/photo-1455390582262-044cdead2708?auto=format&fit=crop&q=80&w=400&h=300' },
  { title: 'Coding Lessons', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400&h=300' },
  { title: 'Language Practice', image: 'https://images.unsplash.com/photo-1546410531-bea4d4b67060?auto=format&fit=crop&q=80&w=400&h=300' },
  { title: 'College Application Prep', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=400&h=300' },
  { title: 'Music Lessons', image: 'https://images.unsplash.com/photo-1514119412350-e174d90d280e?auto=format&fit=crop&q=80&w=400&h=300' },
];

const FEATURED_GIGS = [
  {
    id: '1',
    title: 'I will design a modern minimalist logo for your business',
    freelancer: 'Sarah Jenkins',
    rating: 4.9,
    reviews: 1042,
    price: 45,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600&h=400',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100'
  },
  {
    id: '2',
    title: 'I will build a responsive React website or web app',
    freelancer: 'David Chen',
    rating: 5.0,
    reviews: 856,
    price: 150,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600&h=400',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100'
  },
  {
    id: '3',
    title: 'I will write SEO optimized blog posts and articles',
    freelancer: 'Emma Wilson',
    rating: 4.8,
    reviews: 2103,
    price: 30,
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead2708?auto=format&fit=crop&q=80&w=600&h=400',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100'
  },
  {
    id: '4',
    title: 'I will manage your social media accounts',
    freelancer: 'Alex Rivera',
    rating: 4.9,
    reviews: 512,
    price: 200,
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=600&h=400',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100'
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#013914] text-white pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Find the perfect <span className="font-serif italic font-light">freelance</span> services for your business
            </h1>
            
            <form onSubmit={handleSearch} className="flex w-full max-w-2xl bg-white rounded-md overflow-hidden focus-within:ring-4 focus-within:ring-green-500" role="search">
              <div className="flex-1 flex items-center px-4">
                <SearchIcon className="w-5 h-5 text-gray-400" aria-hidden="true" />
                <label htmlFor="hero-search" className="sr-only">Search for services</label>
                <input 
                  id="hero-search"
                  type="search" 
                  placeholder="What service are you looking for today?"
                  className="w-full py-4 px-3 text-slate-900 outline-none placeholder:text-gray-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                aria-label="Search"
                className="bg-green-500 hover:bg-green-600 text-white px-8 font-semibold transition-colors focus:outline-none"
              >
                Search
              </button>
            </form>
            
            <div className="mt-6 flex items-center gap-4 text-sm font-medium">
              <span className="text-gray-300">Popular:</span>
              <div className="flex gap-2 flex-wrap">
                <Link to="/search?q=website+design" className="border border-white/40 rounded-full px-3 py-1 hover:bg-white hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">Website Design</Link>
                <Link to="/search?q=wordpress" className="border border-white/40 rounded-full px-3 py-1 hover:bg-white hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">WordPress</Link>
                <Link to="/search?q=logo+design" className="border border-white/40 rounded-full px-3 py-1 hover:bg-white hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">Logo Design</Link>
                <Link to="/search?q=ai+services" className="border border-white/40 rounded-full px-3 py-1 hover:bg-white hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">AI Services</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gray-50 py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 text-slate-400 font-semibold text-xl">
            <span>Meta</span>
            <span>Google</span>
            <span>NETFLIX</span>
            <span>P&G</span>
            <span>PayPal</span>
            <span>Payoneer</span>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-10">Popular services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {POPULAR_SERVICES.map((service, idx) => (
              <Link to={`/search?q=${service.title}`} key={idx} className="group cursor-pointer rounded-lg overflow-hidden relative aspect-[3/4] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500" aria-label={`Search for ${service.title}`}>
                <img 
                  src={service.image} 
                  alt="" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" aria-hidden="true"></div>
                <div className="absolute top-4 left-4 right-4">
                  <span className="text-white font-medium text-sm opacity-90">Student Hub</span>
                  <h3 className="text-white font-bold text-xl leading-tight mt-1">{service.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-[#f1fdf7] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
                A whole world of freelance talent at your fingertips
              </h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    <h3 className="text-xl font-bold text-slate-800">The best for every budget</h3>
                  </div>
                  <p className="text-slate-600 text-lg">Find high-quality services at every price point. No hourly rates, just project-based pricing.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    <h3 className="text-xl font-bold text-slate-800">Quality work done quickly</h3>
                  </div>
                  <p className="text-slate-600 text-lg">Find the right freelancer to begin working on your project within minutes.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    <h3 className="text-xl font-bold text-slate-800">Protected payments, every time</h3>
                  </div>
                  <p className="text-slate-600 text-lg">Always know what you'll pay upfront. Your payment isn't released until you approve the work.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    <h3 className="text-xl font-bold text-slate-800">24/7 support</h3>
                  </div>
                  <p className="text-slate-600 text-lg">Questions? Our round-the-clock support team is available to help anytime, anywhere.</p>
                </div>
              </div>
            </div>
            
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000" 
                alt="Freelancer working" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Gigs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-10">Inspiring work made on Fiverr</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_GIGS.map((gig) => (
              <Link to={`/gig/${gig.id}`} key={gig.id} className="group flex flex-col border border-gray-200 rounded-md overflow-hidden hover:shadow-lg transition-shadow bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500" aria-label={`View gig: ${gig.title} by ${gig.freelancer}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={gig.image} 
                    alt="" 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    aria-hidden="true"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <img src={gig.avatar} alt={`Avatar of ${gig.freelancer}`} className="w-6 h-6 rounded-full object-cover" />
                    <span className="font-semibold text-sm text-slate-900">{gig.freelancer}</span>
                  </div>
                  <h3 className="text-slate-800 group-hover:text-green-500 transition-colors line-clamp-2 mb-2 flex-1">
                    {gig.title}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm mb-4" aria-label={`Rating ${gig.rating} out of 5 from ${gig.reviews} reviews`}>
                    <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span aria-hidden="true">{gig.rating}</span>
                    <span className="text-slate-400 font-normal" aria-hidden="true">({gig.reviews})</span>
                  </div>
                  <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Starting at</span>
                    <span className="text-lg font-bold text-slate-800">${gig.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#440f3c] text-white py-24 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" 
            alt="Team" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Suddenly it's all so <span className="font-serif italic font-light">doable.</span></h2>
            <Link 
              to="/search" 
              className="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md transition-colors text-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
            >
              Join Fiverr
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
