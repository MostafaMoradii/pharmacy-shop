import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  StarIcon,
  HeartIcon,
  ShareIcon,
  ShoppingCartIcon,
  TruckIcon,
  ShieldCheckIcon,
  ClockIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import ProductCard from '../components/Common/ProductCard';
import LoadingSpinner, { PageLoader } from '../components/Common/LoadingSpinner';
import { products, vendors, reviews } from '../data/mockData';
import useStore from '../store/useStore';
import toast from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useStore();
  
  const [product, setProduct] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [isLoading, setIsLoading] = useState(true);
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        const foundProduct = products.find(p => p.id === parseInt(id));
        const foundVendor = vendors.find(v => v.id === foundProduct?.vendorId);
        
        if (!foundProduct) {
          navigate('/products');
          return;
        }
        
        setProduct(foundProduct);
        setVendor(foundVendor);
        setIsLoading(false);
      }, 1000);
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    
    addToCart(product, quantity);
    toast.success(`${quantity} عدد ${product.name} به سبد خرید اضافه شد`, {
      duration: 3000,
      position: 'bottom-center',
    });
  };

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast.success(
      isFavorited ? 'از لیست علاقه‌مندی‌ها حذف شد' : 'به لیست علاقه‌مندی‌ها اضافه شد',
      { duration: 2000, position: 'bottom-center' }
    );
  };

  const nextImage = () => {
    if (product?.images) {
      setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    }
  };

  const prevImage = () => {
    if (product?.images) {
      setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  const relatedProducts = products.filter(p => 
    p.category === product?.category && p.id !== product?.id
  ).slice(0, 4);

  const productReviews = reviews.filter(r => r.productId === parseInt(id));

  if (isLoading) {
    return <PageLoader />;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800">محصول یافت نشد</h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center gap-2 text-sm text-gray-600">
          <li>
            <button onClick={() => navigate('/')} className="hover:text-primary-600">
              خانه
            </button>
          </li>
          <li><ChevronLeftIcon className="w-4 h-4" /></li>
          <li>
            <button onClick={() => navigate('/products')} className="hover:text-primary-600">
              محصولات
            </button>
          </li>
          <li><ChevronLeftIcon className="w-4 h-4" /></li>
          <li className="text-primary-600">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          {/* Main Image */}
          <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={product.images?.[currentImageIndex] || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onLoad={() => setImageLoading(false)}
              />
            </AnimatePresence>
            
            {imageLoading && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse" />
            )}

            {/* Navigation Arrows */}
            {product.images?.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                >
                  <ChevronRightIcon className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                >
                  <ChevronLeftIcon className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Badges */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {product.discount > 0 && (
                <div className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium persian-numbers">
                  {product.discount}% تخفیف
                </div>
              )}
              {product.isPopular && (
                <div className="bg-orange-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                  محبوب
                </div>
              )}
              {!product.inStock && (
                <div className="bg-gray-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                  ناموجود
                </div>
              )}
            </div>
          </div>

          {/* Thumbnail Images */}
          {product.images?.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex
                      ? 'border-primary-500 opacity-100'
                      : 'border-gray-200 opacity-60 hover:opacity-80'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                {product.category}
              </span>
              <span className="text-sm text-gray-600">{product.brand}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.genericName}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600 persian-numbers">
                {product.rating} ({product.reviewCount} نظر)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="p-6 bg-gray-50 rounded-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-gray-900 persian-numbers">
                    {product.price.toLocaleString()} تومان
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-lg text-gray-500 line-through persian-numbers">
                      {product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                {product.discount > 0 && (
                  <p className="text-sm text-green-600 persian-numbers">
                    شما {(product.originalPrice - product.price).toLocaleString()} تومان صرفه‌جویی می‌کنید
                  </p>
                )}
              </div>
            </div>

            {/* Stock Status */}
            {product.inStock ? (
              <div className="flex items-center gap-2 text-green-600 mb-4">
                <CheckCircleIcon className="w-5 h-5" />
                <span>موجود در انبار</span>
                {product.stockCount <= 5 && (
                  <span className="text-orange-600 persian-numbers">
                    (تنها {product.stockCount} عدد)
                  </span>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-600 mb-4">
                <ExclamationTriangleIcon className="w-5 h-5" />
                <span>ناموجود</span>
              </div>
            )}

            {/* Quantity Selector */}
            {product.inStock && (
              <div className="flex items-center gap-4 mb-6">
                <span className="text-gray-700">تعداد:</span>
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <MinusIcon className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 persian-numbers">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: product.inStock ? 1.02 : 1 }}
                whileTap={{ scale: product.inStock ? 0.98 : 1 }}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold transition-all ${
                  product.inStock
                    ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingCartIcon className="w-5 h-5" />
                {product.inStock ? 'افزودن به سبد' : 'ناموجود'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleFavorite}
                className="w-12 h-12 flex items-center justify-center rounded-xl border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all"
              >
                {isFavorited ? (
                  <HeartIconSolid className="w-6 h-6 text-red-500" />
                ) : (
                  <HeartIcon className="w-6 h-6 text-gray-600" />
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 flex items-center justify-center rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
              >
                <ShareIcon className="w-6 h-6 text-gray-600" />
              </motion.button>
            </div>
          </div>

          {/* Vendor Info */}
          {vendor && (
            <div className="p-6 bg-white border border-gray-200 rounded-2xl">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={vendor.logo}
                  alt={vendor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{vendor.name}</h3>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(vendor.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 persian-numbers">
                      ({vendor.reviewCount})
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <TruckIcon className="w-4 h-4" />
                  <span className="persian-numbers">تحویل: {vendor.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <ClockIcon className="w-4 h-4" />
                  <span className="persian-numbers">حداقل سفارش: {vendor.minOrder.toLocaleString()} ت</span>
                </div>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <ShieldCheckIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-green-700 font-medium">تضمین اصالت</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <TruckIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-blue-700 font-medium">ارسال سریع</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <InformationCircleIcon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-purple-700 font-medium">مشاوره رایگان</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Product Details Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-12"
      >
        <div className="flex gap-8 border-b border-gray-200 mb-8">
          {[
            { id: 'description', label: 'توضیحات' },
            { id: 'usage', label: 'نحوه مصرف' },
            { id: 'warnings', label: 'هشدارها' },
            { id: 'reviews', label: `نظرات (${productReviews.length})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
                {product.tags && (
                  <div className="mt-6">
                    <h4 className="font-medium mb-3">برچسب‌ها:</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="space-y-4">
                <div className="p-6 bg-blue-50 rounded-xl">
                  <h4 className="font-medium text-blue-800 mb-2">نحوه مصرف:</h4>
                  <p className="text-blue-700">{product.usage}</p>
                </div>
                {product.sideEffects?.length > 0 && (
                  <div className="p-6 bg-yellow-50 rounded-xl">
                    <h4 className="font-medium text-yellow-800 mb-2">عوارض جانبی احتمالی:</h4>
                    <ul className="list-disc list-inside text-yellow-700 space-y-1">
                      {product.sideEffects.map((effect, index) => (
                        <li key={index}>{effect}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'warnings' && (
              <div className="space-y-4">
                {product.warnings?.length > 0 && (
                  <div className="p-6 bg-red-50 rounded-xl border border-red-200">
                    <h4 className="font-medium text-red-800 mb-3 flex items-center gap-2">
                      <ExclamationTriangleIcon className="w-5 h-5" />
                      هشدارهای مهم:
                    </h4>
                    <ul className="list-disc list-inside text-red-700 space-y-2">
                      {product.warnings.map((warning, index) => (
                        <li key={index}>{warning}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.isPrescriptionRequired && (
                  <div className="p-6 bg-orange-50 rounded-xl border border-orange-200">
                    <h4 className="font-medium text-orange-800 mb-2">نیاز به نسخه پزشک</h4>
                    <p className="text-orange-700">
                      این دارو نیاز به نسخه پزشک دارد. لطفاً تصویر نسخه خود را هنگام سفارش آپلود کنید.
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {productReviews.length > 0 ? (
                  productReviews.map(review => (
                    <div key={review.id} className="p-6 bg-white border border-gray-200 rounded-xl">
                      <div className="flex items-start gap-4">
                        <img
                          src={review.userAvatar}
                          alt={review.userName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-medium text-gray-800">{review.userName}</h4>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <StarIcon
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <div className="text-sm text-gray-500 text-left">
                              <div>{review.date}</div>
                              {review.verified && (
                                <div className="text-green-600 text-xs">خرید تایید شده</div>
                              )}
                            </div>
                          </div>
                          <p className="text-gray-700 mb-3">{review.comment}</p>
                          <button className="text-sm text-gray-500 hover:text-gray-700 persian-numbers">
                            مفید ({review.helpful})
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    هنوز نظری برای این محصول ثبت نشده است
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">محصولات مشابه</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct, index) => (
              <ProductCard
                key={relatedProduct.id}
                product={relatedProduct}
                index={index}
              />
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default ProductDetailPage;