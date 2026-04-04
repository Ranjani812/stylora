import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onNavigate: (view: 'HOME' | 'COLLECTION' | 'UPLOAD' | 'FITTING') => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onNavigate, onLogout }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/60 backdrop-blur-xl z-50 border-b border-gray-100/50 transition-all duration-500">
      <div className="max-w-[1440px] mx-auto px-10 h-24 flex items-center justify-between">
        <div className="flex-1">
          <button
            onClick={() => onNavigate('HOME')}
            className="text-2xl font-bold tracking-tighter serif flex items-center gap-1 group"
          >
            VOGUE<span className="text-gray-300 font-light italic text-sm group-hover:text-black transition-colors">AI</span>
          </button>
        </div>

        <div className="flex-[2] hidden lg:flex items-center justify-center gap-12 text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400">
          <button onClick={() => onNavigate('HOME')} className="hover:text-black transition-all hover:tracking-[0.4em]">Maison</button>
          <button onClick={() => onNavigate('COLLECTION')} className="hover:text-black transition-all hover:tracking-[0.4em]">Archives</button>
          <button onClick={() => onNavigate('UPLOAD')} className="hover:text-black transition-all hover:tracking-[0.4em]">Atelier</button>
        </div>

        <div className="flex-1 flex items-center justify-end gap-8">
          <button
            onClick={() => onNavigate('UPLOAD')}
            className="relative p-2.5 hover:bg-gray-50 rounded-full transition-all group"
          >
            <ShoppingBag className="w-5 h-5 text-gray-700 group-hover:text-black" strokeWidth={1.2} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-black text-white text-[7px] w-4 h-4 flex items-center justify-center rounded-full font-bold animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onLogout}
            className="flex items-center gap-3 border border-gray-100/80 rounded-full pl-2 pr-5 py-2 hover:border-black hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all group"
          >
            <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center text-white text-[10px] font-bold">V</div>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500 group-hover:text-black">Profile</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
