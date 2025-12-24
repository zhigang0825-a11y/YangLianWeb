import React, { useState, useEffect } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { Header } from './components/Header';

// --- MOCK DATA FOR PAGES ---

const NEWS_DATA = [
  { date: '2024.05.20', title: 'OCEANCHAIN MAINNET LAUNCH', desc: 'The decentralized data layer is now live. 这里的中文描述...', img: 'https://placehold.co/800x400/001133/00FFF2/png?text=Mainnet+Launch' },
  { date: '2024.04.15', title: 'STRATEGIC PARTNERSHIP WITH POLYGON', desc: 'Expanding the ecosystem cross-chain. 合作新闻...', img: 'https://placehold.co/800x400/001133/00FFF2/png?text=Polygon+Partnership' },
  { date: '2024.03.10', title: 'SERIES A FUNDING SECURED', desc: '$10M raised to fuel the Web3 revolution. 融资消息...', img: 'https://placehold.co/800x400/001133/00FFF2/png?text=Series+A+Funding' },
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
  const [activePage, setActivePage] = useState(() => {
    return sessionStorage.getItem('oceanchain_active_page') || 'intro';
  });
  
  // Persist activePage state
  useEffect(() => {
    sessionStorage.setItem('oceanchain_active_page', activePage);
  }, [activePage]);

  const [selectedNews, setSelectedNews] = useState<any>(null);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [isExiting, setIsExiting] = useState(false);

  // --- API DATA STATES ---
  const [newsList, setNewsList] = useState<any[]>([]);
  const [teamList, setTeamList] = useState<any[]>([]);
  const [jobsList, setJobsList] = useState<any[]>([]);

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

  const formatJobType = (type: string) => {
    const map: Record<string, string> = {
      'FULL-TIME': '全职',
      'PART-TIME': '兼职',
      'CONTRACT': '合同',
      'INTERNSHIP': '实习'
    };
    return map[type] || type;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsRes, teamRes, jobsRes] = await Promise.all([
          fetch(`${API_BASE}/api/news`).then(res => res.json()),
          fetch(`${API_BASE}/api/team`).then(res => res.json()),
          fetch(`${API_BASE}/api/jobs`).then(res => res.json())
        ]);

        if (newsRes.code === 1) setNewsList(newsRes.data);
        if (teamRes.code === 1) setTeamList(teamRes.data);
        if (jobsRes.code === 1) setJobsList(jobsRes.data);
      } catch (err) {
        console.error("Failed to fetch data from backend:", err);
        // Fallback to mock data if API fails
        setNewsList(NEWS_DATA);
        setTeamList(TEAM_DATA);
        setJobsList(JOBS_DATA);
      }
    };

    fetchData();
  }, [API_BASE]);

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
  const handleNavigate = (pageId: string, data: any = null) => {
    if ((pageId === activePage && !data) || isExiting) return;
    
    // Start exit animation
    setIsExiting(true);
    
    // Wait for animation, then switch page and enter
    setTimeout(() => {
      setActivePage(pageId);
      if (pageId === 'news-detail' && data) setSelectedNews(data);
      if (pageId === 'team-detail' && data) setSelectedMember(data);
      if (pageId === 'job-detail' && data) setSelectedJob(data);
      setIsExiting(false);
      window.scrollTo(0, 0);
    }, 500);
  };

  // --- RENDER CONTENT BASED ON PAGE ---
  const renderContent = () => {
    switch (activePage) {
      case 'news':
        return (
          <div className="w-full max-w-5xl px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
             <h2 className="text-2xl md:text-4xl font-['Press_Start_2P'] text-cyan-400 mb-8 md:mb-12 text-center drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              COMPANY NEWS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {newsList.map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => handleNavigate('news-detail', item)}
                  className="group relative flex flex-col border border-white/10 bg-black/40 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 overflow-hidden cursor-pointer"
                >
                  {/* News Image */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale-[50%] group-hover:grayscale-0" 
                    />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                    <div className="absolute top-3 left-3 md:top-4 md:left-4">
                       <span className="font-['Press_Start_2P'] text-[8px] md:text-[10px] text-cyan-400 bg-black/60 px-2 py-1 backdrop-blur-md border border-cyan-500/30">
                          {item.date}
                       </span>
                    </div>
                  </div>

                  {/* News Content */}
                  <div className="p-4 md:p-6 flex flex-col flex-grow">
                    <h3 className="font-['Press_Start_2P'] text-xs md:text-base text-gray-100 group-hover:text-cyan-300 transition-colors mb-3 md:mb-4 leading-relaxed">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-xs md:text-sm font-sans leading-relaxed line-clamp-3">
                      {item.desc}
                    </p>
                    <div className="mt-auto pt-4 md:pt-6 flex items-center gap-2 text-[8px] md:text-[10px] font-['Press_Start_2P'] text-cyan-600 group-hover:text-cyan-400 transition-colors">
                      <span>READ MORE</span>
                      <span className="animate-pulse">_</span>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-6 h-6 md:w-8 md:h-8 pointer-events-none">
                    <div className="absolute top-0 right-0 w-full h-[1px] bg-cyan-500/0 group-hover:bg-cyan-500/50 transition-all"></div>
                    <div className="absolute top-0 right-0 w-[1px] h-full bg-cyan-500/0 group-hover:bg-cyan-500/50 transition-all"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'news-detail':
        if (!selectedNews) return null;
        return (
          <div className="w-full max-w-4xl px-4 sm:px-6 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Back Button */}
            <button 
              onClick={() => handleNavigate('news')}
              className="flex items-center gap-3 md:gap-4 text-cyan-500 font-['Press_Start_2P'] text-[8px] md:text-[10px] mb-8 md:mb-12 hover:text-cyan-400 transition-colors group"
            >
              <span className="group-hover:-translate-x-2 transition-transform">{"<"}</span> BACK TO NEWS
            </button>

            {/* Detail Header */}
            <div className="relative w-full aspect-[4/3] md:aspect-[21/9] mb-6 md:mb-10 border border-white/10 overflow-hidden shadow-2xl shadow-cyan-500/10">
              <img 
                src={selectedNews.img} 
                alt={selectedNews.title} 
                className="w-full h-full object-cover grayscale-[20%]" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                 <span className="font-['Press_Start_2P'] text-[8px] md:text-[10px] text-cyan-400 bg-black/80 px-2 md:px-3 py-1 md:py-1.5 backdrop-blur-md border border-cyan-500/40">
                    {selectedNews.date}
                 </span>
              </div>
            </div>

            {/* Detail Content */}
            <div className="space-y-6 md:space-y-8">
              <h1 
                className="text-xl md:text-4xl text-white leading-tight drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                style={{ fontFamily: 'SimSun, "宋体", serif' }}
              >
                {selectedNews.title}
              </h1>
              
              <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>

              <div className="prose prose-invert max-w-none" style={{ fontFamily: 'SimSun, "宋体", serif' }}>
                {selectedNews.desc ? selectedNews.desc.split('\n').filter((p: string) => p.trim() !== '').map((paragraph: string, idx: number) => (
                  <p key={idx} className="text-gray-300 text-base md:text-xl leading-relaxed mt-4 md:mt-6" style={{ textIndent: '2em' }}>
                    {paragraph}
                  </p>
                )) : (
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed mt-4 md:mt-6" style={{ textIndent: '2em' }}>
                    暂无详细内容。
                  </p>
                )}
              </div>
            </div>

            {/* Footer Divider */}
            <div className="mt-12 md:mt-20 pt-6 md:pt-8 border-t border-white/5 flex justify-between items-center">
              <span className="text-[6px] md:text-[8px] font-['Press_Start_2P'] text-gray-700 uppercase tracking-widest">
                System Time: {new Date().toLocaleTimeString()}
              </span>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-cyan-500 animate-pulse"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 animate-pulse delay-75"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 animate-pulse delay-150"></div>
              </div>
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="w-[90%] max-w-[1800px] px-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
             <h2 className="text-2xl md:text-4xl font-['Press_Start_2P'] text-cyan-400 mb-12 text-center drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              CORE TEAM
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full">
              {teamList.map((member) => (
                <div 
                  key={member.id} 
                  onClick={() => handleNavigate('team-detail', member)}
                  className="group flex flex-col items-center text-center w-full cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/4] mb-6 p-1 border-2 border-white/10 group-hover:border-cyan-500/80 transition-colors duration-300 rounded-sm bg-black/50 shadow-2xl shadow-black/50 overflow-hidden">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 group-hover:scale-105 duration-700" />
                    <div className="absolute bottom-3 right-3 text-[10px] md:text-xs font-['Press_Start_2P'] text-cyan-500/50">{member.id}</div>
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors duration-300"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors duration-300"></div>
                  </div>
                  <h3 className="font-['Press_Start_2P'] text-sm md:text-xl text-white mb-2 group-hover:text-cyan-300 transition-colors tracking-wide drop-shadow-md whitespace-nowrap">
                    {member.name}
                  </h3>
                  <p className="text-[10px] md:text-sm text-gray-400 font-bold tracking-[0.2em] uppercase">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'team-detail':
        if (!selectedMember) return null;
        return (
          <div className="w-full max-w-4xl px-4 sm:px-6 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Back Button */}
            <button 
              onClick={() => handleNavigate('team')}
              className="flex items-center gap-3 md:gap-4 text-cyan-500 font-['Press_Start_2P'] text-[8px] md:text-[10px] mb-8 md:mb-12 hover:text-cyan-400 transition-colors group"
            >
              <span className="group-hover:-translate-x-2 transition-transform">{"<"}</span> BACK TO TEAM
            </button>

            {/* Detail Header */}
            <div className="relative w-full aspect-[3/4] md:aspect-[21/9] mb-6 md:mb-10 border border-white/10 overflow-hidden shadow-2xl shadow-cyan-500/10">
              <img 
                src={selectedMember.img} 
                alt={selectedMember.name} 
                className="w-full h-full object-cover grayscale-[20%]" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            </div>

            {/* Detail Content */}
            <div className="space-y-6 md:space-y-8">
              <div className="flex flex-col gap-2">
                <h1 
                  className="text-2xl md:text-4xl text-white leading-tight drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                  style={{ fontFamily: 'SimSun, "宋体", serif' }}
                >
                  {selectedMember.name}
                </h1>
                <p 
                  className="text-cyan-500 tracking-widest uppercase text-[10px] md:text-xs"
                  style={{ fontFamily: 'SimSun, "宋体", serif' }}
                >
                  {selectedMember.role}
                </p>
              </div>
              
              <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>

              <div className="prose prose-invert max-w-none" style={{ fontFamily: 'SimSun, "宋体", serif' }}>
                {selectedMember.desc ? selectedMember.desc.split('\n').filter((p: string) => p.trim() !== '').map((paragraph: string, idx: number) => (
                  <p key={idx} className="text-gray-300 text-base md:text-xl leading-relaxed mt-4 md:mt-6" style={{ textIndent: '2em' }}>
                    {paragraph}
                  </p>
                )) : (
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed mt-4 md:mt-6" style={{ textIndent: '2em' }}>
                    暂无详细介绍。
                  </p>
                )}
              </div>
            </div>

            {/* Footer Divider */}
            <div className="mt-12 md:mt-20 pt-6 md:pt-8 border-t border-white/5 flex justify-between items-center">
              <span className="text-[6px] md:text-[8px] font-['Press_Start_2P'] text-gray-700 uppercase tracking-widest">
                ID: {selectedMember.id}
              </span>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-cyan-500 animate-pulse"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 animate-pulse delay-75"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 animate-pulse delay-150"></div>
              </div>
            </div>
          </div>
        );

      case 'careers':
        return (
          <div className="w-full max-w-4xl px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h2 className="text-2xl md:text-4xl font-['Press_Start_2P'] text-cyan-400 mb-12 text-center drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              JOIN THE GRID
            </h2>
            {jobsList.length > 0 ? (
            <div className="grid gap-4">
                {jobsList.map((job, i) => (
                  <div key={i} className="flex flex-col md:flex-row items-center justify-between p-4 md:p-6 border border-white/10 bg-white/5 hover:bg-cyan-900/10 transition-colors duration-300">
                  <div className="text-center md:text-left mb-4 md:mb-0">
                      <h3 className="font-['Press_Start_2P'] text-[10px] md:text-sm text-white mb-2">{job.title}</h3>
                      <div className="flex gap-4 justify-center md:justify-start text-[8px] md:text-[10px] text-cyan-500/80 font-bold tracking-wider">
                      <span>{job.loc}</span>
                      <span>/</span>
                      <span>{formatJobType(job.type)}</span>
                    </div>
                  </div>
                    <button  
                      onClick={() => handleNavigate('job-detail', job)}
                      className="w-full md:w-auto px-6 py-3 border border-cyan-500 text-cyan-500 font-['Press_Start_2P'] text-[10px] hover:bg-cyan-500 hover:text-black transition-all duration-200"
                    >
                    APPLY_
                  </button>
                </div>
              ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 border border-dashed border-white/10 bg-black/20">
                <p className="font-['Press_Start_2P'] text-sm text-gray-500 mb-4 animate-pulse">NO POSITIONS AVAILABLE</p>
                <p className="text-cyan-900 font-bold tracking-widest text-xs">暂无招聘岗位</p>
              </div>
            )}
          </div>
        );

      case 'job-detail':
        if (!selectedJob) return null;
        return (
          <div className="w-full max-w-4xl px-4 sm:px-6 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Back Button */}
            <button 
              onClick={() => handleNavigate('careers')}
              className="flex items-center gap-3 md:gap-4 text-cyan-500 font-['Press_Start_2P'] text-[8px] md:text-[10px] mb-8 md:mb-12 hover:text-cyan-400 transition-colors group"
            >
              <span className="group-hover:-translate-x-2 transition-transform">{"<"}</span> BACK TO CAREERS
            </button>

            {/* Detail Content (No Photo as requested) */}
            <div className="space-y-6 md:space-y-8">
              <div className="flex flex-col gap-2">
                <h1 
                  className="text-2xl md:text-4xl text-white leading-tight drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                  style={{ fontFamily: 'SimSun, "宋体", serif' }}
                >
                  {selectedJob.title}
                </h1>
                <div 
                  className="flex gap-4 text-cyan-500 text-[8px] md:text-[10px] tracking-widest uppercase"
                  style={{ fontFamily: 'SimSun, "宋体", serif' }}
                >
                  <span>{selectedJob.loc}</span>
                  <span>/</span>
                  <span>{formatJobType(selectedJob.type)}</span>
                </div>
              </div>
              
              <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>

              <div className="prose prose-invert max-w-none" style={{ fontFamily: 'SimSun, "宋体", serif' }}>
                <h2 className="text-white font-sans text-xl mb-4" style={{ textIndent: '0' }}>岗位详情</h2>
                <p className="text-gray-300 text-base md:text-xl leading-relaxed mt-4 md:mt-6" style={{ textIndent: '2em' }}>
                  {selectedJob.desc || "暂无详细岗位描述。"}
                </p>
                <h2 className="text-white font-sans text-xl mb-4 mt-10" style={{ textIndent: '0' }}>加入我们</h2>
                <p className="text-gray-400 text-sm md:text-lg leading-relaxed mt-4 md:mt-6" style={{ textIndent: '2em' }}>
                  我们正在寻找志同道合的伙伴加入 OceanChain。如果你对 Web3 充满激情，渴望在一个充满挑战和创新的环境中工作，请不要犹豫，立即申请。
                </p>
                <p className="text-cyan-400 text-base md:text-xl leading-relaxed mt-6" style={{ textIndent: '2em' }}>
                  {selectedJob.applyUrl 
                    ? `简历投递地址：${selectedJob.applyUrl.replace('mailto:', '').split('?')[0]}` 
                    : '暂无投递方式'}
                </p>
              </div>
            </div>

            {/* Footer Divider */}
            <div className="mt-12 md:mt-20 pt-6 md:pt-8 border-t border-white/5 flex justify-between items-center">
              <span className="text-[6px] md:text-[8px] font-['Press_Start_2P'] text-gray-700 uppercase tracking-widest">
                REFERENCE: OC-JOB-{selectedJob.id}
              </span>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-cyan-500 animate-pulse"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 animate-pulse delay-75"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 animate-pulse delay-150"></div>
              </div>
            </div>
          </div>
        );

      case 'intro':
      default:
        return (
          <div className="flex flex-col items-center justify-center text-center z-10 w-full max-w-7xl px-4 py-8 md:py-0">
            {/* Center Title with Holographic Split Interaction */}
            <div className="relative mb-6 animate-in fade-in zoom-in-95 duration-1000">
              <h1 
                className="text-[2.5rem] sm:text-[4rem] md:text-[6rem] lg:text-[7rem] font-['Press_Start_2P'] leading-tight sm:leading-none select-none transition-all duration-75 ease-out will-change-transform"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(0, 255, 242, 0.8)',
                  textShadow: `
                    0 0 20px rgba(0, 89, 255, 0.5),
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
                <h2 className="text-cyan-400 font-['Press_Start_2P'] text-[10px] sm:text-sm md:text-lg tracking-[0.15em] sm:tracking-[0.2em] uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.6)] px-2">
                  Web3’s Airdrop Engine
                </h2>
                 <p className="text-cyan-800 font-bold tracking-[0.3em] sm:tracking-[0.5em] text-[10px] md:text-sm">
                  洋链 —— Web3 空投先锋
                </p>
              </div>

              {/* Feature Block 1 - Stylized */}
              <div className="flex flex-col items-center gap-4 w-full mt-2">
                 {/* English Description - Multi-line on mobile */}
                 <p className="text-gray-100 font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-light tracking-wider leading-relaxed drop-shadow-md text-center px-4">
                  Real on-chain tasks. <br className="sm:hidden" /> Real interaction data. <br className="sm:hidden" /> Real early hype.
                 </p>
                 
                 {/* English Box Slogan */}
                 <div className="relative group transform transition-transform duration-500 hover:scale-105 w-[90%] sm:w-auto">
                   <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
                   <div className="relative flex items-center bg-black/80 border border-cyan-500/40 px-4 sm:px-6 py-3 sm:py-4 shadow-[0_0_25px_rgba(34,211,238,0.1)] backdrop-blur-md justify-center">
                     <div className="w-1 h-full absolute left-0 top-0 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse"></div>
                     <p className="font-['Press_Start_2P'] text-[0.65rem] sm:text-[1rem] md:text-[1.3rem] text-cyan-300 tracking-wider drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
                       Launch Projects to the Moon
                     </p>
                   </div>
                 </div>

                 {/* Chinese Description */}
                 <p className="text-gray-400 text-xs sm:text-sm md:text-lg font-bold tracking-[0.2em] sm:tracking-[0.25em] font-sans mt-1 text-center opacity-80 px-4">
                  真链上交互，真交互数据，真早期热度
                 </p>

                 {/* Chinese Box Slogan */}
                 <div className="relative group transform transition-transform duration-500 hover:scale-105 w-[75%] sm:w-auto">
                   <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
                   <div className="relative flex items-center bg-black/80 border border-cyan-500/40 px-6 py-2 sm:py-3 shadow-[0_0_25px_rgba(34,211,238,0.1)] backdrop-blur-md justify-center">
                     <div className="w-1 h-full absolute left-0 top-0 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse"></div>
                     <p className="text-sm sm:text-[1.1rem] md:text-[1.4rem] text-cyan-300 font-black tracking-[0.2em] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)] font-sans">
                       助力项目起飞
                     </p>
                   </div>
                 </div>
              </div>

              <div className="flex flex-col items-center w-full mt-2">
                {/* Feature Block 2 */}
                <div className="space-y-2 text-center mb-6 px-4">
                  <p className="text-gray-300 font-sans text-sm sm:text-lg md:text-xl tracking-wide leading-relaxed">
                    Most detailed airdrop guides. <br className="sm:hidden" /> Fiercest growth engine.
                  </p>
                  <p className="text-gray-600 text-[10px] sm:text-sm md:text-base font-bold tracking-[0.15em] sm:tracking-[0.2em]">
                    最详细的空投教程，最猛烈的增长引擎
                  </p>
                </div>
                {/* Coming Soon - Closer to above */}
                <div className="pt-4 border-t border-white/5 w-3/4 sm:w-1/2 text-center">
                   <p className="font-['Press_Start_2P'] text-[0.6rem] sm:text-[0.7rem] text-cyan-500/60 animate-pulse mb-1 tracking-widest">
                      News + Forum coming soon.
                   </p>
                   <p className="text-[10px] text-cyan-900 font-bold tracking-[0.2em]">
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
      <Header 
        activePage={
          activePage === 'news-detail' ? 'news' : 
          activePage === 'team-detail' ? 'team' : 
          activePage === 'job-detail' ? 'careers' :
          activePage
        } 
        onNavigate={handleNavigate} 
      />

      {/* Main Content Layer with Global Transition */}
      <div 
        className={`relative z-10 w-full h-full pt-28 pb-10 overflow-y-auto overflow-x-hidden flex flex-col items-center transition-all duration-500 ease-in-out ${
          isExiting ? 'opacity-0 blur-lg scale-95' : 'opacity-100 blur-0 scale-100'
        } ${activePage === 'intro' ? 'justify-center' : 'justify-start'}`}
      >
        {renderContent()}
      </div>
    </div>
  );
};

export default App;