import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { toggleCart } from '../store/cartSlice';
import Button from './Button';

const Header = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const menuItems = [
    { name: 'Living Room', link: '/shop?room=living-room' },
    { name: 'Dining Room', link: '/shop?room=dining-room' },
    { name: 'Bedroom', link: '/shop?room=bedroom' },
    { name: 'Office', link: '/shop?room=office' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="font-heading text-2xl font-bold text-primary">
            Your Brand
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className="text-body text-primary hover:text-secondary transition-colors"
                onMouseEnter={() => setActiveMegaMenu(item.name)}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <button
              className="p-2 text-primary hover:text-secondary transition-colors"
              aria-label="Search"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            <button
              className="p-2 text-primary hover:text-secondary transition-colors relative"
              aria-label="Cart"
              onClick={() => dispatch(toggleCart())}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border"
          >
            <nav className="px-4 py-4 space-y-3">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  className="block text-body text-primary hover:text-secondary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mega Menu */}
      <AnimatePresence>
        {activeMegaMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="hidden md:block absolute left-0 right-0 bg-section border-b border-border"
            onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-4 gap-8">
                <div>
                  <h4 className="font-heading text-primary mb-4">Categories</h4>
                  <ul className="space-y-2">
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Sofas</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Chairs</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Tables</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Storage</Link></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-heading text-primary mb-4">Materials</h4>
                  <ul className="space-y-2">
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Wood</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Fabric</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Leather</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Metal</Link></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-heading text-primary mb-4">Collections</h4>
                  <ul className="space-y-2">
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Modern</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Classic</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Minimal</Link></li>
                    <li><Link to="#" className="text-body text-primary hover:text-secondary">Luxury</Link></li>
                  </ul>
                </div>
                <div>
                  <img
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400"
                    alt="Featured"
                    className="w-full h-32 object-cover rounded-sm"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
