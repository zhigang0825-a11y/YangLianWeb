import React, { useState } from 'react';

const navItems = [
  { en: 'INTRO', cn: '简介', id: 'intro' },
  { en: 'COMPANY NEWS', cn: '公司动态', id: 'news' },
  { en: 'TEAM', cn: '核心员工', id: 'team' },
  { en: 'CAREERS', cn: '加入我们', id: 'careers' },
];

export const Navigation: React.FC = () => {
  const [active, setActive] = useState('intro');

  return (
    <nav className="fixed top-0 right-0 z-30 p-8 pointer-events-auto hidden md:block">
      <ul className="flex flex-row items-center gap-10">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <li
              key={item.id}
              className="group cursor-pointer flex flex-col items-center gap-1.5 relative"
              onClick={() => setActive(item.id)}
            >
               {/* English Main Title - Pixel Font (Swapped to Top) */}
               <span
                className={`text-[0.7rem] md:text-[0.8rem] font-['Press_Start_2P'] uppercase tracking-tight transition-all duration-300 ${
                  isActive
                    ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'
                    : 'text-gray-400 group-hover:text-gray-200'
                }`}
              >
                {item.en}
              </span>

              {/* Chinese Subtitle (Swapped to Bottom) */}
              <span
                className={`text-[10px] md:text-xs font-bold tracking-widest transition-all duration-300 ${
                  isActive
                    ? 'text-cyan-700' // Subtler active color for aux text
                    : 'text-gray-700 group-hover:text-gray-500'
                }`}
                style={{ fontFamily: 'system-ui, sans-serif' }}
              >
                {item.cn}
              </span>

              {/* Glowing Underline */}
              <div
                className={`absolute -bottom-2 h-[2px] w-full rounded-full transition-all duration-300 ease-out transform ${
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
  );
};