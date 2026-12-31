import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { formatPrice, useApp } from '../context/AppContext';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, subtotal, updateQuantity, removeFromCart, clearCart } =
    useApp();
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const deliveryFee = subtotal === 0 || subtotal >= 25000 ? 0 : 999;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    clearCart();
    setOrderConfirmed(true);
  };

  return (
    <AppLayout>
      <header className="px-5 pt-6 pb-4 flex items-center justify-between">
        <h1 className="font-serif text-[30px] font-semibold text-[#1C1917] tracking-tight">
          Your Bag
        </h1>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-[13px] font-semibold text-[#78716C] hover:text-[#1C1917]"
          >
            Clear
          </button>
        )}
      </header>

      {cart.length === 0 ? (
        <div className="px-8 py-24 flex flex-col items-center text-center gap-3">
          <div className="w-16 h-16 rounded-full bg-white border border-[#EAE4DC] flex items-center justify-center mb-1">
            <ShoppingBag size={28} className="text-[#6E6A64]" />
          </div>
          <h2 className="text-[19px] font-bold text-[#1A1A1A]">
            Your bag is empty
          </h2>
          <p className="text-[14px] text-[#6E6A64] leading-relaxed">
            Explore our handcrafted furniture pieces to furnish your space.
          </p>
          <Link
            to="/products"
            className="mt-2 bg-[#1A1A1A] text-white text-[14px] font-semibold px-6 py-3 rounded-full"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="px-5 space-y-4">
          {/* Bag Items */}
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.finish}`}
                className="bg-white rounded-2xl border border-[#EAE4DC] p-3 flex gap-3 shadow-[0_4px_16px_rgba(26,26,26,0.04)]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover bg-[#F3EFEA] shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold text-[#1A1A1A] truncate">
                        {item.name}
                      </h3>
                      <p className="text-[12px] text-[#6E6A64] mt-0.5">
                        {item.finish}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.finish)}
                      aria-label="Remove item"
                      className="text-[#9E9890] hover:text-[#1A1A1A] p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[15px] font-bold text-[#1A1A1A]">
                      {formatPrice(item.price * item.quantity)}
                    </span>

                    <div className="flex items-center bg-[#F3EFEA] rounded-full h-8 px-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.finish, -1)}
                        aria-label="Decrease quantity"
                        className="w-6 h-6 flex items-center justify-center text-[#1A1A1A]"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-5 text-center text-[13px] font-bold text-[#1A1A1A]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.finish, 1)}
                        aria-label="Increase quantity"
                        className="w-6 h-6 flex items-center justify-center text-[#1A1A1A]"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Card */}
          <div className="bg-white rounded-2xl border border-[#EAE4DC] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#6E6A64]">Subtotal</span>
              <span className="font-semibold text-[#1A1A1A]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#6E6A64]">White-glove delivery</span>
              <span
                className={`font-semibold ${
                  deliveryFee === 0 ? 'text-[#1E7B3A]' : 'text-[#1A1A1A]'
                }`}
              >
                {deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}
              </span>
            </div>
            <div className="h-px bg-[#EAE4DC] my-1" />
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-bold text-[#1A1A1A]">Total</span>
              <span className="text-[18px] font-bold text-[#1A1A1A]">
                {formatPrice(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-12 mt-2 rounded-full bg-[#1A1A1A] text-white text-[15px] font-semibold flex items-center justify-center gap-2 active:scale-[0.99] transition-transform"
            >
              <span>Place Order</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {orderConfirmed && (
        <div className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-5">
          <div className="w-full max-w-[360px] bg-white rounded-3xl p-6 text-center flex flex-col items-center gap-3 shadow-2xl">
            <div className="w-14 h-14 rounded-full bg-[#1E7B3A] text-white flex items-center justify-center">
              <Check size={26} />
            </div>
            <h2 className="text-[20px] font-bold text-[#1A1A1A]">
              Order Confirmed
            </h2>
            <p className="text-[14px] text-[#6E6A64] leading-relaxed">
              Thank you for shopping with Woodmart. Your furniture will be
              prepared for white-glove delivery within 3–5 business days.
            </p>
            <button
              type="button"
              onClick={() => {
                setOrderConfirmed(false);
                navigate('/home');
              }}
              className="w-full h-11 mt-1 rounded-full bg-[#1A1A1A] text-white text-[14px] font-semibold"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
