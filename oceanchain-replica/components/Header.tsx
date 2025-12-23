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
                
                {/* Inner Geometric Shape - Refined based on original "Mountain/A" concept */}
                
                {/* Left Trapezoid (The main body of the "A") */}
                {/* Top point: (50, 25) - The peak */}
                {/* Bottom Left: (25, 75) */}
                {/* Bottom Right (inner): (45, 75) - Not full width, leaving space for right triangle */}
                {/* Inner Top: (55, 45) ? No, it's a trapezoid shape forming the left leg and top. */}
                {/* Let's trace the "Left Part" of a split "A": */}
                {/* It goes from bottom-left, up to peak, down a bit on the right side, then cuts back left? No. */}
                {/* It is a simple trapezoid: /_| shape but slanted. */}
                {/* Let's try coordinates for a standard "Left Half of A" */}
                <path
                  d="M48 25 L28 75 L48 75 L58 50 Z"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Right Triangle (The small foot on the right) */}
                {/* Fits under the "overhang" of the left part, but separated by a gap. */}
                {/* Shape: A small triangle in the bottom-right corner. */}
                {/* Top of this triangle: (62, 50) - Aligned with the cut of the trapezoid */}
                {/* Bottom Right: (72, 75) */}
                {/* Bottom Left: (52, 75) */}
                {/* But right slant is open (2/3 length) */}
                
                {/* Base + Left Side */}
                <path
                  d="M55 75 L75 75 M55 75 L65 50"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Right Slant (Partial) */}
                <path
                  d="M65 50 L72 68"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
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
