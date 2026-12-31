import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Armchair,
  Axe,
  Calculator as CalcIcon,
  ChevronRight,
  Hammer,
  Home as HomeIcon,
  Layers,
  MapPin,
  Menu,
  Mic,
  Package,
  Recycle,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Thermometer,
  Trees,
  Truck,
  User,
  Wrench,
  X,
} from 'lucide-react';
import BottomNav from '../components/BottomNav';
import WoodMartEmblem from '../components/WoodMartEmblem';

const MAIN_ACTIONS = [
  {
    title: 'Services',
    subtitle: 'Cutting, Interior, Transport',
    to: '/services',
    icon: Wrench,
    bg: 'bg-[#1E7B3A]',
    text: 'text-white',
    subtext: 'text-white/85',
    iconBg: 'bg-white/20',
  },
  {
    title: 'Products',
    subtitle: 'Timber, Plywood, Furniture',
    to: '/products',
    icon: Package,
    bg: 'bg-[#800020]',
    text: 'text-white',
    subtext: 'text-white/85',
    iconBg: 'bg-white/20',
  },
  {
    title: 'Buyer',
    subtitle: 'Quotes & Requirements',
    to: '/buyer',
    icon: ShoppingBag,
    bg: 'bg-[#C69560]',
    text: 'text-white',
    subtext: 'text-white/90',
    iconBg: 'bg-white/20',
  },
  {
    title: 'Seller',
    subtitle: 'Add Items & View Leads',
    to: '/seller',
    icon: Store,
    bg: 'bg-[#F7E6C4]',
    text: 'text-[#800020]',
    subtext: 'text-[#6E4E37]',
    iconBg: 'bg-[#800020]/10',
  },
];

const PRODUCT_CATEGORIES = [
  { name: 'Sawn Wood & Timber', slug: 'sawn-wood', icon: Trees },
  { name: 'Plywood, Boards & Panels', slug: 'plywood', icon: Layers },
  { name: 'Furniture', slug: 'furniture', icon: Armchair },
  { name: 'Veneers & Laminates', slug: 'veneers', icon: Sparkles },
  { name: 'Wood Waste & Recycling', slug: 'wood-waste', icon: Recycle },
];

const SERVICE_CATEGORIES = [
  { name: 'Logging & Cutting', slug: 'logging', icon: Axe },
  { name: 'Interior & Woodwork', slug: 'interior', icon: Hammer },
  { name: 'Transport & Logistics', slug: 'transport', icon: Truck },
  { name: 'Builders & Projects', slug: 'builders', icon: HomeIcon },
  { name: 'Kiln Seasoning', slug: 'seasoning', icon: Thermometer },
];

