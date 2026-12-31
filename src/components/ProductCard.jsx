import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Button from './Button';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-sm overflow-hidden group"
    >
      <div className="relative overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-secondary text-white text-xs px-3 py-1 rounded-sm">
            NEW
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute top-3 right-3 bg-secondary text-white text-xs px-3 py-1 rounded-sm">
            SALE
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-heading text-lg text-primary mb-2">{product.name}</h3>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-secondary font-semibold">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-border line-through text-sm">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-accent text-sm">
            <span>★</span>
            <span>{product.rating}</span>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          className="w-full"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
