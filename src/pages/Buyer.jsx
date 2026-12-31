import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  MapPin,
  MessageSquare,
  PlusCircle,
  Star,
  User,
} from 'lucide-react';
import BackButton from '../components/BackButton';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import { USER_TYPES } from '../data/marketplace';

const BUYER_TABS = ['Requirements', 'Quotes', 'Messages', 'Profile'];

export default function Buyer() {
  const {
    requirements,
    quotes,
    buyerProfile,
    setBuyerProfile,
    acceptQuote,
  } = useApp();

  const [activeTab, setActiveTab] = useState('Requirements');
  const [selectedReqId, setSelectedReqId] = useState(null);
  const [profileSaved, setProfileSaved] = useState(false);

  const visibleQuotes = selectedReqId
    ? quotes.filter((q) => q.requirementId === selectedReqId)
    : quotes;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-[#EFE7D8] px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BackButton />
          <h1 className="text-[19px] font-bold text-[#1F1A17]">Buyer Hub</h1>
        </div>

        <Link
          to="/post-requirement"
          className="px-3 py-1.5 rounded-full bg-[#800020] text-white text-[12px] font-bold flex items-center gap-1"
        >
          <PlusCircle size={14} />
          Post Req
        </Link>
      </header>

      {/* Tabs */}
      <div className="grid grid-cols-4 gap-1 px-4 pt-3 pb-4">
        {BUYER_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              if (tab === 'Quotes') setSelectedReqId(null);
              setActiveTab(tab);
            }}
            className={`py-2 rounded-xl text-[12px] font-bold border transition-colors ${
              activeTab === tab
                ? 'bg-[#800020] text-white border-[#800020]'
                : 'bg-[#FAF6EE] text-[#6B625B] border-[#EADBC0]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <main className="px-4 space-y-3">
        {activeTab === 'Requirements' && (
          <>
            {requirements.map((req) => {
              const reqQuotes = quotes.filter(
                (q) => q.requirementId === req.id
              );
              return (
                <div
                  key={req.id}
                  className="bg-white border border-[#E8DFD1] rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-[15px] font-bold text-[#1F1A17]">
                        {req.item}
                      </h2>
                      <p className="text-[12.5px] text-[#6B625B] mt-0.5">
                        Qty: {req.quantity} {req.unit} • {req.city}
                      </p>
                      <p className="text-[11px] text-[#8C857D] mt-0.5">
                        {req.woodType} • {req.createdAt}
                      </p>
                    </div>
                    <span className="bg-[#1E7B3A]/10 text-[#1E7B3A] text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                      {reqQuotes.length > 0
                        ? `${reqQuotes.length} Quotes`
                        : 'Active'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedReqId(req.id);
                      setActiveTab('Quotes');
                    }}
                    className="mt-3 w-full h-10 rounded-xl bg-[#FAF6EE] border border-[#EADBC0] text-[#800020] text-[13px] font-bold flex items-center justify-center gap-1.5"
                  >
                    <FileText size={15} />
                    View Quotes ({reqQuotes.length})
                  </button>
                </div>
              );
            })}
          </>
        )}

        {activeTab === 'Quotes' && (
          <>
            {selectedReqId && (
              <button
                type="button"
                onClick={() => setSelectedReqId(null)}
                className="text-[12.5px] font-bold text-[#800020] mb-1"
              >
                ← Show all quotes ({quotes.length})
              </button>
            )}

            {visibleQuotes.length === 0 ? (
              <div className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-6 text-center text-[13.5px] text-[#6B625B]">
                No quotes received yet for this requirement. Suppliers will
                respond soon!
              </div>
            ) : (
              visibleQuotes.map((q) => (
                <div
                  key={q.id}
                  className="bg-white border border-[#E8DFD1] rounded-2xl p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-[15px] font-bold text-[#1F1A17]">
                        {q.seller}
                      </h3>
                      <p className="text-[12px] text-[#6B625B] flex items-center gap-1.5 mt-0.5">
                        <MapPin size={12} className="text-[#C69560]" />
                        {q.city} •
                        <Star
                          size={12}
                          className="fill-[#C69560] text-[#C69560]"
                        />
                        {q.rating}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[16px] font-extrabold text-[#800020]">
                        {q.price}
                      </p>
                      <p className="text-[11px] text-[#1E7B3A] font-semibold">
                        Delivery: {q.delivery}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <Link
                      to="/messages"
                      className="h-10 rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] text-[#1F1A17] text-[13px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare size={15} />
                      Chat
                    </Link>
                    <button
                      type="button"
                      onClick={() => acceptQuote(q.id)}
                      className={`h-10 rounded-xl text-white text-[13px] font-bold transition-colors ${
                        q.accepted ? 'bg-[#1E7B3A]' : 'bg-[#800020]'
                      }`}
                    >
                      {q.accepted ? 'Accepted ✓' : 'Accept Quote'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {activeTab === 'Messages' && (
          <div className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-5 text-center space-y-3">
            <MessageSquare size={28} className="text-[#800020] mx-auto" />
            <h2 className="text-[16px] font-bold text-[#1F1A17]">
              Supplier Messages
            </h2>
            <p className="text-[13px] text-[#6B625B]">
              Chat directly with timber suppliers and service providers.
            </p>
            <Link
              to="/messages"
              className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#800020] text-white text-[14px] font-bold"
            >
              Open Inbox
            </Link>
          </div>
        )}

        {activeTab === 'Profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#800020] text-white flex items-center justify-center shrink-0">
                <User size={22} />
              </div>
              <div className="min-w-0">
                <h2 className="text-[16px] font-bold text-[#1F1A17] truncate">
                  {buyerProfile.name}
                </h2>
                <p className="text-[12.5px] text-[#6B625B] truncate">
                  {buyerProfile.city} • {buyerProfile.userType}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#E8DFD1] rounded-2xl p-4 space-y-3">
              <div>
                <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={buyerProfile.name}
                  onChange={(e) =>
                    setBuyerProfile({ ...buyerProfile, name: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6EE] border border-[#E6D7BA] text-[14px] font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={buyerProfile.city}
                    onChange={(e) =>
                      setBuyerProfile({ ...buyerProfile, city: e.target.value })
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6EE] border border-[#E6D7BA] text-[14px] font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={buyerProfile.phone}
                    onChange={(e) =>
                      setBuyerProfile({
                        ...buyerProfile,
                        phone: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6EE] border border-[#E6D7BA] text-[14px] font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <p className="text-[12px] font-bold text-[#6B625B]">
                  Business Role
                </p>
                {USER_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() =>
                      setBuyerProfile({ ...buyerProfile, userType: t })
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl text-left text-[13px] font-semibold border flex items-center justify-between ${
                      buyerProfile.userType === t
                        ? 'bg-[#1E7B3A] text-white border-[#1E7B3A]'
                        : 'bg-[#FAF6EE] text-[#1F1A17] border-[#EADBC0]'
                    }`}
                  >
                    <span>{t}</span>
                    {buyerProfile.userType === t && <CheckCircle2 size={16} />}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#800020] text-white font-bold text-[14px]"
              >
                {profileSaved ? 'Profile Saved ✓' : 'Save Profile'}
              </button>
            </div>
          </form>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
