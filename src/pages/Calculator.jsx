import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator as CalcIcon, PlusCircle, RotateCcw } from 'lucide-react';
import BackButton from '../components/BackButton';
import BottomNav from '../components/BottomNav';

const PRESETS = [
  { label: '8ft × 4" × 2"', length: '8', width: '4', thickness: '2' },
  { label: '10ft × 6" × 3"', length: '10', width: '6', thickness: '3' },
  { label: '6ft × 3" × 1.5"', length: '6', width: '3', thickness: '1.5' },
];

export default function Calculator() {
  const [lengthFt, setLengthFt] = useState('8');
  const [widthIn, setWidthIn] = useState('4');
  const [thicknessIn, setThicknessIn] = useState('2');
  const [pieces, setPieces] = useState('25');
  const [ratePerCft, setRatePerCft] = useState('2650');

  const { totalCft, estimatedCost } = useMemo(() => {
    const l = parseFloat(lengthFt) || 0;
    const w = parseFloat(widthIn) || 0;
    const t = parseFloat(thicknessIn) || 0;
    const p = parseFloat(pieces) || 0;
    const r = parseFloat(ratePerCft) || 0;
    const cft = (l * w * t * p) / 144;
    return {
      totalCft: cft,
      estimatedCost: Math.round(cft * r),
    };
  }, [lengthFt, widthIn, thicknessIn, pieces, ratePerCft]);

  const handleReset = () => {
    setLengthFt('8');
    setWidthIn('4');
    setThicknessIn('2');
    setPieces('10');
    setRatePerCft('2650');
  };

  return (
    <div className="min-h-screen sm:min-h-full bg-white flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-[#EFE7D8] px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BackButton />
          <h1 className="text-[18px] font-bold text-[#1F1A17]">
            Timber CFT Calculator
          </h1>
        </div>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset"
          className="w-9 h-9 rounded-full bg-[#FAF6EE] flex items-center justify-center text-[#6B625B]"
        >
          <RotateCcw size={16} />
        </button>
      </header>

      <main className="px-4 pt-4 space-y-4">
        {/* Live Result Card */}
        <div className="bg-gradient-to-br from-[#800020] to-[#5C0017] text-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F7E6C4]">
              Total Volume
            </span>
            <CalcIcon size={18} className="text-[#F7E6C4]" />
          </div>
          <p className="text-[32px] font-extrabold mt-1 leading-none">
            {totalCft.toFixed(2)} <span className="text-[16px]">CFT</span>
          </p>
          <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-[13px]">
            <span className="text-white/80">Estimated Cost</span>
            <span className="text-[17px] font-extrabold text-[#F7E6C4]">
              ₹{estimatedCost.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Quick Size Presets */}
        <div>
          <p className="text-[12px] font-bold text-[#6B625B] mb-2">
            Quick Timber Sizes
          </p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setLengthFt(preset.length);
                  setWidthIn(preset.width);
                  setThicknessIn(preset.thickness);
                }}
                className="shrink-0 px-3 py-1.5 rounded-full bg-[#FAF6EE] border border-[#EADBC0] text-[12px] font-semibold text-[#1F1A17]"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="bg-[#FAF6EE] border border-[#EADBC0] rounded-2xl p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                Length (feet)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={lengthFt}
                onChange={(e) => setLengthFt(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white border border-[#E6D7BA] text-[15px] font-bold"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                Width (inches)
              </label>
              <input
                type="number"
                min="0"
                step="0.25"
                value={widthIn}
                onChange={(e) => setWidthIn(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white border border-[#E6D7BA] text-[15px] font-bold"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                Thickness (inches)
              </label>
              <input
                type="number"
                min="0"
                step="0.25"
                value={thicknessIn}
                onChange={(e) => setThicknessIn(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white border border-[#E6D7BA] text-[15px] font-bold"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
                No. of Pieces
              </label>
              <input
                type="number"
                min="1"
                value={pieces}
                onChange={(e) => setPieces(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white border border-[#E6D7BA] text-[15px] font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-[#6B625B] mb-1">
              Rate per CFT (₹)
            </label>
            <input
              type="number"
              min="0"
              value={ratePerCft}
              onChange={(e) => setRatePerCft(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#E6D7BA] text-[15px] font-bold"
            />
          </div>
        </div>

        <Link
          to="/post-requirement"
          className="w-full h-12 rounded-2xl bg-[#1E7B3A] text-white font-bold text-[14.5px] flex items-center justify-center gap-2 shadow-sm"
        >
          <PlusCircle size={18} />
          Post Requirement for {totalCft.toFixed(1)} CFT
        </Link>
      </main>

      <BottomNav />
    </div>
  );
}
