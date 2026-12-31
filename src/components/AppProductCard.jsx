import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { formatPrice, useApp } from '../context/AppContext';

export default function AppProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const [justAdded, setJustAdded] = useState(false);
  const isSaved = wishlist.includes(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    addToCart(product, product.finishes?.[0]?.name, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div className="group bg-white rounded-[22px] border border-[#ECE6DD] overflow-hidden shadow-[0_6px_20px_rgba(28,25,23,0.04)] transition-all duration-200 hover:shadow-[0_10px_28px_rgba(28,25,23,0.08)]">
      <div className="relative aspect-[4/4.2] bg-[#F3EFEA] overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {product.isNew && (
          <span className="absolute top-2.5 left-2.5 bg-[#1C1917]/85 backdrop-blur-md text-white text-[9px] font-bold tracking-[0.12em] px-2.5 py-1 rounded-full">
            NEW
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center shadow-sm active:scale-90 transition-transform"
        >
          <Heart
            size={14}
            className={
              isSaved ? 'fill-[#800020] text-[#800020]' : 'text-[#1C1917]'
            }
          />
        </button>

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Quick add ${product.name}`}
          className={`absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-md active:scale-90 transition-all ${
            justAdded
              ? 'bg-[#1E7B3A] text-white'
              : 'bg-white/95 backdrop-blur-md text-[#1C1917] hover:bg-[#1C1917] hover:text-white'
          }`}
        >
          {justAdded ? <Check size={14} /> : <Plus size={15} />}
        </button>
      </div>

      <Link to={`/product/${product.id}`} className="block p-3.5">
        <div className="flex items-center justify-between text-[11px] text-[#78716C] mb-1">
          <span className="truncate font-medium">{product.room}</span>
          <span className="flex items-center gap-0.5 font-semibold text-[#1C1917] shrink-0">
            <Star size={10} className="fill-[#D99B26] text-[#D99B26]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="text-[14px] font-semibold text-[#1C1917] truncate tracking-tight">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-[14px] font-bold text-[#1C1917]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[11px] text-[#A8A29E] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
