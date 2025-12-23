import React, { useState } from 'react';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-[90%] max-w-lg pointer-events-auto z-50">
      <div className="bg-neutral-900/80 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col gap-4 text-center md:text-left animate-in slide-in-from-bottom-10 fade-in duration-500">
        <div>
          <h3 className="text-white font-bold text-lg mb-1">Cookies & Privacidad</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Utilizamos cookies propias para asegurar el correcto funcionamiento de la experiencia visual. 
            Para saber más, visita nuestra <a href="#" className="text-blue-500 hover:text-blue-400 underline decoration-blue-500/30 underline-offset-4 transition-colors">política de cookies</a>.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-3 pt-2 justify-center md:justify-end">
           <button 
            onClick={() => setIsVisible(false)}
            className="px-6 py-2.5 bg-transparent border border-white/20 hover:bg-white/5 text-gray-300 rounded-full text-xs font-medium tracking-wide transition-all uppercase"
          >
            Me da igual
          </button>
          <button 
            onClick={() => setIsVisible(false)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20 rounded-full text-xs font-bold tracking-wide transition-all uppercase"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};