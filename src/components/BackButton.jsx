import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackButton({ onClick, label = 'Back' }) {
  const navigate = useNavigate();

  const handlePress = () => {
    if (onClick) {
      onClick();
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  return (
    <button
      type="button"
      onClick={handlePress}
      aria-label={label}
      className="w-9 h-9 rounded-full bg-[#FAF6EE] border border-[#EADBC0]/70 flex items-center justify-center text-[#1F1A17] shrink-0 active:scale-95 transition-transform"
    >
      <ArrowLeft size={18} />
    </button>
  );
}
