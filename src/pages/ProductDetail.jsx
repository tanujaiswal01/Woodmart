import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  BadgeCheck,
  CheckCircle2,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Tag,
} from 'lucide-react';
import BackButton from '../components/BackButton';
import { useApp } from '../context/AppContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, wishlist, toggleWishlist } = useApp();

  const product =
    products.find((p) => String(p.id) === String(id)) || products[0];
  const isSaved = wishlist.includes(product.id);

  const [quoteModal, setQuoteModal] = useState(false);
  const [quoteQty, setQuoteQty] = useState('50');
  const [quoteSent, setQuoteSent] = useState(false);
  const [actionToast, setActionToast] = useState('');

  const showToast = (msg) => {
    setActionToast(msg);
    setTimeout(() => setActionToast(''), 2400);
  };

  return (
    <div className="min-h-screen bg-white pb-28">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EFE7D8] px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <BackButton />
          <h1 className="text-[16px] font-bold text-[#1F1A17] truncate">
            {product.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? 'Remove from saved' : 'Save product'}
          className="w-9 h-9 rounded-full bg-[#FAF6EE] border border-[#EADBC0]/70 flex items-center justify-center shrink-0"
        >
          <Heart
            size={17}
            className={
              isSaved ? 'fill-[#800020] text-[#800020]' : 'text-[#1F1A17]'
            }
          />
        </button>
      </header>

      {/* Product Photo */}
      <div className="h-64 bg-[#F7E6C4]/30">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Details */}
      <div className="px-4 pt-4 space-y-5">
        <div>
          <span className="inline-block bg-[#F7E6C4] text-[#800020] text-[11px] font-bold px-2.5 py-1 rounded-full">
            {product.categoryLabel}
          </span>
          <h2 className="text-[22px] font-extrabold text-[#1F1A17] mt-2 leading-tight">
            {product.name}
          </h2>
          <p className="text-[22px] font-extrabold text-[#800020] mt-1">
            {product.price}
          </p>
        </div>

        {/* Seller Card */}
        <div className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[14px] font-bold text-[#1F1A17] flex items-center gap-1.5">
              {product.seller}
              <BadgeCheck size={16} className="text-[#1E7B3A]" />
            </p>
            <p className="text-[12px] text-[#6B625B] flex items-center gap-1 mt-0.5">
              <MapPin size={12} className="text-[#C69560]" />
              {product.city} • {product.phone}
            </p>
          </div>
          <div className="bg-white border border-[#EADBC0] rounded-xl px-2.5 py-1.5 text-center">
            <p className="text-[13px] font-bold text-[#1F1A17] flex items-center gap-1">
              <Star size={12} className="fill-[#C69560] text-[#C69560]" />
              {product.rating}
            </p>
            <p className="text-[10px] text-[#6B625B]">
              {product.reviews} reviews
            </p>
          </div>
        </div>

        {/* Specifications */}
        <div>
          <h3 className="text-[15px] font-bold text-[#1F1A17] mb-2.5">
            Specifications
          </h3>
          <div className="border border-[#E8DFD1] rounded-2xl divide-y divide-[#E8DFD1] overflow-hidden">
            {product.specs.map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between px-4 py-2.5 text-[13.5px]"
              >
                <span className="text-[#6B625B]">{s.label}</span>
                <span className="font-semibold text-[#1F1A17]">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <h3 className="text-[15px] font-bold text-[#1F1A17] mb-1">
            Product Details
          </h3>
          <p className="text-[13.5px] text-[#5B534C] leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* Toast Feedback */}
      {actionToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#1F1A17] text-white text-[12.5px] font-semibold px-4 py-2.5 rounded-full shadow-lg z-50 whitespace-nowrap">
          {actionToast}
        </div>
      )}

      {/* Bottom Action Bar: Get Best Price, WhatsApp, Call Now */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full sm:max-w-[390px] bg-white border-t border-[#E8DFD1] px-3 py-3 grid grid-cols-3 gap-2 z-40">
        <button
          type="button"
          onClick={() => {
            setQuoteSent(false);
            setQuoteModal(true);
          }}
          className="h-12 rounded-xl bg-[#800020] text-white text-[12px] font-bold flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-transform"
        >
          <Tag size={16} />
          <span>Get Best Price</span>
        </button>

        <a
          href={`https://wa.me/${product.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
            `Hi ${product.seller}, I am interested in "${product.name}" (${product.price}) on Wood Mart.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            showToast(`Opening WhatsApp chat with ${product.seller}`)
          }
          className="h-12 rounded-xl bg-[#1E7B3A] text-white text-[12px] font-bold flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-transform"
        >
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${product.phone.replace(/\s+/g, '')}`}
          onClick={() => showToast(`Calling ${product.phone}`)}
          className="h-12 rounded-xl bg-[#C69560] text-white text-[12px] font-bold flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-transform"
        >
          <Phone size={16} />
          <span>Call Now</span>
        </a>
      </div>

      {/* Get Best Price Modal */}
      {quoteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-[360px] bg-white rounded-3xl p-5 space-y-4">
            {quoteSent ? (
              <div className="text-center py-4 space-y-3">
                <CheckCircle2
                  size={40}
                  className="text-[#1E7B3A] mx-auto"
                />
                <h3 className="text-[18px] font-bold text-[#1F1A17]">
                  Price Request Sent!
                </h3>
                <p className="text-[13px] text-[#6B625B]">
                  {product.seller} will send you their best quote for {quoteQty}{' '}
                  units shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setQuoteModal(false)}
                  className="w-full h-11 rounded-xl bg-[#800020] text-white font-bold text-[14px]"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-[18px] font-bold text-[#1F1A17]">
                  Get Best Price
                </h3>
                <p className="text-[13px] text-[#6B625B]">
                  Request bulk or custom pricing from{' '}
                  <span className="font-semibold text-[#1F1A17]">
                    {product.seller}
                  </span>
                  .
                </p>
                <div>
                  <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                    Estimated Quantity
                  </label>
                  <input
                    type="number"
                    value={quoteQty}
                    onChange={(e) => setQuoteQty(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E6D7BA] bg-[#FAF6EE] text-[15px] font-bold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setQuoteModal(false)}
                    className="h-11 rounded-xl border border-[#E8DFD1] text-[#1F1A17] font-semibold text-[14px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuoteSent(true)}
                    className="h-11 rounded-xl bg-[#800020] text-white font-bold text-[14px]"
                  >
                    Send Request
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
