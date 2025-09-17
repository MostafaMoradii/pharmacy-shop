import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrashIcon,
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
  ArrowRightIcon,
  TagIcon,
  TruckIcon,
  ShieldCheckIcon,
  GiftIcon
} from '@heroicons/react/24/outline';
import useStore from '../store/useStore';
import toast from 'react-hot-toast';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, removeFromCart, updateQuantity, clearCart } = useStore();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const deliveryFee = cartTotal >= 100000 ? 0 : 15000;
  const finalTotal = cartTotal + deliveryFee - discount;

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
    toast.success('محصول از سبد خرید حذف شد', {
      duration: 2000,
      position: 'bottom-center'
    });
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      toast.error('لطفاً کد تخفیف را وارد کنید');
      return;
    }

    setIsApplyingPromo(true);

    // Simulate API call
    setTimeout(() => {
      const validCodes = {
        'WELCOME10': 10000,
        'SAVE20': 20000,
        'NEWUSER': 15000,
        'PHARMACY50': 50000
      };

      if (validCodes[promoCode.toUpperCase()]) {
        const discountAmount = validCodes[promoCode.toUpperCase()];
        setDiscount(discountAmount);
        toast.success(`کد تخفیف اعمال شد! ${discountAmount.toLocaleString()} تومان تخفیف`, {
          duration: 3000,
          icon: '🎉'
        });
      } else {
        toast.error('کد تخفیف نامعتبر است');
      }
      
      setIsApplyingPromo(false);
    }, 1500);
  };

  const handleClearCart = () => {
    if (window.confirm('آیا از پاک کردن تمام محصولات مطمئن هستید؟')) {
      clearCart();
      toast.success('سبد خرید پاک شد');
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('سبد خرید شما خالی است');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto"
        >
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCartIcon className="w-16 h-16 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            سبد خرید شما خالی است
          </h2>
          <p className="text-gray-600 mb-8">
            برای شروع خرید، محصولات مورد نظر خود را به سبد اضافه کنید
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors"
          >
            <ArrowRightIcon className="w-5 h-5" />
            مشاهده محصولات
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">سبد خرید</h1>
        <p className="text-gray-600 persian-numbers">
          {cartItems.length} محصول در سبد خرید شما
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">محصولات</h2>
            <button
              onClick={handleClearCart}
              className="text-red-600 hover:text-red-700 text-sm font-medium"
            >
              پاک کردن همه
            </button>
          </div>

          <AnimatePresence>
            {cartItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50, height: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-6">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-xl hover:scale-105 transition-transform"
                      />
                    </Link>
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      className="block font-semibold text-gray-800 hover:text-primary-600 transition-colors line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <p className="text-gray-600 text-sm mt-1">{item.brand}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="font-bold text-lg text-gray-900 persian-numbers">
                        {item.price.toLocaleString()} ت
                      </span>
                      {item.originalPrice > item.price && (
                        <span className="text-sm text-gray-500 line-through persian-numbers">
                          {item.originalPrice.toLocaleString()} ت
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2 persian-numbers font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                        disabled={item.quantity >= (item.stockCount || 99)}
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="mt-4 text-left">
                  <span className="text-gray-600">جمع جزء: </span>
                  <span className="font-bold text-lg text-primary-600 persian-numbers">
                    {(item.price * item.quantity).toLocaleString()} تومان
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Continue Shopping */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-6"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              <ArrowRightIcon className="w-5 h-5" />
              ادامه خرید
            </Link>
          </motion.div>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
            <h3 className="text-xl font-bold text-gray-800 mb-6">خلاصه سفارش</h3>

            {/* Promo Code */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                کد تخفیف
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="کد تخفیف را وارد کنید"
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleApplyPromo}
                  disabled={isApplyingPromo}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {isApplyingPromo ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <TagIcon className="w-4 h-4" />
                  )}
                  اعمال
                </motion.button>
              </div>
              {discount > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 p-3 bg-green-50 rounded-lg flex items-center gap-2"
                >
                  <GiftIcon className="w-5 h-5 text-green-600" />
                  <span className="text-green-700 text-sm persian-numbers">
                    تخفیف {discount.toLocaleString()} تومان اعمال شد
                  </span>
                </motion.div>
              )}
            </div>

            {/* Order Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">جمع کل:</span>
                <span className="persian-numbers font-medium">
                  {cartTotal.toLocaleString()} تومان
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>تخفیف:</span>
                  <span className="persian-numbers">
                    -{discount.toLocaleString()} تومان
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-600">هزینه ارسال:</span>
                <span className="persian-numbers">
                  {deliveryFee === 0 ? (
                    <span className="text-green-600 font-medium">رایگان</span>
                  ) : (
                    `${deliveryFee.toLocaleString()} تومان`
                  )}
                </span>
              </div>

              <hr className="my-3" />

              <div className="flex justify-between text-lg font-bold">
                <span>مبلغ نهایی:</span>
                <span className="text-primary-600 persian-numbers">
                  {finalTotal.toLocaleString()} تومان
                </span>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex items-center gap-2 text-green-600">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>تضمین اصالت محصول</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <TruckIcon className="w-4 h-4" />
                <span>تحویل سریع و امن</span>
              </div>
              {cartTotal >= 100000 && (
                <div className="flex items-center gap-2 text-orange-600">
                  <GiftIcon className="w-4 h-4" />
                  <span>ارسال رایگان</span>
                </div>
              )}
            </div>

            {/* Checkout Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCheckout}
              className="w-full py-4 bg-gradient-primary text-white rounded-xl font-bold text-lg hover:shadow-lg transition-all"
            >
              ادامه فرآیند خرید
            </motion.button>

            {/* Free Delivery Notice */}
            {cartTotal < 100000 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 p-3 bg-blue-50 rounded-lg text-center"
              >
                <p className="text-blue-700 text-sm persian-numbers">
                  برای ارسال رایگان {(100000 - cartTotal).toLocaleString()} تومان بیشتر خرید کنید
                </p>
              </motion.div>
            )}

            {/* Popular Suggestion */}
            <div className="mt-6 p-4 bg-gray-50 rounded-xl">
              <h4 className="font-medium text-gray-800 mb-2">پیشنهاد ویژه</h4>
              <p className="text-sm text-gray-600 mb-3">
                بیش از ۹۰٪ مشتریان این محصول را همراه سفارش خود خریداری می‌کنند
              </p>
              <Link
                to="/products?featured=true"
                className="text-primary-600 text-sm font-medium hover:text-primary-700"
              >
                مشاهده محصولات پیشنهادی
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CartPage;