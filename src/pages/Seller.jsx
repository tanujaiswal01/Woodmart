import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  PackagePlus,
  Send,
  Store,
} from 'lucide-react';
import BackButton from '../components/BackButton';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import {
  PRODUCT_CATEGORIES,
  SERVICE_CATEGORIES,
  USER_TYPES,
} from '../data/marketplace';

const SELLER_TABS = ['Enquiries', 'Add Listing', 'Business'];

export default function Seller() {
  const {
    products,
    services,
    requirements,
    quotes,
    sellerProfile,
    setSellerProfile,
    sendQuote,
    addListing,
  } = useApp();

  const [tab, setTab] = useState('Enquiries');
  const [quoteTarget, setQuoteTarget] = useState(null);
  const [quotePrice, setQuotePrice] = useState('₹2,500 / cft');
  const [quoteDelivery, setQuoteDelivery] = useState('3–4 Days');
  const [businessSaved, setBusinessSaved] = useState(false);

  const [listingType, setListingType] = useState('Product');
  const [listingCategory, setListingCategory] = useState(
    PRODUCT_CATEGORIES[0].slug
  );
  const [listingTitle, setListingTitle] = useState('');
  const [listingPrice, setListingPrice] = useState('');
  const [listingCity, setListingCity] = useState(sellerProfile.city || 'Mumbai');
  const [listingSuccess, setListingSuccess] = useState('');

  const categoryOptions =
    listingType === 'Product' ? PRODUCT_CATEGORIES : SERVICE_CATEGORIES;

  const handleTypeSwitch = (type) => {
    setListingType(type);
    setListingCategory(
      type === 'Product'
        ? PRODUCT_CATEGORIES[0].slug
        : SERVICE_CATEGORIES[0].slug
    );
  };

  const handleSendQuote = () => {
    if (!quoteTarget || !quotePrice.trim()) return;
    sendQuote({
      requirementId: quoteTarget.id,
      price: quotePrice.trim(),
      delivery: quoteDelivery.trim(),
    });
    setQuoteTarget(null);
  };

  const handleAddListing = (e) => {
    e.preventDefault();
    if (!listingTitle.trim() || !listingPrice.trim()) return;
    const catObj = categoryOptions.find((c) => c.slug === listingCategory);
    addListing({
      type: listingType,
      name: listingTitle.trim(),
      price: listingPrice.trim(),
      category: listingCategory,
      categoryLabel: catObj?.name,
      city: listingCity.trim() || sellerProfile.city,
    });
    setListingSuccess(`${listingType} "${listingTitle.trim()}" published!`);
    setListingTitle('');
    setListingPrice('');
    setTimeout(() => setListingSuccess(''), 3000);
  };

  const sellerListings = [
    ...products
      .filter((p) => p.seller === sellerProfile.businessName)
      .map((p) => ({
        id: `p-${p.id}`,
        type: 'Product',
        title: p.name,
        price: p.price,
        to: `/product/${p.id}`,
      })),
    ...services
      .filter((s) => s.provider === sellerProfile.businessName)
      .map((s) => ({
        id: `s-${s.id}`,
        type: 'Service',
        title: s.name,
        price: s.price,
        to: `/service/${s.id}`,
      })),
  ];

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-[#EFE7D8] px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BackButton />
          <h1 className="text-[19px] font-bold text-[#1F1A17]">Seller Hub</h1>
        </div>
        <span className="text-[11px] font-bold bg-[#F7E6C4] text-[#800020] px-2.5 py-1 rounded-full">
          {sellerProfile.userType.split(' ')[0]}
        </span>
      </header>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 px-4 pt-3 pb-4">
        {SELLER_TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`py-2.5 rounded-xl text-[12.5px] font-bold border transition-colors ${
              tab === t
                ? 'bg-[#800020] text-white border-[#800020]'
                : 'bg-[#FAF6EE] text-[#6B625B] border-[#EADBC0]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <main className="px-4 space-y-4">
        {tab === 'Enquiries' && (
          <div className="space-y-3">
            {requirements.map((enq) => {
              const alreadyQuoted = quotes.some(
                (q) =>
                  q.requirementId === enq.id &&
                  q.seller === sellerProfile.businessName
              );
              return (
                <div
                  key={enq.id}
                  className="bg-white border border-[#E8DFD1] rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-[15px] font-bold text-[#1F1A17]">
                        {enq.item}
                      </h2>
                      <p className="text-[12.5px] text-[#6B625B] mt-0.5">
                        {enq.buyer} • {enq.quantity} {enq.unit} • {enq.city}
                      </p>
                      <p className="text-[11px] text-[#8C857D] mt-0.5">
                        {enq.woodType} • {enq.createdAt}
                      </p>
                    </div>
                    {alreadyQuoted && (
                      <span className="bg-[#1E7B3A]/10 text-[#1E7B3A] text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                        Quoted
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={alreadyQuoted}
                    onClick={() => setQuoteTarget(enq)}
                    className={`mt-3 w-full h-10 rounded-xl text-[13px] font-bold flex items-center justify-center gap-1.5 ${
                      alreadyQuoted
                        ? 'bg-[#FAF6EE] text-[#1E7B3A]'
                        : 'bg-[#1E7B3A] text-white'
                    }`}
                  >
                    <Send size={14} />
                    {alreadyQuoted ? 'Quote Sent ✓' : 'Send Quote'}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'Add Listing' && (
          <div className="space-y-4">
            <form
              onSubmit={handleAddListing}
              className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-4 space-y-3"
            >
              <div className="grid grid-cols-2 gap-2">
                {['Product', 'Service'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleTypeSwitch(type)}
                    className={`h-10 rounded-xl text-[13px] font-bold border ${
                      listingType === type
                        ? 'bg-[#800020] text-white border-[#800020]'
                        : 'bg-white text-[#1F1A17] border-[#EADBC0]'
                    }`}
                  >
                    Add {type}
                  </button>
                ))}
              </div>

              <select
                value={listingCategory}
                onChange={(e) => setListingCategory(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E6D7BA] text-[14px] font-medium text-[#1F1A17]"
              >
                {categoryOptions.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={listingTitle}
                onChange={(e) => setListingTitle(e.target.value)}
                placeholder={`${listingType} name (e.g. Teak Planks)`}
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E6D7BA] text-[14px]"
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={listingPrice}
                  onChange={(e) => setListingPrice(e.target.value)}
                  placeholder="₹2,400 / cft"
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E6D7BA] text-[14px]"
                />
                <input
                  type="text"
                  value={listingCity}
                  onChange={(e) => setListingCity(e.target.value)}
                  placeholder="City"
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E6D7BA] text-[14px]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#1E7B3A] text-white font-bold text-[14px] flex items-center justify-center gap-1.5"
              >
                <PackagePlus size={16} />
                Publish {listingType}
              </button>

              {listingSuccess && (
                <p className="text-[12.5px] font-semibold text-[#1E7B3A] text-center">
                  {listingSuccess}
                </p>
              )}
            </form>

            <div className="space-y-2">
              <h3 className="text-[14px] font-bold text-[#1F1A17]">
                Your Active Listings ({sellerListings.length})
              </h3>
              {sellerListings.map((l) => (
                <Link
                  key={l.id}
                  to={l.to}
                  className="bg-white border border-[#E8DFD1] rounded-xl p-3 flex items-center justify-between active:scale-[0.99] transition-transform"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#1E7B3A]">
                      {l.type}
                    </span>
                    <p className="text-[14px] font-bold text-[#1F1A17]">
                      {l.title}
                    </p>
                  </div>
                  <span className="text-[13.5px] font-extrabold text-[#800020]">
                    {l.price}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {tab === 'Business' && (
          <div className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-4 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#800020] text-white flex items-center justify-center">
                <Store size={20} />
              </div>
              <div>
                <h2 className="text-[16px] font-bold text-[#1F1A17]">
                  Register Business
                </h2>
                <p className="text-[12px] text-[#6B625B]">
                  Choose your wood industry role
                </p>
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                Business Name
              </label>
              <input
                type="text"
                value={sellerProfile.businessName}
                onChange={(e) =>
                  setSellerProfile({
                    ...sellerProfile,
                    businessName: e.target.value,
                  })
                }
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E6D7BA] text-[14px] font-semibold"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={sellerProfile.city}
                  onChange={(e) =>
                    setSellerProfile({ ...sellerProfile, city: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E6D7BA] text-[14px] font-semibold"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={sellerProfile.phone}
                  onChange={(e) =>
                    setSellerProfile({
                      ...sellerProfile,
                      phone: e.target.value,
                    })
                  }
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#E6D7BA] text-[14px] font-semibold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[12px] font-bold text-[#6B625B]">
                Select User Type
              </label>
              {USER_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() =>
                    setSellerProfile({ ...sellerProfile, userType: t })
                  }
                  className={`w-full px-3.5 py-2.5 rounded-xl text-left text-[13px] font-semibold border flex items-center justify-between ${
                    sellerProfile.userType === t
                      ? 'bg-[#1E7B3A] text-white border-[#1E7B3A]'
                      : 'bg-white text-[#1F1A17] border-[#EADBC0]'
                  }`}
                >
                  <span>{t}</span>
                  {sellerProfile.userType === t && <CheckCircle2 size={16} />}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setSellerProfile({ ...sellerProfile, registered: true });
                setBusinessSaved(true);
                setTimeout(() => setBusinessSaved(false), 2000);
              }}
              className="w-full h-11 rounded-xl bg-[#800020] text-white font-bold text-[14px]"
            >
              {businessSaved ? 'Business Profile Saved ✓' : 'Save Business'}
            </button>
          </div>
        )}
      </main>

      {/* Send Quote Modal */}
      {quoteTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-[360px] bg-white rounded-3xl p-5 space-y-4">
            <h3 className="text-[18px] font-bold text-[#1F1A17]">
              Send Quote to {quoteTarget.buyer}
            </h3>
            <p className="text-[13px] text-[#6B625B]">
              Item: {quoteTarget.item} ({quoteTarget.quantity}{' '}
              {quoteTarget.unit})
            </p>
            <div>
              <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                Your Price Quote
              </label>
              <input
                type="text"
                value={quotePrice}
                onChange={(e) => setQuotePrice(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#E6D7BA] bg-[#FAF6EE] text-[15px] font-bold"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                Delivery Time
              </label>
              <input
                type="text"
                value={quoteDelivery}
                onChange={(e) => setQuoteDelivery(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#E6D7BA] bg-[#FAF6EE] text-[14px] font-semibold"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setQuoteTarget(null)}
                className="h-11 rounded-xl border border-[#E8DFD1] text-[#1F1A17] font-semibold text-[14px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendQuote}
                className="h-11 rounded-xl bg-[#1E7B3A] text-white font-bold text-[14px]"
              >
                Send Quote
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
