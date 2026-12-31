import { Link } from 'react-router-dom';
import { ChevronRight, Heart, MapPin, Package, ShieldCheck } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { products } from '../data/products';
import { formatPrice, useApp } from '../context/AppContext';

export default function Profile() {
  const { wishlist } = useApp();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <AppLayout>
      <header className="px-5 pt-6 pb-4">
        <h1 className="font-serif text-[30px] font-semibold text-[#1C1917] tracking-tight">
          Profile
        </h1>
      </header>

      <div className="px-5 space-y-5">
        {/* Account Card */}
        <div className="bg-white rounded-2xl border border-[#EAE4DC] p-4 flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-full bg-[#F7EFE4] text-[#1A1A1A] font-bold text-[18px] flex items-center justify-center">
            WM
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[16px] font-bold text-[#1A1A1A]">
              Woodmart Member
            </h2>
            <p className="text-[13px] text-[#6E6A64] flex items-center gap-1 mt-0.5">
              <MapPin size={13} />
              Mumbai, India
            </p>
          </div>
        </div>

        {/* Saved Items */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-[16px] font-bold text-[#1A1A1A]">
              Saved Pieces ({savedProducts.length})
            </h3>
            <Link
              to="/products"
              className="text-[13px] font-semibold text-[#800020]"
            >
              Explore
            </Link>
          </div>

          {savedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EAE4DC] p-5 text-center text-[13px] text-[#6E6A64]">
              Tap the heart icon on any piece to save it here.
            </div>
          ) : (
            <div className="space-y-2.5">
              {savedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="bg-white rounded-2xl border border-[#EAE4DC] p-3 flex items-center gap-3 active:scale-[0.99] transition-transform"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover bg-[#F3EFEA]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-[#1A1A1A] truncate">
                      {item.name}
                    </p>
                    <p className="text-[13px] font-bold text-[#6E6A64] mt-0.5">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <ChevronRight size={18} className="text-[#9E9890]" />
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Quick App Menu */}
        <section className="bg-white rounded-2xl border border-[#EAE4DC] divide-y divide-[#EAE4DC]">
          <Link
            to="/cart"
            className="flex items-center justify-between px-4 py-3.5 text-[14px] font-medium text-[#1A1A1A]"
          >
            <span className="flex items-center gap-3">
              <Package size={18} className="text-[#6E6A64]" />
              Current Bag & Delivery
            </span>
            <ChevronRight size={17} className="text-[#9E9890]" />
          </Link>
          <div className="flex items-center justify-between px-4 py-3.5 text-[14px] font-medium text-[#1A1A1A]">
            <span className="flex items-center gap-3">
              <Heart size={18} className="text-[#6E6A64]" />
              Wishlist ({savedProducts.length})
            </span>
            <span className="text-[12px] text-[#6E6A64]">Synced</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3.5 text-[14px] font-medium text-[#1A1A1A]">
            <span className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-[#6E6A64]" />
              5-Year Timber Warranty
            </span>
            <span className="text-[12px] text-[#1E7B3A] font-semibold">
              Active
            </span>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
