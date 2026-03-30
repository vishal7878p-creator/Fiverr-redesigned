import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, RefreshCw, Check, ChevronRight, Heart, Share2, Flag, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const MOCK_GIG = {
  id: 'gig-1',
  title: 'I will design a modern minimalist logo for your business',
  description: `
    Are you looking for a modern, minimalist logo design that will make your brand stand out? You've come to the right place!
    
    I am a professional graphic designer with over 5 years of experience specializing in minimalist logo design. I believe that less is more, and a simple, clean logo is often the most effective way to communicate your brand's message.
    
    What you'll get:
    - Unique and custom logo concepts
    - High-resolution files (JPG, PNG)
    - Vector source files (AI, EPS, PDF)
    - Unlimited revisions until you're 100% satisfied
    - Fast and friendly communication
    
    My process:
    1. Understand your brand and vision
    2. Research your industry and competitors
    3. Sketch and develop initial concepts
    4. Refine the chosen concept based on your feedback
    5. Deliver the final files
    
    Let's work together to create a logo that you'll love! Order now or send me a message if you have any questions.
  `,
  freelancer: {
    name: 'Sarah Jenkins',
    username: 'sarahjdesigns',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
    level: 'Top Rated Seller',
    rating: 4.9,
    reviews: 1042,
    country: 'United States',
    memberSince: 'Oct 2018',
    avgResponseTime: '1 hour',
    lastDelivery: 'about 2 hours',
    bio: 'Hi, I\'m Sarah! I\'m a passionate graphic designer with a love for all things minimal and modern. I\'ve helped hundreds of businesses establish their brand identity through clean, impactful logo design. Let\'s create something amazing together!'
  },
  images: [
    'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200&h=800',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200&h=800',
    'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200&h=800'
  ],
  packages: {
    basic: {
      name: 'Basic Minimalist',
      description: '1 Basic Logo Concept + High Res JPG & Transparent PNG',
      price: 45,
      deliveryDays: 3,
      revisions: 2,
      features: ['1 concept included', 'Logo transparency', 'Vector file', 'Printable file', '3D mockup', 'Source file', 'Stationery designs', 'Social media kit']
    },
    standard: {
      name: 'Standard Pro',
      description: '2 HQ Logo Concepts + Source/Vector Files + 3D Mockup',
      price: 95,
      deliveryDays: 4,
      revisions: 5,
      features: ['2 concepts included', 'Logo transparency', 'Vector file', 'Printable file', '3D mockup', 'Source file', 'Stationery designs', 'Social media kit']
    },
    premium: {
      name: 'Premium VIP',
      description: '3 Premium Concepts + All Files + Social Media Kit + Stationery',
      price: 150,
      deliveryDays: 5,
      revisions: -1, // Unlimited
      features: ['3 concepts included', 'Logo transparency', 'Vector file', 'Printable file', '3D mockup', 'Source file', 'Stationery designs', 'Social media kit']
    }
  }
};

