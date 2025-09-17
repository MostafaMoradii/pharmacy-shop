import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ShoppingCartIcon,
  TruckIcon,
  ShieldCheckIcon,
  PhoneIcon,
  ClockIcon,
  StarIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import ProductCard from '../components/Common/ProductCard';
import { heroSlides, categories, products, vendors } from '../data/mockData';
import useStore from '../store/useStore';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setCurrentPage } = useStore();

  useEffect(() => {
    setCurrentPage('home');
  }, [setCurrentPage]);

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  // Get featured products
  const featuredProducts = products.filter(p => p.isPopular).slice(0, 8);
  const newProducts = products.slice(0, 6);

  const trustBadges = [
    {
      icon: TruckIcon,
      title: 'تحویل رایگان',
      description: 'برای سفارشات بالای ۱۰۰ هزار تومان',
      color: 'text-green-600'
    },
    {
      icon: ShieldCheckIcon,
      title: 'تضمین اصالت',
      description: 'تمام محصولات اصل و معتبر',
      color: 'text-blue-600'
    },
    {
      icon: PhoneIcon,
      title: 'پشتیبانی ۲۴ ساعته',
      description: 'در تمام ساعات شبانه‌روز',
      color: 'text-purple-600'
    },
    {
      icon: ClockIcon,
      title: 'تحویل سریع',
      description: 'حداکثر در ۶۰ دقیقه',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Slider */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden rounded-3xl mx-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-l from-black/50 to-black/30" />
              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-8">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="max-w-2xl text-white"
                  >
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                      {heroSlides[currentSlide].title}
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 opacity-90">
                      {heroSlides[currentSlide].subtitle}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 ${
                        heroSlides[currentSlide].color === 'primary'
                          ? 'bg-primary-600 hover:bg-primary-700'
                          : heroSlides[currentSlide].color === 'blue'
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'bg-navy-600 hover:bg-navy-700'
                      } text-white shadow-xl hover:shadow-2xl`}
                    >
                      {heroSlides[currentSlide].cta}
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
        >
          <ChevronRightIcon className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
        >
          <ChevronLeftIcon className="w-6 h-6 text-white" />
        </button>
      </section>

      {/* Trust Badges */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustBadges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover-lift"
            >
              <div className={`w-16 h-16 mx-auto mb-4 ${badge.color} bg-gray-50 rounded-full flex items-center justify-center`}>
                <badge.icon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{badge.title}</h3>
              <p className="text-sm text-gray-600">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">دسته‌بندی محصولات</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            محصولات بهداشتی، دارویی و مکمل‌های غذایی را در دسته‌بندی‌های مختلف مشاهده کنید
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Link
                to={`/products?category=${category.id}`}
                className="block text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-32 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-primary-600/10 group-hover:bg-primary-600/20 rounded-xl transition-all duration-300" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl">
                    {category.icon}
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 persian-numbers">
                  {category.count} محصول
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">محصولات پیشنهادی</h2>
            <p className="text-gray-600">بهترین و پرفروش‌ترین محصولات</p>
          </motion.div>
          <Link
            to="/products"
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            مشاهده همه
            <ArrowLeftIcon className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* Vendors Showcase */}
      <section className="bg-gradient-to-br from-blue-50 to-primary-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">داروخانه‌های همکار</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              با بهترین و معتبرترین داروخانه‌های شهر همکاری داریم
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {vendors.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/vendor/${vendor.id}`} className="block">
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover-lift">
                    <div className="relative h-40">
                      <img
                        src={vendor.banner}
                        alt={vendor.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 right-4">
                        <img
                          src={vendor.logo}
                          alt={vendor.name}
                          className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                      </div>
                      {vendor.isVerified && (
                        <div className="absolute top-4 right-4">
                          <div className="bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                            تایید شده
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{vendor.name}</h3>
                      
                      <div className="flex items-center gap-1 mb-3">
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
                        </div>
                        <span className="text-gray-600 text-sm persian-numbers">
                          ({vendor.reviewCount})
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm mb-4">{vendor.address}</p>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-green-600 font-medium persian-numbers">
                          تحویل: {vendor.deliveryTime}
                        </span>
                        <span className="text-gray-600 persian-numbers">
                          حداقل: {vendor.minOrder.toLocaleString()} ت
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1 mt-3">
                        {vendor.specialties.slice(0, 2).map((specialty, i) => (
                          <span
                            key={i}
                            className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">جدیدترین محصولات</h2>
            <p className="text-gray-600">آخرین محصولات اضافه شده</p>
          </motion.div>
          <Link
            to="/products?sort=newest"
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            مشاهده همه
            <ArrowLeftIcon className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-navy text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">
              سلامتی خود و خانواده‌تان را به ما بسپارید
            </h2>
            <p className="text-xl mb-8 opacity-90">
              با دانلود اپلیکیشن موبایل، دسترسی آسان‌تر و سریع‌تر به تمام خدمات داشته باشید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-navy-900 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-xl"
              >
                دانلود اپلیکیشن
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-navy-900 transition-all"
              >
                مشاوره رایگان
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;