import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, Upload, User, Briefcase, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Bar */}
        <div className="mb-12" aria-label="Onboarding progress">
          <div className="flex justify-between mb-2" role="list">
            <span className="text-xs font-semibold text-green-600 uppercase tracking-wider" role="listitem" aria-current={step === 1 ? "step" : undefined}>Personal Info</span>
            <span className={cn("text-xs font-semibold uppercase tracking-wider", step >= 2 ? "text-green-600" : "text-gray-400")} role="listitem" aria-current={step === 2 ? "step" : undefined}>Professional Info</span>
            <span className={cn("text-xs font-semibold uppercase tracking-wider", step >= 3 ? "text-green-600" : "text-gray-400")} role="listitem" aria-current={step === 3 ? "step" : undefined}>Linked Accounts</span>
            <span className={cn("text-xs font-semibold uppercase tracking-wider", step >= 4 ? "text-green-600" : "text-gray-400")} role="listitem" aria-current={step === 4 ? "step" : undefined}>Account Security</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden flex" role="progressbar" aria-valuenow={(step / 4) * 100} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }}></div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Personal Info</h2>
                <p className="text-slate-500">Tell us a bit about yourself. This information will appear on your public profile, so that potential buyers can get to know you better.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-1">First Name *</label>
                  <input id="firstName" type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="John" aria-required="true" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-1">Last Name *</label>
                  <input id="lastName" type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="Doe" aria-required="true" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Profile Picture *</label>
                <div className="flex items-center gap-6 mt-2">
                  <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400" aria-hidden="true">
                    <User className="w-8 h-8" />
                  </div>
                  <div>
                    <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-slate-700 hover:bg-gray-50 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500" aria-label="Upload profile picture">
                      <Upload className="w-4 h-4" aria-hidden="true" /> Upload Image
                    </button>
                    <p className="text-xs text-slate-500 mt-2">Must be a real photo of you. Max size 2MB.</p>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
                <textarea 
                  id="description"
                  rows={5} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
                  placeholder="Share a bit about your work experience, cool projects you've completed, and your area of expertise."
                  aria-required="true"
                ></textarea>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-slate-500">Min. 150 characters</span>
                  <span className="text-xs text-slate-500">0/600</span>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Professional Info</h2>
                <p className="text-slate-500">This is your time to shine. Let potential buyers know what you do best and how you gained your skills, certifications and experience.</p>
              </div>

              <div>
                <label htmlFor="occupation" className="block text-sm font-medium text-slate-700 mb-1">Your Occupation *</label>
                <select id="occupation" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white" aria-required="true">
                  <option value="">Select Occupation</option>
                  <option value="graphics">Graphics & Design</option>
                  <option value="programming">Programming & Tech</option>
                  <option value="marketing">Digital Marketing</option>
                  <option value="video">Video & Animation</option>
                  <option value="writing">Writing & Translation</option>
                </select>
              </div>

              <div>
                <label htmlFor="skillInput" className="block text-sm font-medium text-slate-700 mb-1">Skills *</label>
                <div className="flex gap-2 mb-2">
                  <input id="skillInput" type="text" className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="e.g. Voice Talent" aria-label="Enter a skill" />
                  <select className="w-32 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white" aria-label="Select skill level">
                    <option value="">Level</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                  </select>
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-md font-medium hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2">Add</button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3" aria-label="Added skills">
                  <span className="px-3 py-1 bg-gray-100 border border-gray-200 rounded-full text-sm text-slate-700 flex items-center gap-2">
                    Logo Design <span className="text-gray-400 text-xs">Expert</span>
                    <button className="text-gray-400 hover:text-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-full" aria-label="Remove Logo Design skill">&times;</button>
                  </span>
                  <span className="px-3 py-1 bg-gray-100 border border-gray-200 rounded-full text-sm text-slate-700 flex items-center gap-2">
                    Adobe Illustrator <span className="text-gray-400 text-xs">Expert</span>
                    <button className="text-gray-400 hover:text-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-full" aria-label="Remove Adobe Illustrator skill">&times;</button>
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Education</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                  <input type="text" className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="College/University Name" aria-label="College or University Name" />
                  <input type="text" className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="Title" aria-label="Degree Title" />
                  <input type="text" className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="Year of graduation" aria-label="Year of graduation" />
                </div>
                <button className="text-green-500 font-medium text-sm hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm">Add Education</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Linked Accounts</h2>
                <p className="text-slate-500">Taking the time to verify and link your accounts can upgrade your credibility and help us provide you with more business.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Google</h4>
                      <p className="text-sm text-slate-500">Connected</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-slate-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500">Disconnect</button>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center" aria-hidden="true">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">GitHub</h4>
                      <p className="text-sm text-slate-500">Not connected</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-md text-sm font-medium hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2">Connect</button>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center" aria-hidden="true">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">LinkedIn</h4>
                      <p className="text-sm text-slate-500">Not connected</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-md text-sm font-medium hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2">Connect</button>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Account Security</h2>
                <p className="text-slate-500">Trust and safety is a big deal in our community. Please verify your email and phone number so that we can keep your account secured.</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Email</h4>
                      <p className="text-sm text-slate-500">Verified</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center">
                      <span className="font-bold">#</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Phone Number</h4>
                      <p className="text-sm text-slate-500">We'll never share your phone number.</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-md text-sm font-medium hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2">Add Phone Number</button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 pt-6 border-t border-gray-200 flex justify-between">
            {step > 1 ? (
              <button 
                onClick={handleBack}
                className="px-6 py-2.5 border border-gray-300 rounded-md font-semibold text-slate-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                aria-label="Go to previous step"
              >
                Back
              </button>
            ) : (
              <div></div>
            )}
            
            <button 
              onClick={handleNext}
              className="px-8 py-2.5 bg-green-500 text-white rounded-md font-semibold hover:bg-green-600 transition-colors flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
              aria-label={step === 4 ? 'Finish onboarding and create gig' : 'Go to next step'}
            >
              {step === 4 ? 'Finish & Create Gig' : 'Continue'} <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
