import React, { useState, useEffect } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { Header } from './components/Header';

// --- MOCK DATA FOR PAGES ---

const NEWS_DATA = [
  { date: '2024.05.20', title: 'OCEANCHAIN MAINNET LAUNCH', desc: 'The decentralized data layer is now live. 这里的中文描述...' },
  { date: '2024.04.15', title: 'STRATEGIC PARTNERSHIP WITH POLYGON', desc: 'Expanding the ecosystem cross-chain. 合作新闻...' },
  { date: '2024.03.10', title: 'SERIES A FUNDING SECURED', desc: '$10M raised to fuel the Web3 revolution. 融资消息...' },
];

const TEAM_DATA = [
  { name: 'ALEX.K', role: 'CEO / FOUNDER', id: '01', img: 'https://placehold.co/400x600/001133/00FFF2/png?text=AK' },
  { name: 'SARAH.J', role: 'CTO', id: '02', img: 'https://placehold.co/400x600/001133/00FFF2/png?text=SJ' },
  { name: 'MIKE.T', role: 'LEAD DEV', id: '03', img: 'https://placehold.co/400x600/001133/00FFF2/png?text=MT' },
  { name: 'LINA.W', role: 'PRODUCT', id: '04', img: 'https://placehold.co/400x600/001133/00FFF2/png?text=LW' },
  { name: 'DAVID.C', role: 'DESIGN LEAD', id: '05', img: 'https://placehold.co/400x600/001133/00FFF2/png?text=DC' },
];

const JOBS_DATA = [
  { title: 'SENIOR RUST ENGINEER', loc: 'REMOTE', type: 'FULL-TIME' },
  { title: 'FRONTEND WIZARD', loc: 'JEREZ / REMOTE', type: 'FULL-TIME' },
  { title: 'COMMUNITY MANAGER', loc: 'ASIA', type: 'PART-TIME' },
];

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activePage, setActivePage] = useState('intro');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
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
              {NEWS_DATA.map((item, i) => (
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
            {/* Grid Layout: 5 columns on medium+ screens to force single row */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full">
              {TEAM_DATA.map((member) => (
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
              {JOBS_DATA.map((job, i) => (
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
          <div className="flex flex-col items-center justify-center text-center z-10 w-full max-w-7xl px-4">
            {/* Center Title with Holographic Split Interaction */}
            <div className="relative mb-4 animate-in fade-in zoom-in-95 duration-1000">
              <h1 
                className="text-[4rem] md:text-[6rem] lg:text-[7rem] font-['Press_Start_2P'] leading-none select-none transition-all duration-75 ease-out will-change-transform"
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

            {/* Intro Text Container - Widened to max-w-6xl */}
            <div className="w-full max-w-6xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 flex flex-col items-center gap-6">
              
              {/* Main Headline */}
              <div className="flex flex-col items-center gap-2">
                <h2 className="text-cyan-400 font-['Press_Start_2P'] text-sm md:text-lg tracking-[0.2em] uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
                  Web3’s Airdrop Engine
                </h2>
                 <p className="text-cyan-800 font-bold tracking-[0.5em] text-xs md:text-sm">
                  洋链 —— Web3 空投先锋
                </p>
              </div>

              {/* Feature Block 1 - Stylized */}
              <div className="flex flex-col items-center gap-4 w-full mt-2">
                 {/* English Description - Single line with non-breaking space */}
                 <p className="text-gray-100 font-sans text-xl md:text-2xl lg:text-3xl font-light tracking-wider leading-tight drop-shadow-md text-center px-4">
                  Real on-chain tasks. Real interaction data. Real early&nbsp;hype.
                 </p>
                 
                 {/* English Box Slogan */}
                 <div className="relative group transform transition-transform duration-500 hover:scale-105">
                   <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
                   <div className="relative flex items-center bg-black/80 border border-cyan-500/40 px-6 py-4 shadow-[0_0_25px_rgba(34,211,238,0.1)] backdrop-blur-md min-w-[300px] justify-center">
                     <div className="w-1.5 h-full absolute left-0 top-0 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse"></div>
                     <p className="font-['Press_Start_2P'] text-[1rem] md:text-[1.3rem] text-cyan-300 tracking-wider drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] whitespace-nowrap">
                       Launch Projects to the Moon
                     </p>
                   </div>
                 </div>

                 {/* Chinese Description */}
                 <p className="text-gray-400 text-sm md:text-lg font-bold tracking-[0.25em] font-sans mt-2 text-center opacity-80">
                  真链上交互，真交互数据，真早期热度
                 </p>

                 {/* Chinese Box Slogan */}
                 <div className="relative group transform transition-transform duration-500 hover:scale-105">
                   <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
                   <div className="relative flex items-center bg-black/80 border border-cyan-500/40 px-8 py-3 shadow-[0_0_25px_rgba(34,211,238,0.1)] backdrop-blur-md min-w-[200px] justify-center">
                     <div className="w-1.5 h-full absolute left-0 top-0 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse"></div>
                     <p className="text-[1.1rem] md:text-[1.4rem] text-cyan-300 font-black tracking-[0.2em] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)] whitespace-nowrap font-sans">
                       助力项目起飞
                     </p>
                   </div>
                 </div>
              </div>
              <div className="flex flex-col items-center w-full mt-3">
                {/* Feature Block 2 */}
                <div className="space-y-3 text-center mb-6">
                  <p className="text-gray-300 font-sans text-lg md:text-xl tracking-wide">
                    Most detailed airdrop guides. Fiercest growth engine.
                  </p>
                  <p className="text-gray-600 text-sm md:text-base font-bold tracking-[0.2em]">
                    最详细的空投教程，最猛烈的增长引擎
                  </p>
                </div>
                {/* Coming Soon - Closer to above */}
                <div className="pt-6 border-t border-white/5 w-1/2 text-center">
                   <p className="font-['Press_Start_2P'] text-[0.7rem] text-cyan-500/60 animate-pulse mb-2 tracking-widest">
                      News + Forum coming soon.
                   </p>
                   <p className="text-xs text-cyan-900 font-bold tracking-[0.3em]">
                      新闻站 + 论坛即将上线
                   </p>
                </div>
              </div>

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
        className={`relative z-10 w-full h-full pt-28 pb-10 overflow-y-auto overflow-x-hidden flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
          isExiting ? 'opacity-0 blur-lg scale-95' : 'opacity-100 blur-0 scale-100'
        }`}
      >
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
