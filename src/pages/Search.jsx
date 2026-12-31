import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, Search as SearchIcon, X } from 'lucide-react';
import BackButton from '../components/BackButton';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/AppContext';

const QUICK_TAGS = [
  '18mm Plywood',
  'Burma Teak',
  'Sawmill Cutting',
  'Timber Transport',
  'Dining Table',
  'Kiln Seasoning',
];

export default function Search() {
  const { products, services } = useApp();
  const [query, setQuery] = useState('');
  const [micNotice, setMicNotice] = useState(false);

  const suggestions = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];

    const matchesAll = (text) => {
      const hay = text.toLowerCase();
      return words.every((w) => hay.includes(w));
    };

    const prodMatches = products
      .filter((p) =>
        matchesAll(`${p.name} ${p.categoryLabel} ${p.city} ${p.seller}`)
      )
      .map((p) => ({
        key: `p-${p.id}`,
        title: p.name,
        sub: `${p.price} • ${p.city}`,
        to: `/product/${p.id}`,
        badge: 'Product',
      }));

    const srvMatches = services
      .filter((s) =>
        matchesAll(`${s.name} ${s.categoryLabel} ${s.city} ${s.provider}`)
      )
      .map((s) => ({
        key: `s-${s.id}`,
        title: s.name,
        sub: `${s.provider} • ${s.city}`,
        to: `/service/${s.id}`,
        badge: 'Service',
      }));

    return [...prodMatches, ...srvMatches];
  }, [products, services, query]);

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      <header className="px-4 pt-4 pb-3 border-b border-[#EFE7D8] flex items-center gap-2.5">
        <BackButton />

        <div className="flex-1 h-11 px-3.5 rounded-2xl bg-[#FAF6EE] border border-[#E6D7BA] flex items-center gap-2">
          <SearchIcon size={17} className="text-[#800020] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search timber, plywood, services..."
            className="w-full bg-transparent text-[14px] text-[#1F1A17] placeholder-[#8C857D] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear"
              className="text-[#6B625B]"
            >
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setMicNotice(true);
              setTimeout(() => setMicNotice(false), 2000);
            }}
            aria-label="Voice search"
            className="w-7 h-7 rounded-full bg-white border border-[#E6D7BA] flex items-center justify-center text-[#1E7B3A] shrink-0"
          >
            <Mic size={14} />
          </button>
        </div>
      </header>

      {micNotice && (
        <div className="mx-4 mt-3 px-3.5 py-2 rounded-xl bg-[#1E7B3A]/10 text-[#1E7B3A] text-[12.5px] font-semibold">
          Voice search is a visual preview in this prototype.
        </div>
      )}

      <main className="px-4 pt-4">
        {!query.trim() ? (
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-[#6B625B] mb-3">
              Popular Searches
            </h2>
            <div className="flex flex-wrap gap-2">
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="px-3.5 py-2 rounded-xl bg-[#FAF6EE] border border-[#EADBC0] text-[13px] font-semibold text-[#1F1A17]"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : suggestions.length === 0 ? (
          <div className="py-12 text-center text-[14px] text-[#6B625B]">
            No suggestions found for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="space-y-2">
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#6B625B] mb-2">
              Suggestions
            </h2>
            {suggestions.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#E8DFD1] active:scale-[0.99] transition-transform"
              >
                <div className="min-w-0 pr-3">
                  <p className="text-[14.5px] font-bold text-[#1F1A17] truncate">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-[#6B625B] truncate">
                    {item.sub}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-[10.5px] font-bold px-2.5 py-1 rounded-full ${
                    item.badge === 'Product'
                      ? 'bg-[#800020]/10 text-[#800020]'
                      : 'bg-[#1E7B3A]/10 text-[#1E7B3A]'
                  }`}
                >
                  {item.badge}
                </span>
              </Link>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
