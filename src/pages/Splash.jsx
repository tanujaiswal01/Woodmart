import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import WoodMartEmblem from '../components/WoodMartEmblem';

export default function Splash() {
  const navigate = useNavigate();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setExiting(true), 1900);
    const navTimer = setTimeout(() => {
      navigate('/home', { replace: true });
    }, 2300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div
      onClick={() => navigate('/home', { replace: true })}
      className={`min-h-full bg-white flex flex-col items-center justify-center px-8 py-16 cursor-pointer select-none transition-opacity duration-400 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        {/* Animated Emblem */}
        <div className="relative animate-logo-pop">
          <div className="absolute -inset-3 rounded-full bg-[#F7E6C4]/70 animate-ping-slow" />
          <div className="relative rounded-full shadow-[0_12px_32px_rgba(128,0,32,0.18)]">
            <WoodMartEmblem size={108} />
          </div>
        </div>

        {/* Brand Wordmark */}
        <div className="mt-6 animate-slide-up-soft">
          <div className="flex items-center justify-center gap-1.5 leading-none">
            <span className="text-[30px] font-extrabold text-[#1E7B3A] tracking-tight">
              WOOD
            </span>
            <span className="text-[30px] font-extrabold text-[#800020] tracking-tight">
              MART
            </span>
          </div>

          <div className="flex items-center justify-center gap-2.5 mt-2">
            <span className="h-[2px] w-7 bg-[#800020] rounded-full" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#6B625B] uppercase">
              Timber Marketplace
            </span>
            <span className="h-[2px] w-7 bg-[#800020] rounded-full" />
          </div>
        </div>

        <p className="mt-5 text-[13px] font-medium text-[#6B625B] animate-slide-up-delayed">
          Connecting the Entire Wood Industry in One Place
        </p>

        {/* Smooth Progress Bar */}
        <div className="mt-8 w-36 h-1.5 bg-[#F7E6C4] rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#1E7B3A] to-[#800020] rounded-full animate-progress-fill" />
        </div>
      </div>
    </div>
  );
}
