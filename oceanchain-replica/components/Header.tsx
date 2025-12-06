import React, { useState } from 'react';

const navItems = [
  { en: 'ABOUT US', cn: '关于我们', id: 'intro' },
  { en: 'COMPANY NEWS', cn: '公司动态', id: 'news' },
  { en: 'OUR TEAM', cn: '团队成员', id: 'team' },
  { en: 'CAREERS', cn: '加入我们', id: 'careers' },
];

interface HeaderProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleMobileNavigate = (id: string) => {
    onNavigate(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className="absolute top-0 left-0 w-full flex items-center justify-between z-50 pointer-events-auto p-4 md:p-8">
        {/* Brand Section: Logo + Text (Left Side) */}
        <div 
          className="flex items-center gap-3 md:gap-4 cursor-pointer group relative z-50"
          onClick={() => handleMobileNavigate('intro')}
        >
          {/* Custom SVG Logo - Refined Geometric Mountain/A Shape */}
          <div className="relative w-10 h-10 md:w-12 md:h-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
             <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
                {/* Outer Ring */}
                <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="4" className="opacity-100" />
                
                {/* Inner Geometric Shape */}
                {/* Left Trapezoid - Moved slightly UP */}
                {/* Old: M42 25 L22 75 L42 75 L52 50 Z */}
                {/* Moving up by reducing Y values slightly (e.g. -5) */}
                <path d="M42 20 L22 70 L42 70 L52 45 Z" fill="none" stroke="white" strokeWidth="4" strokeLinejoin="round" />

                {/* Right Triangle - Corrected Right Slant Gap */}
                {/* The user says: "Right slant has line, but only 2/3 length" */}
                {/* "Not left slant" -> The left side of this triangle (internal side) is solid. */}
                {/* Shape: Top(58, 35) -> Bottom Right(78, 75) -> Bottom Left(53, 75) -> Back to Top */}
                {/* Right Slant: From Top(58,35) to Bottom Right(78,75). This line should have a gap at the bottom? Or top? */}
                {/* "Right slant not fully connected to bottom right line... 1/3 empty" usually means the line stops before hitting bottom corner. */}
                
                {/* Let's draw: */}
                {/* 1. Base + Left side (Solid) */}
                <path d="M53 75 L78 75 M53 75 L58 35" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                
                {/* 2. Right Slant (Partial) - From Top down to 2/3 */}
                <path d="M58 35 L71.3 61.6" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
             </svg>
             
             {/* Ambient Glow */}
             <div className="absolute inset-0 bg-white/10 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          {/* Company Name Text */}
          <div className="flex flex-col justify-center">
              <h2 className="text-[0.9rem] md:text-[1.3rem] font-['Press_Start_2P'] text-cyan-50 leading-tight mb-1 md:mb-1.5 group-hover:text-cyan-400 transition-colors duration-300 drop-shadow-sm">
                  OceanChain <span className="hidden sm:inline">WEB3 company</span>
              </h2>
              <span className="text-[10px] md:text-sm text-gray-400 font-bold tracking-widest leading-none group-hover:text-gray-300 transition-colors duration-300">
                  洋链数据服务有限公司
              </span>
          </div>
        </div>

        {/* Desktop Navigation Items (Right Side) */}
        <nav className="hidden md:block">
          <ul className="flex flex-row items-center gap-10">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li
                  key={item.id}
                  className="group/nav cursor-pointer flex flex-col items-center gap-1.5 relative"
                  onClick={() => onNavigate(item.id)}
                >
                  {/* English Main Title */}
                  <span
                    className={`text-[0.8rem] font-['Press_Start_2P'] uppercase tracking-tight transition-all duration-300 ${
                      isActive
                        ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'
                        : 'text-gray-400 group-hover/nav:text-gray-200'
                    }`}
                  >
                    {item.en}
                  </span>

                  {/* Chinese Subtitle */}
                  <span
                    className={`text-[10px] font-bold tracking-widest transition-all duration-300 ${
                      isActive
                        ? 'text-cyan-700'
                        : 'text-gray-700 group-hover/nav:text-gray-500'
                    }`}
                    style={{ fontFamily: 'system-ui, sans-serif' }}
                  >
                    {item.cn}
                  </span>

                  {/* Glowing Underline */}
                  <div
                    className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full transition-all duration-300 ease-out transform origin-center ${
                      isActive
                        ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] opacity-100 scale-x-100'
                        : 'bg-transparent opacity-0 scale-x-0'
                    }`}
                  />
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden z-50 relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          <span className={`block w-6 h-0.5 bg-cyan-400 transition-all duration-300 ${isMobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-cyan-400 transition-all duration-300 ${isMobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-cyan-400 transition-all duration-300 ${isMobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </header>

      {/* Mobile Overlay Menu */}
      <div 
        className={`fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          isMobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <ul className="flex flex-col gap-8 text-center w-full px-8">
          {navItems.map((item, idx) => {
             const isActive = activePage === item.id;
             return (
                <li
                  key={item.id}
                  className={`cursor-pointer flex flex-col items-center gap-2 transition-all duration-500 transform ${
                    isMobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  onClick={() => handleMobileNavigate(item.id)}
                >
                  <span
                    className={`text-lg font-['Press_Start_2P'] uppercase tracking-wide ${
                      isActive
                        ? 'text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {item.en}
                  </span>
                  <span className="text-xs text-cyan-800 font-bold tracking-[0.2em]">
                    {item.cn}
                  </span>
                </li>
             );
          })}
        </ul>
        
        {/* Decorative Background Element */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-900 to-transparent opacity-50"></div>
      </div>
    </>
  );
};
