import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  MARKET_PRODUCTS,
  MARKET_SERVICES,
  SAMPLE_QUOTES,
  USER_TYPES,
} from '../data/marketplace';

const AppContext = createContext(null);
const STORAGE_KEY = 'woodmart_demo_v1';

const DEFAULT_REQUIREMENTS = [
  {
    id: 101,
    item: 'Burma Teak Sawn Timber',
    quantity: '100',
    unit: 'cft',
    woodType: 'Teak',
    useCase: 'Furniture Making',
    city: 'Mumbai',
    buyer: 'Rajesh Patel',
    details: 'Seasoned A-grade planks, 8ft length.',
    createdAt: 'Today, 10:15 AM',
  },
  {
    id: 102,
    item: 'Marine BWP Plywood 18mm',
    quantity: '40',
    unit: 'sheets',
    woodType: 'Plywood / MDF',
    useCase: 'Interior & Modular Work',
    city: 'Pune',
    buyer: 'Karan Interiors',
    details: 'IS:710 calibrated sheets needed.',
    createdAt: 'Yesterday',
  },
];

const DEFAULT_QUOTES = SAMPLE_QUOTES.map((q) => ({
  ...q,
  requirementId: 101,
  accepted: false,
}));

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const saved = useMemo(() => loadSavedState(), []);

  const [products, setProducts] = useState(
    saved?.products || MARKET_PRODUCTS
  );
  const [services, setServices] = useState(
    saved?.services || MARKET_SERVICES
  );
  const [requirements, setRequirements] = useState(
    saved?.requirements || DEFAULT_REQUIREMENTS
  );
  const [quotes, setQuotes] = useState(saved?.quotes || DEFAULT_QUOTES);
  const [wishlist, setWishlist] = useState(saved?.wishlist || [1]);

  const [buyerProfile, setBuyerProfile] = useState(
    saved?.buyerProfile || {
      name: 'Rajesh Patel',
      city: 'Mumbai',
      phone: '+91 98200 11223',
      userType: USER_TYPES[1],
    }
  );

  const [sellerProfile, setSellerProfile] = useState(
    saved?.sellerProfile || {
      businessName: 'Mahalaxmi Timber Mart',
      city: 'Mumbai',
      phone: '+91 98201 44510',
      userType: USER_TYPES[1],
      registered: true,
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          products,
          services,
          requirements,
          quotes,
          wishlist,
          buyerProfile,
          sellerProfile,
        })
      );
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [
    products,
    services,
    requirements,
    quotes,
    wishlist,
    buyerProfile,
    sellerProfile,
  ]);

  const addRequirement = (req) => {
    const newReq = {
      id: Date.now(),
      ...req,
      buyer: buyerProfile.name || 'Buyer',
      createdAt: 'Just now',
    };
    setRequirements((prev) => [newReq, ...prev]);
    return newReq;
  };

  const sendQuote = ({ requirementId, price, delivery }) => {
    const newQuote = {
      id: Date.now(),
      requirementId,
      seller: sellerProfile.businessName || 'Wood Mart Supplier',
      city: sellerProfile.city || 'Mumbai',
      price,
      rating: 4.8,
      delivery: delivery || '3–5 Days',
      accepted: false,
    };
    setQuotes((prev) => [newQuote, ...prev]);
    return newQuote;
  };

  const acceptQuote = (quoteId) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, accepted: true } : q))
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addListing = ({ type, name, price, category, categoryLabel, city }) => {
    if (type === 'Product') {
      const newProduct = {
        id: Date.now(),
        name,
        category: category || 'sawn-wood',
        categoryLabel: categoryLabel || 'Sawn Wood & Timber',
        price,
        city: city || sellerProfile.city || 'Mumbai',
        rating: 4.8,
        reviews: 1,
        seller: sellerProfile.businessName || 'Wood Mart Seller',
        phone: sellerProfile.phone || '+91 98201 44510',
        image:
          'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=700',
        description: `Supplied by ${sellerProfile.businessName} in ${
          city || sellerProfile.city
        }.`,
        specs: [
          { label: 'Category', value: categoryLabel || 'Timber' },
          { label: 'City', value: city || sellerProfile.city || 'Mumbai' },
          { label: 'Supplier', value: sellerProfile.businessName },
        ],
      };
      setProducts((prev) => [newProduct, ...prev]);
      return newProduct;
    }

    const newService = {
      id: Date.now(),
      name,
      category: category || 'logging',
      categoryLabel: categoryLabel || 'Logging & Cutting',
      provider: sellerProfile.businessName || 'Wood Mart Provider',
      city: city || sellerProfile.city || 'Mumbai',
      price,
      rating: 4.8,
      reviews: 1,
      experience: '5+ Years',
      phone: sellerProfile.phone || '+91 98201 44510',
      image:
        'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700',
      description: `Professional wood service offered by ${sellerProfile.businessName}.`,
    };
    setServices((prev) => [newService, ...prev]);
    return newService;
  };

  return (
    <AppContext.Provider
      value={{
        products,
        services,
        requirements,
        quotes,
        wishlist,
        buyerProfile,
        sellerProfile,
        setBuyerProfile,
        setSellerProfile,
        addRequirement,
        sendQuote,
        acceptQuote,
        toggleWishlist,
        addListing,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}

export const formatPrice = (amount) =>
  `₹${Number(amount).toLocaleString('en-IN')}`;