export default function GigDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'basic' | 'standard' | 'premium'>('basic');
  const [activeImage, setActiveImage] = useState(0);

  const currentPackage = MOCK_GIG.packages[activeTab];

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Home</Link>
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
        <Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Graphics & Design</Link>
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
        <Link to="/search" className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Logo Design</Link>
      </nav>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left Column: Gig Details */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">
            {MOCK_GIG.title}
          </h1>

          {/* Freelancer Info Header */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <img 
              src={MOCK_GIG.freelancer.avatar} 
              alt={MOCK_GIG.freelancer.name} 
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <Link to={`/profile/${MOCK_GIG.freelancer.username}`} className="font-bold text-slate-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">
                  {MOCK_GIG.freelancer.name}
                </Link>
                <span className="text-slate-500" aria-hidden="true">|</span>
                <span className="text-slate-600 font-medium">{MOCK_GIG.freelancer.level}</span>
              </div>
              <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm mt-1" aria-label={`Rating ${MOCK_GIG.freelancer.rating} out of 5 from ${MOCK_GIG.freelancer.reviews} reviews`}>
                <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                <span aria-hidden="true">{MOCK_GIG.freelancer.rating}</span>
                <span className="text-slate-400 font-normal underline ml-1" aria-hidden="true">({MOCK_GIG.freelancer.reviews} reviews)</span>
                <span className="text-slate-300 mx-2" aria-hidden="true">|</span>
                <span className="text-slate-500 font-normal">2 Orders in Queue</span>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-8">
            <div className="aspect-[16/9] rounded-lg overflow-hidden mb-4 bg-gray-100">
              <img 
                src={MOCK_GIG.images[activeImage]} 
                alt={`Gig preview image ${activeImage + 1}`} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Gig image gallery">
              {MOCK_GIG.images.map((img, idx) => (
                <button 
                  key={idx}
                  role="tab"
                  aria-selected={activeImage === idx}
                  aria-label={`View image ${idx + 1}`}
                  onClick={() => setActiveImage(idx)}
                  className={cn(
                    "relative w-32 aspect-[16/9] rounded-md overflow-hidden flex-shrink-0 border-2 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500",
                    activeImage === idx ? "border-green-500" : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* About This Gig */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">About This Gig</h2>
            <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-line">
              {MOCK_GIG.description}
            </div>
          </div>

          {/* About The Seller */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">About The Seller</h2>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <img 
                src={MOCK_GIG.freelancer.avatar} 
                alt={MOCK_GIG.freelancer.name} 
                className="w-24 h-24 rounded-full object-cover"
              />
              <div>
                <Link to={`/profile/${MOCK_GIG.freelancer.username}`} className="font-bold text-lg text-slate-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">
                  {MOCK_GIG.freelancer.name}
                </Link>
                <p className="text-slate-600 mb-2">{MOCK_GIG.freelancer.level}</p>
                <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm mb-4" aria-label={`Rating ${MOCK_GIG.freelancer.rating} out of 5 from ${MOCK_GIG.freelancer.reviews} reviews`}>
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span aria-hidden="true">{MOCK_GIG.freelancer.rating}</span>
                  <span className="text-slate-400 font-normal underline ml-1" aria-hidden="true">({MOCK_GIG.freelancer.reviews} reviews)</span>
                </div>
                <button className="px-6 py-2 border border-slate-900 rounded-md font-semibold text-slate-900 hover:bg-slate-900 hover:text-white transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500">
                  Contact Me
                </button>
              </div>
            </div>
            
            <div className="mt-8 border border-gray-200 rounded-lg p-6 grid grid-cols-2 gap-y-6">
              <div>
                <p className="text-slate-500 text-sm mb-1">From</p>
                <p className="font-bold text-slate-800">{MOCK_GIG.freelancer.country}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1">Member since</p>
                <p className="font-bold text-slate-800">{MOCK_GIG.freelancer.memberSince}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1">Avg. response time</p>
                <p className="font-bold text-slate-800">{MOCK_GIG.freelancer.avgResponseTime}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1">Last delivery</p>
                <p className="font-bold text-slate-800">{MOCK_GIG.freelancer.lastDelivery}</p>
              </div>
              <div className="col-span-2 border-t border-gray-200 pt-6 mt-2">
                <p className="text-slate-700">{MOCK_GIG.freelancer.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Actions (Sticky) */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-gray-200" role="tablist" aria-label="Pricing packages">
              {(['basic', 'standard', 'premium'] as const).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls={`package-${tab}`}
                  id={`tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "flex-1 py-4 text-center font-bold text-sm transition-colors relative focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 focus-visible:z-10",
                    activeTab === tab 
                      ? "text-green-500 bg-white" 
                      : "text-slate-500 bg-gray-50 hover:bg-gray-100"
                  )}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>

            {/* Package Details */}
            <div className="p-6" id={`package-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-slate-800 text-lg">{currentPackage.name}</h3>
                <span className="text-2xl font-light text-slate-800" aria-label={`Price: $${currentPackage.price}`}>${currentPackage.price}</span>
              </div>
              
              <p className="text-slate-600 text-sm mb-6 h-12">
                {currentPackage.description}
              </p>
              
              <div className="flex items-center gap-4 text-slate-700 font-bold text-sm mb-6">
                <div className="flex items-center gap-2" aria-label={`Delivery time: ${currentPackage.deliveryDays} Days`}>
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span aria-hidden="true">{currentPackage.deliveryDays} Days Delivery</span>
                </div>
                <div className="flex items-center gap-2" aria-label={`Revisions: ${currentPackage.revisions === -1 ? 'Unlimited' : currentPackage.revisions}`}>
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span aria-hidden="true">{currentPackage.revisions === -1 ? 'Unlimited' : currentPackage.revisions} Revisions</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8" aria-label="Package features">
                {currentPackage.features.map((feature, idx) => {
                  // Mock logic to show fewer features for basic/standard
                  const isIncluded = 
                    activeTab === 'premium' || 
                    (activeTab === 'standard' && idx < 5) || 
                    (activeTab === 'basic' && idx < 3);
                    
                  return (
                    <li key={idx} className={cn("flex items-center gap-3 text-sm", isIncluded ? "text-slate-700" : "text-slate-400")}>
                      <Check className={cn("w-4 h-4", isIncluded ? "text-green-500" : "text-slate-300")} aria-hidden="true" />
                      <span className={isIncluded ? "" : "sr-only"}>{isIncluded ? feature : `Not included: ${feature}`}</span>
                      <span aria-hidden="true" className={isIncluded ? "hidden" : ""}>{feature}</span>
                    </li>
                  );
                })}
              </ul>
              
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-md transition-colors mb-3 flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 focus-visible:ring-offset-2">
                Continue <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              
              <button className="w-full bg-white hover:bg-gray-50 text-slate-700 font-bold py-3 rounded-md border border-gray-300 transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 focus-visible:ring-offset-2">
                Compare Packages
              </button>
            </div>
            
            {/* Actions Footer */}
            <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-center gap-6">
              <button className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm p-1">
                <Heart className="w-4 h-4" aria-hidden="true" /> Save
              </button>
              <button className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm p-1">
                <Share2 className="w-4 h-4" aria-hidden="true" /> Share
              </button>
              <button className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm p-1">
                <Flag className="w-4 h-4" aria-hidden="true" /> Report
              </button>
            </div>
          </div>
          
          {/* Contact CTA */}
          <div className="mt-6 text-center">
            <button className="text-green-500 font-semibold hover:underline flex items-center justify-center gap-2 w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm p-1">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> Contact Seller
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
