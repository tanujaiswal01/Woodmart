import { NavLink } from 'react-router-dom';
import { Compass, LayoutGrid, ShoppingBag, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TABS = [
  { to: '/home', label: 'Discover', icon: Compass },
  { to: '/products', label: 'Catalog', icon: LayoutGrid },
  { to: '/cart', label: 'Bag', icon: ShoppingBag, showBadge: true },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function AppLayout({ children }) {
  const { cartCount } = useApp();

  return (
    <div className="min-h-full bg-[#FAF8F5] pb-28">
      {children}

      {/* Floating Frosted-Glass Bottom Dock */}
      <div className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[390px] z-40">
        <nav
          aria-label="Primary"
          className="bg-white/90 backdrop-blur-xl border border-[#E8E2D9] rounded-full px-3 py-2 shadow-[0_12px_36px_rgba(28,25,23,0.12)]"
        >
          <div className="flex items-center justify-around">
            {TABS.map(({ to, label, icon: Icon, showBadge }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-[#1C1917] text-white shadow-sm'
                      : 'text-[#8C857D] hover:text-[#1C1917]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="relative">
                      <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
                      {showBadge && cartCount > 0 && (
                        <span
                          className={`absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-bold flex items-center justify-center ${
                            isActive
                              ? 'bg-[#C69560] text-[#1C1917]'
                              : 'bg-[#800020] text-white'
                          }`}
                        >
                          {cartCount}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-semibold tracking-tight leading-none">
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
