import { NavLink } from 'react-router-dom';
import { Home, MessageSquare, PlusCircle, Search } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/messages', label: 'Messages', icon: MessageSquare },
  { to: '/post-requirement', label: 'Post Req', icon: PlusCircle },
  { to: '/search', label: 'Search', icon: Search },
];

export default function BottomNav() {
  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full sm:max-w-[390px] bg-white border-t border-[#E8DFD1] z-40 px-2 py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
    >
      <div className="grid grid-cols-4 gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors ${
                isActive
                  ? 'text-[#800020] bg-[#F7E6C4]/45'
                  : 'text-[#6B625B] hover:text-[#1F1A17]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={21} strokeWidth={isActive ? 2.3 : 1.8} />
                <span
                  className={`text-[11px] leading-none ${
                    isActive ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
