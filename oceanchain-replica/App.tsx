import React, { useState, useEffect } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { Header } from './components/Header';

// --- INTERFACES ---
interface NewsItem {
  date: string;
  title: string;
  desc: string;
}

interface TeamMember {
  name: string;
  role: string;
  id: string;
  img: string;
}

interface JobItem {
  title: string;
  loc: string;
  type: string;
}

interface ApiResponse<T> {
  code: number;
  msg: string;
  data: T;
}

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activePage, setActivePage] = useState('intro');
  const [isExiting, setIsExiting] = useState(false);
  
  // --- DATA STATE ---
  const [newsData, setNewsData] = useState<NewsItem[]>([]);
  const [teamData, setTeamData] = useState<TeamMember[]>([]);
  const [jobsData, setJobsData] = useState<JobItem[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // --- FETCH DATA ---
  useEffect(() => {
    // 使用环境变量中的 API 地址，如果未定义则回退到本地开发地址
    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

    // Fetch News
    fetch(`${API_BASE}/api/news`)
      .then(res => res.json())
      .then((data: ApiResponse<NewsItem[]>) => {
        if (data.code === 1) setNewsData(data.data);
      })
      .catch(err => console.error("Failed to fetch news:", err));

    // Fetch Team
    fetch(`${API_BASE}/api/team`)
      .then(res => res.json())
      .then((data: ApiResponse<TeamMember[]>) => {
        if (data.code === 1) setTeamData(data.data);
      })
      .catch(err => console.error("Failed to fetch team:", err));

    // Fetch Jobs
    fetch(`${API_BASE}/api/jobs`)
      .then(res => res.json())
      .then((data: ApiResponse<JobItem[]>) => {
        if (data.code === 1) setJobsData(data.data);
      })
      .catch(err => console.error("Failed to fetch jobs:", err));
  }, []);

  // --- NAVIGATION HANDLER WITH TRANSITION ---
  const handleNavigate = (pageId: string) => {
    if (pageId === activePage || isExiting) return;
    
    // Start exit animation
    setIsExiting(true);
    
    // Wait for animation, then switch page and enter
    setTimeout(() => {
      setActivePage(pageId);
      setIsExiting(false);
      window.scrollTo(0, 0);
    }, 500);
  };

  // --- RENDER CONTENT BASED ON PAGE ---
  const renderContent = () => {
    switch (activePage) {
      case 'news':
        return (
          <div className="w-full max-w-4xl px-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
             <h2 className="text-3xl md:text-4xl font-['Press_Start_2P'] text-cyan-400 mb-12 text-center drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              COMPANY NEWS
            </h2>
            <div className="flex flex-col gap-6">
              {newsData.map((item, i) => (
                <div key={i} className="group relative p-6 border border-white/10 bg-black/40 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
                  {/* Decorative corner */}
                  <div className="absolute top-0 left-0 w-2 h-2 bg-cyan-500/0 group-hover:bg-cyan-500/100 transition-all duration-300" />
                  
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-2">
                    <span className="font-['Press_Start_2P'] text-xs text-cyan-600">{item.date}</span>
                    <h3 className="font-['Press_Start_2P'] text-sm md:text-base text-gray-100 group-hover:text-cyan-300 transition-colors">{item.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm md:text-base font-sans leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="w-[90%] max-w-[1800px] px-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
             <h2 className="text-3xl md:text-4xl font-['Press_Start_2P'] text-cyan-400 mb-12 text-center drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              CORE TEAM
            </h2>
            {/* Grid Layout: Auto-fit columns to show all members */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 w-full">
              {teamData.map((member) => (
                <div key={member.id} className="group flex flex-col items-center text-center w-full">
                  {/* Avatar Frame - Rectangular (Vertical) Aspect Ratio */}
                  <div className="relative w-full aspect-[3/5] mb-6 p-1 border-2 border-white/10 group-hover:border-cyan-500/80 transition-colors duration-300 rounded-sm bg-black/50 shadow-2xl shadow-black/50 overflow-hidden">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 group-hover:scale-105 duration-700" />
                    <div className="absolute bottom-3 right-3 text-xs font-['Press_Start_2P'] text-cyan-500/50">{member.id}</div>
                    {/* Corner Accent */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors duration-300"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors duration-300"></div>
                  </div>
                  
                  {/* Name */}
                  <h3 className="font-['Press_Start_2P'] text-lg md:text-xl lg:text-2xl text-white mb-2 group-hover:text-cyan-300 transition-colors tracking-wide drop-shadow-md whitespace-nowrap">
                    {member.name}
                  </h3>
                  {/* Role */}
                  <p className="text-xs md:text-sm text-gray-400 font-bold tracking-[0.2em] uppercase">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'careers':
        return (
          <div className="w-full max-w-4xl px-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h2 className="text-3xl md:text-4xl font-['Press_Start_2P'] text-cyan-400 mb-12 text-center drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              JOIN THE GRID
            </h2>
            <div className="grid gap-4">
              {jobsData.map((job, i) => (
                <div key={i} className="flex flex-col md:flex-row items-center justify-between p-6 border border-white/10 bg-white/5 hover:bg-cyan-900/10 transition-colors duration-300">
                  <div className="text-center md:text-left mb-4 md:mb-0">
                    <h3 className="font-['Press_Start_2P'] text-xs md:text-sm text-white mb-2">{job.title}</h3>
                    <div className="flex gap-4 justify-center md:justify-start text-[10px] text-cyan-500/80 font-bold tracking-wider">
                      <span>{job.loc}</span>
                      <span>/</span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <button className="px-6 py-3 border border-cyan-500 text-cyan-500 font-['Press_Start_2P'] text-[10px] hover:bg-cyan-500 hover:text-black transition-all duration-200">
                    APPLY_
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'intro':
      default:
        return (
          <div className="flex flex-col items-center justify-center text-center">
            {/* Center Title with Holographic Split Interaction */}
            <div className="relative mb-8 animate-in fade-in zoom-in-95 duration-1000 px-4">
              <h1 
                className="text-[7vw] md:text-[7vw] font-['Press_Start_2P'] leading-none select-none transition-all duration-75 ease-out will-change-transform"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '2px rgba(0, 255, 242, 0.8)',
                  textShadow: `
                    0 0 30px rgba(0, 89, 255, 0.5),
                    ${mousePos.x * -10}px ${mousePos.y * -10}px 0px rgba(0, 255, 242, 0.4), 
                    ${mousePos.x * 10}px ${mousePos.y * 10}px 0px rgba(147, 51, 234, 0.4)
                  `,
                  letterSpacing: `${0.02 + Math.abs(mousePos.x) * 0.01}em`
                }}
              >
                OceanChain
              </h1>
            </div>

            {/* Intro Subtitle */}
            <div className="max-w-2xl px-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              <p className="text-cyan-200/80 font-['Press_Start_2P'] text-[0.5rem] md:text-[0.8rem] leading-loose tracking-widest">
                OceanChain – <span className="text-cyan-400">WEB3's</span> Airdrop Engine.
                <br />
                <span className="font-sans font-black tracking-[0.2em] text-cyan-100/90 text-[0.7rem] md:text-[1rem] inline-block mt-2 mb-1">
                  洋链 —— Web3 空投先锋
                </span>
                <br className="block my-2" />
                Real on-chain tasks.Real interaction data.Real early hype.Launch Projects to the Moon 
                Fastest airdrop guides for users. Authentic growth for projects.
                News + Forum coming soon.
                <br />
                <span className="font-sans font-black tracking-[0.2em] text-cyan-100/90 text-[0.7rem] md:text-[1rem] inline-block mt-2">
                  真链上交互，真交互数据，真早期热度，助力项目起飞
                  全面详细空投教程，项目最纯增长引擎
                  新闻站 + 论坛即将上线
                </span>
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative w-full h-screen bg-black text-white overflow-hidden selection:bg-cyan-500 selection:text-black font-sans">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParticleBackground />
      </div>

      {/* Header (Contains Logo & Navigation) */}
      <Header activePage={activePage} onNavigate={handleNavigate} />

      {/* Main Content Layer with Global Transition */}
      <div 
        className={`relative z-10 w-full h-full pt-24 md:pt-28 pb-10 overflow-y-auto overflow-x-hidden flex flex-col items-center transition-all duration-500 ease-in-out ${
          activePage === 'intro' ? 'justify-center' : 'justify-start'
        } ${
          isExiting ? 'opacity-0 blur-lg scale-95' : 'opacity-100 blur-0 scale-100'
        }`}
      >
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
