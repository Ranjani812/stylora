import React from 'react';
import { Plus, Check } from 'lucide-react';
import { Garment } from '../types';

interface ProductCardProps {
  garment: Garment;
  isAdded: boolean;
  onToggleBag: (garment: Garment) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ garment, isAdded, onToggleBag }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6 bg-gray-50">
        <img
          src={garment.imageUrl}
          alt={garment.name}
          className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <button
          onClick={() => onToggleBag(garment)}
          className={`absolute bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl border-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 active:scale-90 ${
            isAdded
              ? 'bg-black border-black text-white'
              : 'bg-white border-white text-black hover:bg-black hover:text-white hover:border-black'
          }`}
        >
          {isAdded ? (
            <Check className="w-5 h-5" strokeWidth={2.5} />
          ) : (
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          )}
        </button>
        {isAdded && (
          <div className="absolute top-5 left-5 bg-black text-white text-[8px] font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full animate-in zoom-in duration-300">
            In Bag
          </div>
        )}
      </div>

      <div className="space-y-2 px-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.4em] mb-1.5">{garment.category}</p>
            <h3 className="serif text-xl leading-tight tracking-tight text-black">{garment.name}</h3>
          </div>
          <p className="text-sm font-light text-gray-500 whitespace-nowrap mt-1">
            ${garment.price.toLocaleString()}
          </p>
        </div>
        <p className="text-[11px] text-gray-400 leading-relaxed font-light line-clamp-2">{garment.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
