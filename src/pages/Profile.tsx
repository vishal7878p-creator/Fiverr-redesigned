import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, User, Check, Mail, Globe, Award } from 'lucide-react';

const MOCK_PROFILE = {
  username: 'sarahjdesigns',
  name: 'Sarah Jenkins',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
  level: 'Top Rated Seller',
  rating: 4.9,
  reviews: 1042,
  country: 'United States',
  memberSince: 'Oct 2018',
  avgResponseTime: '1 hour',
  lastDelivery: 'about 2 hours',
  bio: 'Hi, I\'m Sarah! I\'m a passionate graphic designer with a love for all things minimal and modern. I\'ve helped hundreds of businesses establish their brand identity through clean, impactful logo design. Let\'s create something amazing together!',
  skills: ['Logo Design', 'Brand Identity', 'Adobe Illustrator', 'Adobe Photoshop', 'Minimalist Design', 'Typography'],
  languages: ['English (Native/Bilingual)', 'Spanish (Conversational)'],
  education: ['B.A. Graphic Design - Rhode Island School of Design (2016)'],
  certifications: ['Adobe Certified Expert - Illustrator (2019)'],
  gigs: [
    {
      id: 'gig-1',
      title: 'I will design a modern minimalist logo for your business',
      rating: 4.9,
      reviews: 1042,
      price: 45,
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'gig-2',
      title: 'I will create a complete brand identity package',
      rating: 5.0,
      reviews: 320,
      price: 250,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'gig-3',
      title: 'I will design custom business cards and stationery',
      rating: 4.8,
      reviews: 156,
      price: 30,
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600&h=400'
    }
  ]
};

export default function Profile() {
  const { id } = useParams();
  // In a real app, we'd fetch profile data based on `id`

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Profile Info */}
        <div className="lg:col-span-1">
          <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm mb-6 text-center">
            <div className="relative inline-block mb-4">
              <img 
                src={MOCK_PROFILE.avatar} 
                alt={`Avatar of ${MOCK_PROFILE.name}`} 
                className="w-32 h-32 rounded-full object-cover mx-auto"
              />
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-white rounded-full" aria-label="Online status: Online"></div>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">{MOCK_PROFILE.name}</h1>
            <p className="text-slate-500 mb-2">@{MOCK_PROFILE.username}</p>
            <p className="text-slate-700 font-medium mb-4">{MOCK_PROFILE.level}</p>
            
            <div className="flex justify-center items-center gap-1 text-yellow-500 font-bold text-sm mb-6" aria-label={`Rating ${MOCK_PROFILE.rating} out of 5 from ${MOCK_PROFILE.reviews} reviews`}>
              <Star className="w-4 h-4 fill-current" aria-hidden="true" />
              <span aria-hidden="true">{MOCK_PROFILE.rating}</span>
              <span className="text-slate-400 font-normal" aria-hidden="true">({MOCK_PROFILE.reviews} reviews)</span>
            </div>
            
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-md transition-colors mb-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 focus-visible:ring-offset-2">
              Contact Me
            </button>
            <button className="w-full bg-white hover:bg-gray-50 text-slate-700 font-bold py-3 rounded-md border border-gray-300 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500 focus-visible:ring-offset-2">
              Get a Quote
            </button>
            
            <div className="border-t border-gray-200 mt-6 pt-6 grid grid-cols-2 gap-y-4 text-left">
              <div>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                  <MapPin className="w-4 h-4" aria-hidden="true" /> From
                </div>
                <p className="font-bold text-slate-800">{MOCK_PROFILE.country}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                  <User className="w-4 h-4" aria-hidden="true" /> Member since
                </div>
                <p className="font-bold text-slate-800">{MOCK_PROFILE.memberSince}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                  <Mail className="w-4 h-4" aria-hidden="true" /> Avg. response time
                </div>
                <p className="font-bold text-slate-800">{MOCK_PROFILE.avgResponseTime}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                  <Check className="w-4 h-4" aria-hidden="true" /> Last delivery
                </div>
                <p className="font-bold text-slate-800">{MOCK_PROFILE.lastDelivery}</p>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm mb-6">
            <h3 className="font-bold text-slate-900 mb-4">Description</h3>
            <p className="text-slate-700 text-sm leading-relaxed">{MOCK_PROFILE.bio}</p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm mb-6">
            <h3 className="font-bold text-slate-900 mb-4">Languages</h3>
            <ul className="space-y-2">
              {MOCK_PROFILE.languages.map((lang, idx) => (
                <li key={idx} className="text-slate-700 text-sm">{lang}</li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm mb-6">
            <h3 className="font-bold text-slate-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2" aria-label="Freelancer skills">
              {MOCK_PROFILE.skills.map((skill, idx) => (
                <span key={idx} className="px-3 py-1 border border-gray-200 rounded-full text-sm text-slate-600 hover:bg-gray-50 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500" tabIndex={0}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm mb-6">
            <h3 className="font-bold text-slate-900 mb-4">Education</h3>
            <ul className="space-y-2">
              {MOCK_PROFILE.education.map((edu, idx) => (
                <li key={idx} className="text-slate-700 text-sm">{edu}</li>
              ))}
            </ul>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Certifications</h3>
            <ul className="space-y-2">
              {MOCK_PROFILE.certifications.map((cert, idx) => (
                <li key={idx} className="text-slate-700 text-sm">{cert}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Gigs & Portfolio */}
        <div className="lg:col-span-2">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{MOCK_PROFILE.name}'s Gigs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_PROFILE.gigs.map((gig) => (
                <Link to={`/gig/${gig.id}`} key={gig.id} className="group flex flex-col border border-gray-200 rounded-md overflow-hidden hover:shadow-lg transition-shadow bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500" aria-label={`View gig: ${gig.title}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={gig.image} 
                      alt="" 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-slate-800 hover:text-green-500 transition-colors line-clamp-2 mb-2 flex-1 text-sm font-medium">
                      {gig.title}
                    </h3>
                    <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm mb-4" aria-label={`Rating ${gig.rating} out of 5 from ${gig.reviews} reviews`}>
                      <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span aria-hidden="true">{gig.rating}</span>
                      <span className="text-slate-400 font-normal" aria-hidden="true">({gig.reviews})</span>
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                      <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Starting at</span>
                      <span className="text-lg font-bold text-slate-800">${gig.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          
          {/* Reviews Section Placeholder */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Reviews as Seller <span className="text-slate-400 font-normal text-lg">({MOCK_PROFILE.reviews})</span></h2>
            <div className="border border-gray-200 rounded-lg p-8 text-center bg-gray-50">
              <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">Excellent Rating</h3>
              <p className="text-slate-600">Buyers consistently rate this seller highly for their work.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