const TRENDING_PRODUCTS = [
  {
    id: 1,
    name: 'Burma Teak Sawn Timber',
    price: '₹2,650 / cft',
    city: 'Mumbai',
    rating: 4.8,
    seller: 'Mahalaxmi Timber Mart',
    image:
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500',
  },
  {
    id: 2,
    name: 'Marine BWP Plywood 18mm',
    price: '₹1,850 / sheet',
    city: 'Delhi',
    rating: 4.7,
    seller: 'GreenPly Depot',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500',
  },
  {
    id: 3,
    name: 'Solid Oak Dining Table',
    price: '₹35,000 / unit',
    city: 'Bangalore',
    rating: 4.9,
    seller: 'Artisan Woodworks',
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500',
  },
  {
    id: 4,
    name: 'Seasoned Sal Wood Logs',
    price: '₹3,100 / cft',
    city: 'Nagpur',
    rating: 4.6,
    seller: 'Central India Timber',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EFE7D8] px-4 py-3 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-2.5">
          <WoodMartEmblem size={40} />
          <div>
            <div className="flex items-center gap-1 leading-none">
              <span className="text-[18px] font-extrabold text-[#1E7B3A] tracking-tight">
                WOOD
              </span>
              <span className="text-[18px] font-extrabold text-[#800020] tracking-tight">
                MART
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#6B625B] mt-0.5">
              Timber Marketplace
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/buyer"
            aria-label="Account"
            className="w-10 h-10 rounded-full bg-[#F7E6C4]/60 text-[#800020] flex items-center justify-center active:scale-95 transition-transform"
          >
            <User size={20} />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="w-10 h-10 rounded-full bg-[#FAF6EE] border border-[#EADBC0] text-[#1F1A17] flex items-center justify-center active:scale-95 transition-transform"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Hamburger Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="w-72 max-w-[82%] h-full bg-white shadow-2xl flex flex-col p-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#EFE7D8]">
              <div className="flex items-center gap-2">
                <WoodMartEmblem size={32} />
                <span className="text-[16px] font-extrabold text-[#1F1A17]">
                  Menu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full bg-[#FAF6EE] flex items-center justify-center text-[#1F1A17]"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mt-4 space-y-2.5 flex-1">
              {MAIN_ACTIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF6EE] border border-[#EADBC0] active:scale-[0.98] transition-transform"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}
                      >
                        <Icon size={19} className={item.text} />
                      </div>
                      <div>
                        <p className="text-[15px] font-bold text-[#1F1A17]">
                          {item.title}
                        </p>
                        <p className="text-[11.5px] text-[#6B625B]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={17} className="text-[#800020]" />
                  </Link>
                );
              })}

              <Link
                to="/calculator"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#E8DFD1] active:scale-[0.98] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1E7B3A]/10 text-[#1E7B3A] flex items-center justify-center">
                    <CalcIcon size={19} />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#1F1A17]">
                      CFT Calculator
                    </p>
                    <p className="text-[11px] text-[#6B625B]">
                      Timber volume &amp; cost
                    </p>
                  </div>
                </div>
                <ChevronRight size={17} className="text-[#6B625B]" />
              </Link>
            </nav>

            <p className="text-[11px] text-center text-[#8C857D] pt-3 border-t border-[#EFE7D8]">
              Wood Mart – Timber Marketplace
            </p>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="px-4 pt-4 pb-3">
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="w-full h-12 px-4 rounded-2xl bg-[#FAF6EE] border border-[#E6D7BA] flex items-center justify-between text-left active:scale-[0.99] transition-transform"
        >
          <span className="flex items-center gap-2.5 text-[14px] text-[#6B625B]">
            <Search size={18} className="text-[#800020] shrink-0" />
            <span>Search timber, plywood, services...</span>
          </span>
          <span className="w-8 h-8 rounded-full bg-white border border-[#E6D7BA] flex items-center justify-center text-[#1E7B3A]">
            <Mic size={16} />
          </span>
        </button>
      </div>

      {/* Four Large Action Buttons */}
      <section className="px-4 py-2">
        <div className="grid grid-cols-2 gap-3">
          {MAIN_ACTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className={`${item.bg} rounded-2xl p-4 shadow-sm active:scale-[0.97] transition-transform flex flex-col justify-between min-h-[112px]`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center`}
                >
                  <Icon size={22} className={item.text} />
                </div>
                <div className="mt-3">
                  <h2 className={`text-[17px] font-bold leading-tight ${item.text}`}>
                    {item.title}
                  </h2>
                  <p className={`text-[11.5px] mt-0.5 leading-snug ${item.subtext}`}>
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Timber CFT Calculator & Today's Rates Banner */}
        <Link
          to="/calculator"
          className="mt-3 bg-[#FAF6EE] border border-[#E6D7BA] rounded-2xl p-3.5 flex items-center justify-between active:scale-[0.99] transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1E7B3A] text-white flex items-center justify-center shrink-0">
              <CalcIcon size={20} />
            </div>
            <div>
              <p className="text-[14px] font-bold text-[#1F1A17]">
                Timber CFT &amp; Cost Calculator
              </p>
              <p className="text-[11.5px] text-[#6B625B]">
                Calculate cubic feet &amp; estimate order cost
              </p>
            </div>
          </div>
          <ChevronRight size={18} className="text-[#800020] shrink-0" />
        </Link>
      </section>

      {/* Today's Timber Market Rates */}
      <section className="pt-4">
        <div className="px-4 mb-2 flex items-center justify-between">
          <h2 className="text-[14px] font-bold text-[#1F1A17]">
            Today&apos;s Timber Rates
          </h2>
          <span className="text-[11px] font-semibold text-[#1E7B3A]">
            Live Mandi Avg.
          </span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-4">
          {[
            { name: 'Burma Teak', rate: '₹2,650 / cft', city: 'Mumbai' },
            { name: 'Sal Wood', rate: '₹3,100 / cft', city: 'Nagpur' },
            { name: '18mm Marine Ply', rate: '₹1,850 / sheet', city: 'Delhi' },
          ].map((r) => (
            <Link
              key={r.name}
              to="/products"
              className="shrink-0 bg-white border border-[#E8DFD1] rounded-xl px-3.5 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            >
              <p className="text-[12px] font-bold text-[#1F1A17]">{r.name}</p>
              <p className="text-[13px] font-extrabold text-[#800020] mt-0.5">
                {r.rate}
              </p>
              <p className="text-[10.5px] text-[#6B625B]">{r.city}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Product Categories */}
      <section className="px-4 pt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#1F1A17]">
            Wood Products
          </h2>
          <Link
            to="/products"
            className="text-[13px] font-semibold text-[#800020] flex items-center gap-0.5"
          >
            View all
            <ChevronRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {PRODUCT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-3 flex items-center gap-2.5 active:scale-[0.98] transition-transform"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-[#EADBC0] text-[#1E7B3A] flex items-center justify-center shrink-0">
                  <Icon size={20} />
                </div>
                <span className="text-[12.5px] font-semibold text-[#1F1A17] leading-tight">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Service Categories */}
      <section className="px-4 pt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#1F1A17]">
            Wood Services
          </h2>
          <Link
            to="/services"
            className="text-[13px] font-semibold text-[#1E7B3A] flex items-center gap-0.5"
          >
            View all
            <ChevronRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.slug}
                to={`/services?category=${cat.slug}`}
                className="bg-white border border-[#E8DFD1] rounded-2xl p-3 flex items-center gap-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] active:scale-[0.98] transition-transform"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F7E6C4]/55 text-[#800020] flex items-center justify-center shrink-0">
                  <Icon size={20} />
                </div>
                <span className="text-[12.5px] font-semibold text-[#1F1A17] leading-tight">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trending Products */}
      <section className="px-4 pt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#1F1A17]">
            Trending Products
          </h2>
          <Link
            to="/products"
            className="text-[13px] font-semibold text-[#800020] flex items-center gap-0.5"
          >
            Explore
            <ChevronRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {TRENDING_PRODUCTS.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="bg-white border border-[#E8DFD1] rounded-2xl overflow-hidden shadow-[0_3px_12px_rgba(0,0,0,0.04)] active:scale-[0.98] transition-transform"
            >
              <div className="aspect-[4/3] bg-[#F7E6C4]/40 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3">
                <h3 className="text-[13.5px] font-bold text-[#1F1A17] leading-snug line-clamp-2">
                  {item.name}
                </h3>
                <p className="text-[14px] font-extrabold text-[#800020] mt-1">
                  {item.price}
                </p>
                <div className="flex items-center justify-between text-[11px] text-[#6B625B] mt-2">
                  <span className="flex items-center gap-0.5 truncate">
                    <MapPin size={11} className="text-[#C69560] shrink-0" />
                    {item.city}
                  </span>
                  <span className="flex items-center gap-0.5 font-semibold text-[#1F1A17]">
                    <Star size={11} className="fill-[#C69560] text-[#C69560]" />
                    {item.rating}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
