import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Dumbbell, Camera, Sparkles, ShieldCheck, ArrowRight, Play, CheckCircle2, 
  Users, Activity, Zap, Box, Star, ChevronRight, Menu, X, Sun, Moon 
} from 'lucide-react';

interface LandingPageProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#111111] text-[#F5F5F0]' : 'bg-white text-slate-900'} font-sans selection:bg-[#C5F36A] selection:text-black transition-colors duration-300`}>
      {/* Navigation Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b ${darkMode ? 'bg-[#111111]/80 border-[#222]' : 'bg-white/85 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 rounded-xl bg-[#C5F36A] flex items-center justify-center text-black font-black shadow-lg shadow-[#C5F36A]/20">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight">SpaceFit <span className="text-[#C5F36A]">AI 2</span></span>
              <span className="block text-[10px] tracking-widest text-[#A1A1A1] uppercase font-semibold">Spatial Fitness</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-[#A1A1A1]">
            <a href="#features" className="hover:text-[#C5F36A] transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-[#C5F36A] transition-colors">How It Works</a>
            <a href="#preview" className="hover:text-[#C5F36A] transition-colors">Sample Workout</a>
            <a href="#testimonials" className="hover:text-[#C5F36A] transition-colors">Testimonials</a>
            <a href="#faq" className="hover:text-[#C5F36A] transition-colors">FAQ</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl border ${darkMode ? 'border-[#333] bg-[#191919] text-amber-400' : 'border-slate-200 bg-slate-100 text-slate-700'} hover:scale-105 transition`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
            <button 
              onClick={() => navigate('/login')}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium border ${darkMode ? 'border-[#333] hover:border-[#555] bg-[#1a1a1a]' : 'border-slate-300 hover:border-slate-400 bg-white'} transition`}
            >
              Login
            </button>
            <button 
              onClick={() => navigate('/signup')}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#C5F36A] text-black hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-3">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border ${darkMode ? 'border-[#333] bg-[#191919]' : 'border-slate-200 bg-slate-100'}`}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className={`md:hidden px-6 py-6 border-b ${darkMode ? 'bg-[#191919] border-[#333]' : 'bg-slate-50 border-slate-200'} space-y-4`}>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block font-medium">Features</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block font-medium">How It Works</a>
            <a href="#preview" onClick={() => setMobileMenuOpen(false)} className="block font-medium">Sample Workout</a>
            <div className="pt-4 flex space-x-3">
              <button onClick={() => navigate('/login')} className="flex-1 py-2.5 rounded-xl border border-current text-center font-medium">Login</button>
              <button onClick={() => navigate('/signup')} className="flex-1 py-2.5 rounded-xl bg-[#C5F36A] text-black font-semibold text-center">Get Started</button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-28 lg:pb-36">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5F36A]/10 blur-[140px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#202020] border border-[#333] text-xs font-semibold text-[#C5F36A]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next-Gen Spatial AI Fitness Engine</span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
                Your Room Is Your Gym. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C5F36A] to-emerald-400">
                  Let AI Prove It.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-[#A1A1A1] max-w-2xl font-normal leading-relaxed">
                Scan your space in 30 seconds. Discover your room's workout potential. Get hyper-personalized exercises designed around your exact floor area, available furniture, and fitness goals.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button 
                  onClick={() => navigate('/signup')}
                  className="px-8 py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-base hover:bg-[#b5e35a] shadow-xl shadow-[#C5F36A]/25 transition flex items-center justify-center space-x-3 group"
                >
                  <span>Start Your Free Scan</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </button>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className={`px-8 py-4 rounded-2xl border ${darkMode ? 'border-[#333] bg-[#1a1a1a] text-[#F5F5F0] hover:bg-[#222]' : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'} font-semibold text-base transition flex items-center justify-center space-x-2`}
                >
                  <Play className="w-4 h-4 text-[#C5F36A]" />
                  <span>Explore Demo Dashboard</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-[#222] flex flex-wrap items-center gap-6 text-sm text-[#A1A1A1]">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5F36A]" />
                  <span>No Gym Equipment Needed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5F36A]" />
                  <span>30-Second AI Room Scan</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5F36A]" />
                  <span>Personalized Progression</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Visual Card */}
            <div className="lg:col-span-5">
              <div className={`relative p-6 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#2a2a2a]' : 'bg-slate-900 text-white border-slate-800'} shadow-2xl`}>
                <div className="absolute -top-3 -right-3 px-3 py-1 bg-[#C5F36A] text-black text-xs font-bold rounded-full shadow-md flex items-center space-x-1">
                  <Zap className="w-3 h-3 fill-current" />
                  <span>AI Live Spatial Scan</span>
                </div>

                {/* Simulated Video Preview Window */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80" 
                    alt="Home Workout Space Scan" 
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-700"
                  />
                  
                  {/* Floating AI Detection Tag 1 */}
                  <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/20 text-xs font-medium flex items-center space-x-2 text-white">
                    <div className="w-2 h-2 rounded-full bg-[#C5F36A] animate-ping" />
                    <span>Dumbbells Detected (10kg)</span>
                  </div>

                  {/* Floating AI Detection Tag 2 */}
                  <div className="absolute bottom-16 left-4 z-20 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/20 text-xs font-medium flex items-center space-x-2 text-white">
                    <Box className="w-3.5 h-3.5 text-[#C5F36A]" />
                    <span>Usable Floor Area: 145 sq ft</span>
                  </div>

                  {/* Scan Line Animation */}
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5F36A] to-transparent animate-bounce z-20 opacity-75" />
                </div>

                {/* Card Footer Summary */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#A1A1A1]">
                    <span>Analysis Complete</span>
                    <span className="text-[#C5F36A] font-semibold">100% Environment Match</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#222] border border-[#333] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-[#C5F36A]/20 flex items-center justify-center text-[#C5F36A]">
                        <Dumbbell className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">Living Room Hypertrophy</h4>
                        <p className="text-xs text-[#A1A1A1]">5 Exercises • 30 mins • 310 kcal</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => navigate('/workout-session')}
                      className="p-2.5 rounded-xl bg-[#C5F36A] text-black hover:bg-[#b5e35a] transition"
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className={`py-24 border-t ${darkMode ? 'bg-[#151515] border-[#222]' : 'bg-slate-50 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-[#C5F36A] uppercase">Simple 3-Step Process</h2>
            <h3 className="text-3xl sm:text-5xl font-bold tracking-tight">How SpaceFit AI 2 Works</h3>
            <p className="text-[#A1A1A1] text-lg">Turn any bedroom, dorm, or living room into a fully customized high-performance gym.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Scan Your Space',
                description: 'Record a quick 30-second video of your room or living area using your phone or laptop camera.',
                icon: Camera
              },
              {
                step: '02',
                title: 'AI Room Analysis',
                description: 'Our spatial computer vision model detects available equipment, furniture, and usable floor dimensions.',
                icon: Sparkles
              },
              {
                step: '03',
                title: 'Get Your Custom Plan',
                description: 'Receive tailored workouts matched to your goals, equipment, and exact spatial constraints.',
                icon: Dumbbell
              }
            ].map((item, idx) => (
              <div key={idx} className={`p-8 rounded-3xl border ${darkMode ? 'bg-[#1c1c1c] border-[#2c2c2c]' : 'bg-white border-slate-200'} relative group hover:border-[#C5F36A] transition duration-300`}>
                <span className="text-5xl font-black text-[#C5F36A]/20 absolute top-6 right-6">{item.step}</span>
                <div className="w-14 h-14 rounded-2xl bg-[#C5F36A]/10 text-[#C5F36A] flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-[#A1A1A1] text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-[#C5F36A] uppercase">Core Capabilities</h2>
            <h3 className="text-3xl sm:text-5xl font-bold tracking-tight">Built for Real Home Workouts</h3>
            <p className="text-[#A1A1A1] text-lg">Never let lack of space or gym memberships hold back your fitness journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Smart Room Detection',
                desc: 'Instantly identifies available space, walls, and obstacles in your room.',
                icon: Camera
              },
              {
                title: 'Personalized AI Workouts',
                desc: 'Generates routines tailored precisely to your fitness experience and goals.',
                icon: Sparkles
              },
              {
                title: 'Equipment-Aware Training',
                desc: 'Only suggests exercises utilizing items you actually own or have on hand.',
                icon: Dumbbell
              },
              {
                title: 'Space-Adaptive Exercises',
                desc: 'Zero equipment? No problem. Automatically prioritizes high-yield bodyweight flows.',
                icon: Box
              }
            ].map((feat, idx) => (
              <div key={idx} className={`p-6 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-slate-50 border-slate-200'} space-y-4 hover:border-[#C5F36A] transition`}>
                <div className="w-12 h-12 rounded-xl bg-[#C5F36A]/10 text-[#C5F36A] flex items-center justify-center">
                  <feat.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold">{feat.title}</h4>
                <p className="text-sm text-[#A1A1A1] leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className={`py-24 border-t ${darkMode ? 'bg-[#151515] border-[#222]' : 'bg-slate-50 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-[#C5F36A] uppercase">User Success Stories</h2>
            <h3 className="text-3xl sm:text-5xl font-bold tracking-tight">Loved by Home Fitness Athletes</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Jenkins',
                role: 'Graduate Student',
                quote: 'Living in a tiny dorm room made working out nearly impossible until I used SpaceFit AI 2. It generated amazing dumbbell and bodyweight routines for my exact floor space!',
                rating: 5
              },
              {
                name: 'Marcus Vance',
                role: 'Software Engineer',
                quote: 'The AI room scanner is mind-blowing. It detected my resistance bands and living room chair and built a full hyper-trophy routine in seconds.',
                rating: 5
              },
              {
                name: 'Elena Rostova',
                role: 'Busy Parent',
                quote: 'Being able to get a high-intensity 25-minute workout without leaving the house has completely transformed my daily routine.',
                rating: 5
              }
            ].map((t, idx) => (
              <div key={idx} className={`p-8 rounded-3xl border ${darkMode ? 'bg-[#1c1c1c] border-[#2c2c2c]' : 'bg-white border-slate-200'} space-y-6 flex flex-col justify-between`}>
                <div className="space-y-4">
                  <div className="flex space-x-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#A1A1A1] leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="flex items-center space-x-3 pt-4 border-t border-current/10">
                  <div className="w-10 h-10 rounded-full bg-[#C5F36A] text-black font-bold flex items-center justify-center text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm">{t.name}</h5>
                    <p className="text-xs text-[#A1A1A1]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`p-10 sm:p-16 rounded-3xl border ${darkMode ? 'bg-gradient-to-br from-[#1c1c1c] to-[#121212] border-[#333]' : 'bg-slate-900 text-white border-slate-800'} text-center space-y-8 shadow-2xl`}>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Ready to Transform Your Room?
            </h2>
            <p className="text-lg text-[#A1A1A1] max-w-2xl mx-auto">
              Join thousands of users unlocking their home fitness potential with SpaceFit AI 2.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-base hover:bg-[#b5e35a] shadow-xl shadow-[#C5F36A]/20 transition"
              >
                Start Free Room Scan Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${darkMode ? 'bg-[#0f0f0f] border-[#222] text-[#A1A1A1]' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-[#C5F36A] flex items-center justify-center text-black font-bold">
              <Dumbbell className="w-4 h-4" />
            </div>
            <span className="font-bold text-white">SpaceFit AI 2</span>
          </div>
          <p className="text-xs">&copy; 2026 SpaceFit AI. All rights reserved. Spatial Fitness Platform.</p>
          <div className="flex space-x-6 text-xs">
            <a href="#" className="hover:text-[#C5F36A]">Privacy Policy</a>
            <a href="#" className="hover:text-[#C5F36A]">Terms of Service</a>
            <a href="#" className="hover:text-[#C5F36A]">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
