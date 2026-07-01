import React, { useState, useEffect } from 'react';
import { MOCK_ALUMNI } from './mockData.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All"); 
  const [selectedAlumProfile, setSelectedAlumProfile] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [alumniList, setAlumniList] = useState(MOCK_ALUMNI); 
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true;
  });

  // Form State for Profile Registration Onboarding
  const [formData, setFormData] = useState({
    name: '', classOf: '', role: '', company: '', location: '', industry: 'Tech', story: '', image: ''
  });
  const [formSuccess, setFormSuccess] = useState(false);

  const shellClass = darkMode ? 'bg-[#0F0F10] text-[#F3F0E8]' : 'bg-[#f7efe3] text-[#1f1a17]';
  const navClass = darkMode ? 'bg-[#0F0F10]/90 border-[#2A2A2E]' : 'bg-[#f7efe3]/90 border-[#e7ddcf]';
  const surfaceClass = darkMode ? 'bg-[#17171A] border-[#2A2A2E] text-[#F3F0E8]' : 'bg-[#fffaf3] border-[#e7ddcf] text-[#1f1a17]';
  const subSurfaceClass = darkMode ? 'bg-[#202024] border-[#2A2A2E]' : 'bg-[#f5ebdc] border-[#e2d5c1]';
  const mutedTextClass = darkMode ? 'text-[#C9C4B8]' : 'text-[#6f655b]';
  const subtleTextClass = darkMode ? 'text-[#8F8A80]' : 'text-[#8d7c66]';
  const accentTextClass = darkMode ? 'text-[#C9A27E]' : 'text-[#9b5c2a]';
  const pillClass = darkMode ? 'bg-[#17171A] text-[#C9A27E] border-[#2A2A2E]' : 'bg-[#f4e9d9] text-[#9b5c2a] border-[#e2d5c1]';
  const inputClass = darkMode ? 'bg-[#202024] border-[#2A2A2E] text-[#F3F0E8] placeholder:text-[#7d786f]' : 'bg-[#fffdf8] border-[#e3d7c4] text-[#1f1a17] placeholder:text-[#9d8d7c]';
  const buttonPrimaryClass = darkMode ? 'bg-gradient-to-r from-[#B08A6A] to-[#A8744F] hover:from-[#A8744F] hover:to-[#9A6643] text-white' : 'bg-gradient-to-r from-[#8f5e35] to-[#b47b47] hover:from-[#a96c3b] hover:to-[#c38753] text-[#fffaf3]';
  const buttonSecondaryClass = darkMode ? 'bg-[#17171A] border-[#2A2A2E] text-[#F3F0E8] hover:bg-[#202024]' : 'bg-[#f9efe2] border-[#e2d5c1] text-[#1f1a17] hover:bg-[#f3e4cf]';

  useEffect(() => {
    const body = window.document.body;
    if (darkMode) {
      body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Advanced Search Matrix
  const filteredAlumni = alumniList.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          alumni.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          alumni.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = selectedIndustry === "All" || alumni.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  const viewProfileHandler = (alum) => {
    setSelectedAlumProfile(alum);
    setActiveTab('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleBookmark = (id) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.company || !formData.role) return;

    const defaultImage = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"; 
    const newAlum = {
      id: Date.now(),
      ...formData,
      image: formData.image || defaultImage
    };

    setAlumniList([newAlum, ...alumniList]); 
    setFormSuccess(true);
    setFormData({ name: '', classOf: '', role: '', company: '', location: '', industry: 'Tech', story: '', image: '' });
    
    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab('directory');
    }, 1500); 
  };

  return (
    <div className={`min-h-screen ${shellClass} transition-colors duration-500 relative overflow-x-hidden selection:bg-[#B08A6A]/20 antialiased font-sans`}>
      
    {/* 🌄 BACKGROUND IMAGE LAYER */}
  <div className="fixed inset-0 bg-cover bg-center scale-105" style={{backgroundImage: "url('public/alumni-hero.png')", filter: "blur(2px)", transform: "scale(1.1)",}}/>

{/* 🌑 DARK OVERLAY */}
<div className="fixed inset-0 bg-black/60" />

{/* ✨ SOFT GRADIENT ENERGY LAYER (modern SaaS feel) */}
<div className="fixed inset-0 opacity-30 bg-gradient-to-tr from-[#B08A6A]/30 via-transparent to-[#C9A27E]/20 pointer-events-none" />
      {/* Floating Header & Navigation Bar */}
      <nav className={`sticky top-0 z-50 ${navClass} backdrop-blur-xl bg-black/10 border-b transition-all duration-300`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#B08A6A] to-[#A8744F] flex items-center justify-center text-white font-black text-lg shadow-sm shadow-[#B08A6A]/20 transform group-hover:scale-105 transition-all">
              A
            </div>
            <span className={`font-bold text-lg tracking-tight ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>
              AlmaLink
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {['landing', 'dashboard', 'directory', 'stories', 'register'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all capitalize ${
                  activeTab === tab 
                    ? darkMode ? 'bg-[#B08A6A]/15 text-[#C9A27E] font-semibold' : 'bg-[#ebd8b9] text-[#8f5e35] font-semibold'
                    : darkMode ? 'text-[#C9C4B8] hover:text-[#F3F0E8] hover:bg-[#202024]' : 'text-[#6f655b] hover:text-[#1f1a17] hover:bg-[#f3e4cf]'
                }`}
              >
                {tab === 'landing' ? 'Home' : tab === 'register' ? 'Join Portal' : tab}
              </button>
            ))}

            <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-800 mx-2 hidden sm:block" />

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl ${darkMode ? 'bg-[#17171A] border-[#2A2A2E] text-[#F3F0E8]' : 'bg-[#f9efe2] border-[#e2d5c1] text-[#1f1a17]'} border hover:scale-105 active:scale-95 transition-all shadow-[0_8px_24px_rgba(0,0,0,0.12)]`}
              aria-label="Toggle Theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Container Layout Matrix */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 relative z-10">
        
        {/* VIEW 1: LANDING HERO HERO SECTION */}
        {activeTab === 'landing' && (
          <div className="space-y-24 py-6 transition-all duration-500 animate-fade-in">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${pillClass}`}>
                ✨ Next-Gen Alumni Networking
              </span>
              <h1 className={`text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] ${darkMode ? 'text-[#F3F0E8]' : 'text-[#fff8ef]'}`}>
                Stay Connected with Your <span className="text-[#ffcf9f]">Alumni Legacy</span>
              </h1>
              <p className={`text-base sm:text-lg ${mutedTextClass} leading-relaxed max-w-2xl mx-auto`}>
                The modern portal built to rediscover lifelong class peers, unlock industry mentorships, and track global professional achievements.
              </p>
              <div className="flex justify-center items-center gap-4 pt-4">
                <button onClick={() => setActiveTab('directory')} className={`px-6 py-3 rounded-xl ${buttonPrimaryClass} font-semibold text-sm shadow-sm shadow-[#B08A6A]/20 hover:shadow-md hover:shadow-[#B08A6A]/25 transform hover:-translate-y-0.5 active:translate-y-0 transition-all`}>
                  Explore Directory
                </button>
                <button onClick={() => setActiveTab('register')} className={`px-6 py-3 rounded-xl ${buttonSecondaryClass} font-semibold text-sm shadow-sm transform hover:-translate-y-0.5 active:translate-y-0 transition-all`}>
                  Register Profile
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { icon: '🌍', title: 'Global Directory', desc: 'Instantly pinpoint verified alumni profiles working across world-leading industries.' },
                { icon: '💎', title: 'Inspiring Spotlights', desc: 'Read deeply curated professional chronicles highlighting elite design and executive wins.' },
                { icon: '⚡', title: 'Peer Mentorship', desc: 'Easily coordinate consultation parameters with seasoned seniors for strategic career growth.' }
              ].map((feat, idx) => (
                <div key={idx} className={`${surfaceClass} p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_14px_38px_rgba(0,0,0,0.18)] transition-all duration-300 group hover:-translate-y-1`}>
                  <div className={`w-12 h-12 rounded-xl ${subSurfaceClass} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                    {feat.icon}
                  </div>
                  <h3 className={`font-bold text-lg ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>{feat.title}</h3>
                  <p className={`text-sm ${mutedTextClass} mt-2 leading-relaxed`}>{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 2: EXECUTIVE DATA METRICS DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-10 animate-fade-in">
            <header>
              <h1 className={`text-3xl font-extrabold tracking-tight ${darkMode ? 'text-[#F3F0E8]' : 'text-[#fff8ef]'}`}>Welcome Back, Alum!</h1>
              <p className={`mt-1 ${mutedTextClass}`}>Here is your network telemetry and profile overview index.</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'Total Global Alumni', val: alumniList.length + 14246, sub: 'Updated instantly', color: 'from-[#B08A6A] to-[#A8744F]' },
                { label: 'Active Mentors Panel', val: '384', sub: 'Across 14 timezones', color: 'from-[#C9A27E] to-[#B08A6A]' },
                { label: 'Saved Direct Profiles', val: bookmarkedIds.size, sub: 'Click heart tags to save', color: 'from-[#C9A27E] to-[#A8744F]', isDynamic: true }
              ].map((card, i) => (
                <div key={i} className={`${surfaceClass} p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.12)] relative overflow-hidden group`}>
                  <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${card.color}`} />
                  <p className={`text-xs font-semibold uppercase tracking-wider ${subtleTextClass}`}>{card.label}</p>
                  <p className={`text-4xl font-black mt-3 bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>{card.val}</p>
                  <p className={`text-xs mt-2 ${card.isDynamic ? subtleTextClass : `${accentTextClass} font-medium`}`}>{card.sub}</p>
                </div>
              ))}
            </div>

            <div className={`${surfaceClass} p-6 sm:p-8 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.12)] space-y-6`}>
              <h3 className={`font-bold text-xl ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>Quick Navigation Framework</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button onClick={() => setActiveTab('directory')} className={`p-5 text-left rounded-xl ${subSurfaceClass} hover:border-[#B08A6A] shadow-sm hover:shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all group transform hover:-translate-y-0.5`}>
                  <p className={`font-bold ${accentTextClass} group-hover:underline flex items-center gap-1`}>Explore Network Directory →</p>
                  <p className={`text-xs ${mutedTextClass} mt-1.5 leading-relaxed`}>Map connections inside leading architecture squads.</p>
                </button>
                <button onClick={() => setActiveTab('register')} className={`p-5 text-left rounded-xl ${subSurfaceClass} hover:border-[#C9A27E] shadow-sm hover:shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all group transform hover:-translate-y-0.5`}>
                  <p className={`font-bold ${accentTextClass} group-hover:underline flex items-center gap-1`}>Join Onboarding Registry →</p>
                  <p className={`text-xs ${mutedTextClass} mt-1.5 leading-relaxed`}>Inject your professional card profile explicitly into the live database.</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: FILTERS & CARD PLATFORM SEARCH ECOSYSTEM */}
        {activeTab === 'directory' && (
          <div className="space-y-8 animate-fade-in">
            <header>
              <h1 className={`text-3xl font-extrabold tracking-tight ${darkMode ? 'text-[#F3F0E8]' : 'text-[#fff8ef]'}`}>Alumni Directory</h1>
              <p className={`mt-1 ${mutedTextClass}`}>Isolate and filter verified campus graduates via interactive parameter tokens.</p>
            </header>

            <div className="space-y-4">
              <div className="relative max-w-2xl">
                <div className={`absolute inset-y-0 left-4 flex items-center pointer-events-none ${mutedTextClass} text-base`}>
                  🔍
                </div>
                <input 
                  type="text" 
                  placeholder="Search database by name, company, or professional role..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-11 pr-5 py-3 rounded-xl border shadow-sm focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all text-sm ${inputClass}`}
                />
              </div>

              <div className="flex flex-wrap gap-2 items-center pt-1">
                <span className={`text-xs font-semibold ${mutedTextClass} uppercase tracking-wider mr-2`}>Filter Industry:</span>
                {['All', 'Tech', 'Design', 'Finance'].map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
                      selectedIndustry === ind
                        ? 'bg-[#B08A6A] text-white border-[#B08A6A] shadow-sm shadow-[#B08A6A]/10'
                        : `${darkMode ? 'bg-[#17171A] border-[#2A2A2E] text-[#C9C4B8] hover:border-[#C9A27E]' : 'bg-[#f8efe0] border-[#e2d5c1] text-[#6f655b] hover:border-[#c69467]'}`
                    }`}
                  >
                    {ind === 'All' ? '💼 Show All Sectors' : ind}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAlumni.map((alum) => {
                const isSaved = bookmarkedIds.has(alum.id);
                return (
                  <div key={alum.id} className={`${surfaceClass} rounded-2xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] flex flex-col justify-between hover:shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-all duration-300 group relative`}>
                    <div className="cursor-pointer" onClick={() => viewProfileHandler(alum)}>
                      <div className="flex items-center justify-between mb-4">
                        <img src={alum.image} alt={alum.name} className={`w-12 h-12 rounded-full object-cover ring-2 ${darkMode ? 'ring-[#2A2A2E]' : 'ring-[#e2d5c1]'} group-hover:ring-[#B08A6A]/20 transition-all`} />
                        <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg ${subSurfaceClass} ${mutedTextClass} uppercase tracking-wider`}>
                          Class of {alum.classOf}
                        </span>
                      </div>
                      <h3 className={`font-bold text-base ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'} group-hover:${accentTextClass} transition-colors`}>{alum.name}</h3>
                      
                      <div className={`mt-3 pt-3 border-t ${darkMode ? 'border-[#2A2A2E]' : 'border-[#e7ddcf]'} space-y-0.5`}>
                        <p className={`font-medium text-sm ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>{alum.role}</p>
                        <p className={`text-xs ${mutedTextClass}`}>@{alum.company} • <span className="italic">{alum.industry}</span></p>
                      </div>
                    </div>

                    <div className={`flex gap-2 mt-5 pt-3 border-t ${darkMode ? 'border-slate-800/40' : 'border-[#e7ddcf]'}`}>
                      <button onClick={() => viewProfileHandler(alum)} className={`flex-1 py-2 text-xs font-semibold rounded-xl text-center transition-all ${darkMode ? 'text-[#C9A27E] bg-[#202024] hover:bg-[#2A2A2E]' : 'text-[#8f5e35] bg-[#f4e9d9] hover:bg-[#ebd8b9]'}`}>
                        View Profile
                      </button>
                      <button 
                        onClick={() => toggleBookmark(alum.id)}
                        className={`px-3 py-2 text-xs rounded-xl border transition-all ${
                          isSaved ? (darkMode ? 'bg-[#202024] border-[#B08A6A] text-[#C9A27E]' : 'bg-[#f4e9d9] border-[#c69467] text-[#8f5e35]') : (darkMode ? 'bg-[#17171A] text-[#8F8A80] hover:text-[#C9A27E]' : 'bg-[#fffaf3] text-[#8d7c66] hover:text-[#8f5e35]')
                        }`}
                        aria-label="Bookmark profile"
                      >
                        ❤️
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 4: DETAILED COMPREHENSIVE CAREER CARD PROFILE */}
        {activeTab === 'profile' && selectedAlumProfile && (
          <div className="space-y-6 max-w-3xl mx-auto animate-fade-in">
            <button onClick={() => setActiveTab('directory')} className={`inline-flex items-center gap-1 text-sm ${accentTextClass} font-semibold hover:underline group`}>
              ← Back to Directory Index
            </button>
            <div className={`${surfaceClass} rounded-2xl p-6 sm:p-8 shadow-[0_14px_38px_rgba(0,0,0,0.18)] space-y-8 relative overflow-hidden`}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                <img src={selectedAlumProfile.image} alt={selectedAlumProfile.name} className={`w-20 h-20 rounded-xl object-cover ring-4 ${darkMode ? 'ring-[#B08A6A]/10' : 'ring-[#e7d0b3]'} shadow-sm`} />
                <div className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <h2 className={`text-2xl font-black tracking-tight ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>{selectedAlumProfile.name}</h2>
                    <span className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-full ${darkMode ? 'bg-[#E9E3D6] text-[#A8744F]' : 'bg-[#f4e9d9] text-[#8f5e35]'} w-max mx-auto sm:mx-0`}>Class of {selectedAlumProfile.classOf}</span>
                  </div>
                  <p className={`text-base font-medium ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>{selectedAlumProfile.role} at <span className={`font-semibold ${accentTextClass}`}>{selectedAlumProfile.company}</span></p>
                  <p className={`text-xs ${mutedTextClass}`}>📍 {selectedAlumProfile.location || "Global Ecosystem"} • 💼 {selectedAlumProfile.industry}</p>
                </div>
              </div>
              <div className={`pt-6 border-t ${darkMode ? 'border-[#2A2A2E]' : 'border-[#e7ddcf]'} space-y-3`}>
                <h4 className={`font-bold text-base ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>Executive Journey Summary</h4>
                <p className={`text-sm ${mutedTextClass} leading-relaxed font-normal ${subSurfaceClass} p-5 rounded-xl border ${darkMode ? 'border-[#2A2A2E]' : 'border-[#e2d5c1]'} italic`}>
                  "{selectedAlumProfile.story || "No bio added yet by this member."}"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 5: CHRONICLES & CHANNELS */}
        {activeTab === 'stories' && (
          <div className="space-y-10 animate-fade-in">
            <div className={`${surfaceClass} rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.12)] relative overflow-hidden`}>
              <div className={`absolute top-0 right-0 w-[300px] h-[300px] ${darkMode ? 'bg-[#C9A27E]/15' : 'bg-[#d8b591]/20'} blur-[100px] rounded-full`} />
              <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>Inspirational Impact Chronicles</h2>
              <p className={`mt-2 max-w-xl text-xs sm:text-sm ${mutedTextClass}`}>Deep analytical breakdowns tracking how our graduates actively calibrate industry standards across the globe.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {alumniList.map((alum) => (
                <div key={alum.id} className={`${surfaceClass} rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.12)] flex flex-col justify-between hover:shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-shadow`}>
                  <div className="space-y-4">
                    <div>
                      <h3 className={`text-xl font-bold ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'} tracking-tight`}>{alum.name}</h3>
                      <p className={`text-xs ${mutedTextClass} font-medium mt-0.5`}>Class of {alum.classOf} — {alum.role} @ {alum.company}</p>
                    </div>
                    <p className={`italic text-sm leading-relaxed border-l-2 ${darkMode ? 'text-[#C9C4B8] border-[#2A2A2E]' : 'text-[#6f655b] border-[#e2d5c1]'} pl-4`}>
                      "{alum.story || 'Biography timeline document parsing currently pending authorization clearance processing.'}"
                    </p>
                  </div>
                  <button onClick={() => viewProfileHandler(alum)} className={`mt-6 w-full py-2.5 text-xs font-semibold rounded-xl border transition-all text-center ${darkMode ? 'bg-[#202024] border-[#2A2A2E] text-[#C9A27E] hover:bg-[#2A2A2E]' : 'bg-[#f4e9d9] border-[#e2d5c1] text-[#8f5e35] hover:bg-[#ebd8b9]'}`}>
                    Analyze Full Biography →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 6: MEMBERSHIP FORM STEP PANEL */}
        {activeTab === 'register' && (
          <div className={`${surfaceClass} max-w-xl mx-auto rounded-2xl p-6 sm:p-8 shadow-[0_14px_38px_rgba(0,0,0,0.18)] space-y-6 animate-fade-in`}>
            <header className={`border-b ${darkMode ? 'border-[#2A2A2E]' : 'border-[#e7ddcf]'} pb-4`}>
              <h1 className={`text-2xl font-bold tracking-tight ${darkMode ? 'text-[#F3F0E8]' : 'text-[#221d18]'}`}>Onboard New Profile Card</h1>
              <p className={`text-xs mt-1 ${mutedTextClass}`}>Inject your current professional details straight into the live registry context matrix.</p>
            </header>

            {formSuccess ? (
              <div className={`p-6 ${subSurfaceClass} ${accentTextClass} text-center rounded-xl text-sm font-semibold animate-pulse`}>
                ✓ Success! Your profile was securely injected. Rerouting to database list...
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className={`text-[11px] font-bold ${mutedTextClass} uppercase tracking-wider`}>Full Name *</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={`w-full px-3.5 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all`} placeholder="e.g. Emma John" />
                  </div>
                  <div className="space-y-1">
                    <label className={`text-[11px] font-bold ${mutedTextClass} uppercase tracking-wider`}>Class Year *</label>
                    <input type="text" required value={formData.classOf} onChange={e => setFormData({...formData, classOf: e.target.value})} className={`w-full px-3.5 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all`} placeholder="e.g. 2025" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className={`text-[11px] font-bold ${mutedTextClass} uppercase tracking-wider`}>Job Title / Role *</label>
                    <input type="text" required value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className={`w-full px-3.5 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all`} placeholder="e.g. Engineer" />
                  </div>
                  <div className="space-y-1">
                    <label className={`text-[11px] font-bold ${mutedTextClass} uppercase tracking-wider`}>Company Ecosystem *</label>
                    <input type="text" required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className={`w-full px-3.5 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all`} placeholder="e.g. Microsoft" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className={`text-[11px] font-bold ${mutedTextClass} uppercase tracking-wider`}>Industry Sector</label>
                    <select value={formData.industry} onChange={e => setFormData({...formData, industry: e.target.value})} className={`w-full px-3.5 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all`}>
                      <option value="Tech">Technology</option>
                      <option value="Design">Design</option>
                      <option value="Finance">Finance</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className={`text-[11px] font-bold ${mutedTextClass} uppercase tracking-wider`}>Location</label>
                    <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className={`w-full px-3.5 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all`} placeholder="e.g. Kochi, India" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className={`text-[11px] font-bold ${mutedTextClass} uppercase tracking-wider`}>Short Professional Bio Journey</label>
                  <textarea rows="3" value={formData.story} onChange={e => setFormData({...formData, story: e.target.value})} className={`w-full px-3.5 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-[#B08A6A]/20 focus:border-[#B08A6A] transition-all resize-none`} placeholder="Detail your career path, milestones, or mentorship parameters..."></textarea>
                </div>

                <button type="submit" className={`w-full py-3 rounded-xl ${buttonPrimaryClass} font-semibold text-sm shadow-sm transition-all transform active:scale-[0.99] mt-2`}>
                  Inject Profile Card Into Directory
                </button>
              </form>
            )}
          </div>
        )}

      </main>
    </div>
  );
}