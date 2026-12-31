import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  BadgeCheck,
  CheckCircle2,
  MapPin,
  Phone,
  Send,
  Star,
} from 'lucide-react';
import BackButton from '../components/BackButton';
import { useApp } from '../context/AppContext';

export default function ServiceDetail() {
  const { id } = useParams();
  const { services } = useApp();

  const service =
    services.find((s) => String(s.id) === String(id)) || services[0];

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryNote, setEnquiryNote] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);

  return (
    <div className="min-h-screen bg-white pb-28">
      <header className="sticky top-0 z-30 bg-white border-b border-[#EFE7D8] px-4 py-3 flex items-center gap-3">
        <BackButton />
        <h1 className="text-[16px] font-bold text-[#1F1A17] truncate">
          {service.provider}
        </h1>
      </header>

      <div className="h-56 bg-[#F7E6C4]/30">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="px-4 pt-4 space-y-4">
        <div>
          <span className="inline-block bg-[#1E7B3A]/10 text-[#1E7B3A] text-[11px] font-bold px-2.5 py-1 rounded-full">
            {service.categoryLabel}
          </span>
          <h2 className="text-[22px] font-extrabold text-[#1F1A17] mt-2 leading-tight">
            {service.name}
          </h2>
          <p className="text-[18px] font-extrabold text-[#800020] mt-1">
            {service.price}
          </p>
        </div>

        <div className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[15px] font-bold text-[#1F1A17] flex items-center gap-1.5">
              {service.provider}
              <BadgeCheck size={16} className="text-[#1E7B3A]" />
            </p>
            <p className="text-[12.5px] text-[#6B625B] flex items-center gap-1 mt-0.5">
              <MapPin size={12} className="text-[#C69560]" />
              {service.city} • {service.experience} exp.
            </p>
          </div>
          <div className="bg-white border border-[#EADBC0] rounded-xl px-2.5 py-1.5 text-center">
            <p className="text-[13px] font-bold text-[#1F1A17] flex items-center gap-1">
              <Star size={12} className="fill-[#C69560] text-[#C69560]" />
              {service.rating}
            </p>
            <p className="text-[10px] text-[#6B625B]">
              {service.reviews} jobs
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-[15px] font-bold text-[#1F1A17] mb-1.5">
            Service Scope
          </h3>
          <p className="text-[14px] text-[#5B534C] leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      {/* Bottom Sticky Action */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full sm:max-w-[390px] bg-white border-t border-[#E8DFD1] px-4 py-3 flex gap-2.5 z-40">
        <a
          href={`tel:${service.phone.replace(/\s+/g, '')}`}
          className="h-12 px-4 rounded-xl bg-[#FAF6EE] border border-[#EADBC0] text-[#1F1A17] font-bold text-[13px] flex items-center justify-center gap-1.5"
        >
          <Phone size={16} />
          Call
        </a>
        <button
          type="button"
          onClick={() => {
            setEnquirySent(false);
            setEnquiryOpen(true);
          }}
          className="flex-1 h-12 rounded-xl bg-[#1E7B3A] text-white font-bold text-[15px] flex items-center justify-center gap-2 active:scale-[0.99] transition-transform"
        >
          <Send size={17} />
          Send Enquiry
        </button>
      </div>

      {/* Send Enquiry Modal */}
      {enquiryOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-[360px] bg-white rounded-3xl p-5 space-y-4">
            {enquirySent ? (
              <div className="text-center py-4 space-y-3">
                <CheckCircle2 size={40} className="text-[#1E7B3A] mx-auto" />
                <h3 className="text-[18px] font-bold text-[#1F1A17]">
                  Enquiry Sent!
                </h3>
                <p className="text-[13px] text-[#6B625B]">
                  {service.provider} has received your request and will contact
                  you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  className="w-full h-11 rounded-xl bg-[#1E7B3A] text-white font-bold text-[14px]"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-[18px] font-bold text-[#1F1A17]">
                  Send Service Enquiry
                </h3>
                <textarea
                  rows={3}
                  value={enquiryNote}
                  onChange={(e) => setEnquiryNote(e.target.value)}
                  placeholder="Describe your location, timeline, and work needed..."
                  className="w-full p-3.5 rounded-xl border border-[#E6D7BA] bg-[#FAF6EE] text-[14px]"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEnquiryOpen(false)}
                    className="h-11 rounded-xl border border-[#E8DFD1] text-[#1F1A17] font-semibold text-[14px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnquirySent(true)}
                    className="h-11 rounded-xl bg-[#1E7B3A] text-white font-bold text-[14px]"
                  >
                    Submit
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
