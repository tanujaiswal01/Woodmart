import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Star,
} from 'lucide-react';
import BackButton from '../components/BackButton';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import { SAMPLE_QUOTES } from '../data/marketplace';

const ITEM_SUGGESTIONS = [
  'Sawn Teak Wood',
  'Marine Plywood 18mm',
  'Sal Wood Logs',
  'Solid Oak Furniture',
  'Sawdust Briquettes',
  'Interior Woodwork',
];

const UNITS = ['cft', 'sheets', 'tonnes', 'pieces'];

const WOOD_TYPES = ['Teak', 'Sal', 'Pine', 'Oak', 'Plywood / MDF', 'Any Wood'];

const USE_CASES = [
  'Furniture Making',
  'Home Construction',
  'Interior & Modular Work',
  'Packaging & Pallets',
  'Wholesale Resale',
];

export default function PostRequirement() {
  const navigate = useNavigate();
  const { addRequirement } = useApp();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [acceptedQuoteId, setAcceptedQuoteId] = useState(null);

  const [form, setForm] = useState({
    item: '',
    quantity: '50',
    unit: 'cft',
    woodType: 'Teak',
    useCase: 'Furniture Making',
    city: 'Mumbai',
    details: '',
  });

  const totalSteps = 5;

  const canProceed = () => {
    if (step === 1) return form.item.trim().length > 0;
    if (step === 2) return Number(form.quantity) > 0;
    return true;
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((s) => s + 1);
    } else {
      addRequirement(form);
      setSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    } else {
      navigate(-1);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
        <header className="px-4 pt-5 pb-3 border-b border-[#EFE7D8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BackButton onClick={() => setSubmitted(false)} />
            <h1 className="text-[18px] font-bold text-[#1F1A17]">
              Requirement Status
            </h1>
          </div>
          <Link
            to="/home"
            className="text-[13px] font-semibold text-[#800020]"
          >
            Done
          </Link>
        </header>

        <div className="px-4 pt-5 space-y-5">
          {/* Confirmation Card */}
          <div className="bg-[#1E7B3A]/10 border border-[#1E7B3A]/25 rounded-2xl p-5 text-center">
            <div className="w-12 h-12 rounded-full bg-[#1E7B3A] text-white flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 size={26} />
            </div>
            <h2 className="text-[20px] font-bold text-[#1F1A17]">
              Requirement Sent!
            </h2>
            <p className="text-[13.5px] text-[#5B534C] mt-1">
              Looking for{' '}
              <span className="font-semibold text-[#1F1A17]">
                {form.quantity} {form.unit}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-[#1F1A17]">{form.item}</span>{' '}
              ({form.woodType}) in {form.city}.
            </p>
          </div>

          {/* Sample Quotes to Compare */}
          <div>
            <h3 className="text-[16px] font-bold text-[#1F1A17] mb-3">
              Compare Sample Quotes
            </h3>

            <div className="space-y-3">
              {SAMPLE_QUOTES.map((q) => {
                const isAccepted = acceptedQuoteId === q.id;
                return (
                  <div
                    key={q.id}
                    className="bg-white border border-[#E8DFD1] rounded-2xl p-4 shadow-[0_3px_12px_rgba(0,0,0,0.04)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-[15px] font-bold text-[#1F1A17]">
                          {q.seller}
                        </h4>
                        <p className="text-[12px] text-[#6B625B] flex items-center gap-2 mt-0.5">
                          <span className="flex items-center gap-0.5">
                            <MapPin size={12} className="text-[#C69560]" />
                            {q.city}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5 font-semibold text-[#1F1A17]">
                            <Star
                              size={12}
                              className="fill-[#C69560] text-[#C69560]"
                            />
                            {q.rating}
                          </span>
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

                    <div className="grid grid-cols-2 gap-2.5 mt-3.5">
                      <Link
                        to="/messages"
                        className="h-10 rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] text-[#1F1A17] text-[13px] font-semibold flex items-center justify-center gap-1.5"
                      >
                        <MessageSquare size={15} />
                        Message
                      </Link>
                      <button
                        type="button"
                        onClick={() => setAcceptedQuoteId(q.id)}
                        className={`h-10 rounded-xl text-[13px] font-semibold text-white transition-colors ${
                          isAccepted ? 'bg-[#1E7B3A]' : 'bg-[#800020]'
                        }`}
                      >
                        {isAccepted ? 'Quote Accepted' : 'Accept Quote'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      {/* Header with Progress */}
      <header className="px-4 pt-4 pb-3 border-b border-[#EFE7D8]">
        <div className="flex items-center justify-between mb-3">
          <BackButton onClick={handleBack} />
          <span className="text-[13px] font-bold text-[#800020]">
            Step {step} of {totalSteps}
          </span>
          <div className="w-9" />
        </div>

        <div className="w-full h-2 bg-[#F7E6C4]/60 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1E7B3A] rounded-full transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </header>

      {/* One Question Per Screen */}
      <main className="flex-1 px-4 pt-6 flex flex-col justify-between">
        <div>
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h1 className="text-[22px] font-bold text-[#1F1A17] leading-snug">
                  What wood product or service do you need?
                </h1>
                <p className="text-[13.5px] text-[#6B625B] mt-1">
                  Tap a common item or type your own below.
                </p>
              </div>

              <input
                type="text"
                value={form.item}
                onChange={(e) => setForm({ ...form, item: e.target.value })}
                placeholder="e.g. Teak Sawn Wood, 18mm Plywood..."
                className="w-full h-12 px-4 rounded-2xl border-2 border-[#E6D7BA] bg-[#FAF6EE] text-[15px] text-[#1F1A17] focus:outline-none focus:border-[#800020]"
              />

              <div className="flex flex-wrap gap-2">
                {ITEM_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setForm({ ...form, item: s })}
                    className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold border transition-colors ${
                      form.item === s
                        ? 'bg-[#800020] text-white border-[#800020]'
                        : 'bg-white text-[#1F1A17] border-[#E8DFD1]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-[22px] font-bold text-[#1F1A17] leading-snug">
                  How much quantity do you need?
                </h1>
                <p className="text-[13.5px] text-[#6B625B] mt-1">
                  Enter an approximate amount and choose the unit.
                </p>
              </div>

              <input
                type="number"
                min="1"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className="w-full h-14 px-4 rounded-2xl border-2 border-[#E6D7BA] bg-[#FAF6EE] text-[22px] font-bold text-[#1F1A17] focus:outline-none focus:border-[#800020]"
              />

              <div className="grid grid-cols-2 gap-2.5">
                {UNITS.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setForm({ ...form, unit })}
                    className={`h-12 rounded-2xl text-[15px] font-bold uppercase border transition-colors ${
                      form.unit === unit
                        ? 'bg-[#1E7B3A] text-white border-[#1E7B3A]'
                        : 'bg-white text-[#1F1A17] border-[#E8DFD1]'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h1 className="text-[22px] font-bold text-[#1F1A17] leading-snug">
                  Which wood type do you prefer?
                </h1>
                <p className="text-[13.5px] text-[#6B625B] mt-1">
                  Select the species or board type for your order.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {WOOD_TYPES.map((wood) => (
                  <button
                    key={wood}
                    type="button"
                    onClick={() => setForm({ ...form, woodType: wood })}
                    className={`h-14 px-3 rounded-2xl text-[14px] font-bold border transition-colors ${
                      form.woodType === wood
                        ? 'bg-[#800020] text-white border-[#800020]'
                        : 'bg-[#FAF6EE] text-[#1F1A17] border-[#EADBC0]'
                    }`}
                  >
                    {wood}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h1 className="text-[22px] font-bold text-[#1F1A17] leading-snug">
                  What will it be used for?
                </h1>
                <p className="text-[13.5px] text-[#6B625B] mt-1">
                  Helps suppliers recommend the right grade.
                </p>
              </div>

              <div className="space-y-2.5">
                {USE_CASES.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setForm({ ...form, useCase: u })}
                    className={`w-full h-13 px-4 rounded-2xl text-left text-[15px] font-semibold border transition-colors ${
                      form.useCase === u
                        ? 'bg-[#1E7B3A] text-white border-[#1E7B3A]'
                        : 'bg-white text-[#1F1A17] border-[#E8DFD1]'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div>
                <h1 className="text-[22px] font-bold text-[#1F1A17] leading-snug">
                  Delivery city &amp; extra details
                </h1>
                <p className="text-[13.5px] text-[#6B625B] mt-1">
                  Add size, thickness, or delivery notes (optional).
                </p>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                  Delivery City
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full h-12 px-4 rounded-2xl border border-[#E6D7BA] bg-[#FAF6EE] text-[15px] text-[#1F1A17] focus:outline-none focus:border-[#800020]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                  Additional Details
                </label>
                <textarea
                  rows={4}
                  value={form.details}
                  onChange={(e) =>
                    setForm({ ...form, details: e.target.value })
                  }
                  placeholder="e.g. Need seasoned A-grade planks, 8ft length..."
                  className="w-full p-4 rounded-2xl border border-[#E6D7BA] bg-[#FAF6EE] text-[14px] text-[#1F1A17] focus:outline-none focus:border-[#800020]"
                />
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          disabled={!canProceed()}
          onClick={handleNext}
          className="mt-6 w-full h-13 rounded-2xl bg-[#800020] disabled:bg-[#D5C9BA] text-white text-[16px] font-bold flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
        >
          <span>{step === totalSteps ? 'Send Requirement' : 'Continue'}</span>
          <ArrowRight size={18} />
        </button>
      </main>

      <BottomNav />
    </div>
  );
}
