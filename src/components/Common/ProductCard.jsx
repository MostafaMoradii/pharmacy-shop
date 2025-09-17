import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShoppingCartIcon,
  HeartIcon,
  StarIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import useStore from '../../store/useStore';
import toast from 'react-hot-toast';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useStore();
  const [isFavorited, setIsFavorited] = React.useState(false);
  const [isImageLoaded, setIsImageLoaded] = React.useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success('محصول به سبد خرید اضافه شد', {
      duration: 2000,
      position: 'bottom-center',
    });
  };

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast.success(
      isFavorited ? 'از لیست علاقه‌مندی‌ها حذف شد' : 'به لیست علاقه‌مندی‌ها اضافه شد',
      { duration: 1500, position: 'bottom-center' }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover-lift"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <div className="relative w-full h-full">
            {!isImageLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse" />
            )}
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                isImageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setIsImageLoaded(true)}
            />
          </div>
        </Link>

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.discount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium persian-numbers"
            >
              {product.discount}% تخفیف
            </motion.div>
          )}
          {product.isPopular && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium"
            >
              محبوب
            </motion.div>
          )}
          {!product.inStock && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-500 text-white text-xs px-2 py-1 rounded-full font-medium"
            >
              ناموجود
            </motion.div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleFavorite}
            className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
          >
            {isFavorited ? (
              <HeartIconSolid className="w-5 h-5 text-red-500" />
            ) : (
              <HeartIcon className="w-5 h-5 text-gray-600" />
            )}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
          >
            <EyeIcon className="w-5 h-5 text-gray-600" />
          </motion.button>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category & Brand */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="bg-gray-100 px-2 py-1 rounded-full">{product.category}</span>
          <span>{product.brand}</span>
        </div>

        {/* Title */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-800 line-clamp-2 hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 persian-numbers">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-gray-900 persian-numbers">
                {product.price.toLocaleString()} ت
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-gray-500 line-through persian-numbers">
                  {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {product.stockCount <= 5 && product.inStock && (
              <p className="text-xs text-orange-600 persian-numbers">
                تنها {product.stockCount} عدد باقی مانده
              </p>
            )}
          </div>

          {/* Add to Cart */}
          <motion.button
            whileHover={{ scale: product.inStock ? 1.05 : 1 }}
            whileTap={{ scale: product.inStock ? 0.95 : 1 }}
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              product.inStock
                ? 'bg-primary-600 hover:bg-primary-700 text-white hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <ShoppingCartIcon className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;