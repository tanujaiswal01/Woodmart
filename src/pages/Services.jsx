import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import BackButton from '../components/BackButton';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import {
  CITIES,
  SERVICE_CATEGORIES,
} from '../data/marketplace';

export default function Services() {
  const { services } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [selectedCity, setSelectedCity] = useState('All Cities');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const handleCategory = (slug) => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: slug }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchCat =
        selectedCategory === 'all' || s.category === selectedCategory;
      const matchCity =
        selectedCity === 'All Cities' || s.city === selectedCity;
      return matchCat && matchCity;
    });
  }, [services, selectedCategory, selectedCity]);

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-[#EFE7D8] px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BackButton />
          <h1 className="text-[19px] font-bold text-[#1F1A17]">
            Wood Services
          </h1>
        </div>
        <span className="text-[12.5px] font-semibold text-[#1E7B3A]">
          {filtered.length} providers
        </span>
      </header>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pt-3 pb-2">
        <button
          type="button"
          onClick={() => handleCategory('all')}
          className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold border ${
            selectedCategory === 'all'
              ? 'bg-[#1E7B3A] text-white border-[#1E7B3A]'
              : 'bg-[#FAF6EE] text-[#1F1A17] border-[#EADBC0]'
          }`}
        >
          All Services
        </button>
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => handleCategory(cat.slug)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold border ${
              selectedCategory === cat.slug
                ? 'bg-[#1E7B3A] text-white border-[#1E7B3A]'
                : 'bg-[#FAF6EE] text-[#1F1A17] border-[#EADBC0]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* City Filter */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
        <MapPin size={15} className="text-[#800020] shrink-0" />
        {CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => setSelectedCity(city)}
            className={`shrink-0 px-3 py-1 rounded-full text-[12px] font-semibold border ${
              selectedCity === city
                ? 'bg-[#800020] text-white border-[#800020]'
                : 'bg-white text-[#6B625B] border-[#E8DFD1]'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {/* Provider List */}
      <div className="px-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="py-14 text-center space-y-3">
            <p className="text-[14px] text-[#6B625B]">
              No providers in {selectedCity} for this category.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategory('all');
                setSelectedCity('All Cities');
              }}
              className="px-4 py-2 rounded-full bg-[#1E7B3A] text-white text-[12.5px] font-bold"
            >
              Show All Services
            </button>
          </div>
        ) : (
          filtered.map((srv) => (
            <Link
              key={srv.id}
              to={`/service/${srv.id}`}
              className="block bg-white border border-[#E8DFD1] rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] active:scale-[0.99] transition-transform"
            >
              <div className="h-36 bg-[#F7E6C4]/40">
                <img
                  src={srv.image}
                  alt={srv.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wide text-[#1E7B3A]">
                  {srv.categoryLabel}
                </span>
                <h2 className="text-[15.5px] font-bold text-[#1F1A17] mt-0.5">
                  {srv.name}
                </h2>
                <p className="text-[12.5px] text-[#6B625B] mt-0.5">
                  {srv.provider} • {srv.experience}
                </p>

                <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-[#EFE7D8]">
                  <span className="text-[14px] font-extrabold text-[#800020]">
                    {srv.price}
                  </span>
                  <span className="flex items-center gap-2 text-[12px] text-[#6B625B]">
                    <span>{srv.city}</span>
                    <span className="flex items-center gap-0.5 font-bold text-[#1F1A17]">
                      <Star
                        size={12}
                        className="fill-[#C69560] text-[#C69560]"
                      />
                      {srv.rating}
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
}
