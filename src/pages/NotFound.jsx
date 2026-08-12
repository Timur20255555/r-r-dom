import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [countdown, setCountdown] = useState(15);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Логика таймера
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Редирект когда таймер равен 0
  useEffect(() => {
    if (countdown <= 0) {
      navigate("/");
    }
  }, [countdown, navigate]);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const progressPercent = (countdown / 15) * 100;

  return (
    /* ВОТ ЭТОТ DIV БЫЛ ИЗМЕНЕН (min-h-screen вместо min-h-[70vh]) */
    <div 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#07080e] text-white flex flex-col items-center justify-center text-center px-4 overflow-hidden select-none py-12"
    >
      {/* Сетка на фоне */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#2d2d42 1px, transparent 1px), linear-gradient(90deg, #2d2d42 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Эффект свечения */}
      <div 
        className="absolute w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none transition-all duration-300 ease-out"
        style={{
          left: `${mousePos.x - 192}px`,
          top: `${mousePos.y - 192}px`,
        }}
      />

      {/* Контент */}
      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        <h1 className="text-8xl md:text-[160px] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 leading-none drop-shadow-[0_10px_35px_rgba(99,102,241,0.25)]">
          404
        </h1>

        <div className="flex items-center gap-4 my-6 w-full max-w-xs">
          <div className="h-[1px] bg-gradient-to-r from-transparent to-indigo-500/50 flex-1" />
          <span className="text-[11px] font-semibold tracking-[0.3em] text-indigo-400 uppercase">
            PAGE NOT FOUND
          </span>
          <div className="h-[1px] bg-gradient-to-l from-transparent to-indigo-500/50 flex-1" />
        </div>

        <p className="text-gray-300 text-lg font-medium mb-1">
          Siz qidirgan sahifa mavjud emas yoki o'chirilgan.
        </p>
        <p className="text-gray-500 text-sm mb-8 font-mono">
          The requested URL was not found on this server.
        </p>

        {/* Прогресс бар */}
        <div className="w-full max-w-md mb-8">
          <div className="flex justify-between items-center text-xs text-gray-400 mb-2">
            <span>Avtomtik yo'naltirish</span>
            <span className="font-mono text-indigo-400 font-bold">{Math.max(0, countdown)}s</span>
          </div>
          <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000 ease-linear"
              style={{ width: `${Math.max(0, progressPercent)}%` }}
            />
          </div>
        </div>

        {/* Кнопки */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-10">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-xl transition-all shadow-lg shadow-indigo-600/30 active:scale-95"
          >
            <span>🏠</span> Bosh sahifaga
          </button>
          
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 bg-[#12131e] hover:bg-gray-800 border border-gray-800 text-gray-300 font-medium py-3 px-6 rounded-xl transition-all active:scale-95"
          >
            ← Orqaga qaytish
          </button>
        </div>

        {/* Плашка URL */}
        <div className="inline-flex items-center gap-2 bg-[#12131e]/80 border border-gray-800/80 px-4 py-1.5 rounded-full text-xs text-gray-400 font-mono">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span>HTTP 404</span>
          <span className="text-gray-600">•</span>
          <span className="text-gray-300">{location.pathname}</span>
        </div>
      </div>
    </div>
  );
}

export default NotFound;