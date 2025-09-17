import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlassIcon,
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  HeartIcon,
  BellIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';
import useStore from '../../store/useStore';

const Header = () => {
  const navigate = useNavigate();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const {
    cartItems,
    cartTotal,
    isAuthenticated,
    user,
    searchQuery,
    setSearchQuery,
    isMobileMenuOpen,
    setMobileMenuOpen,
    logout
  } = useStore();

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-navy text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <PhoneIcon className="w-4 h-4" />
                ۰۲۱-۹۱۰۰۰۴۵۶
              </span>
              <span>تحویل رایگان برای سفارشات بالای ۱۰۰ هزار تومان</span>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <Link to="/help" className="hover:text-blue-200 transition-colors">
                راهنما
              </Link>
              <Link to="/support" className="hover:text-blue-200 transition-colors">
                پشتیبانی
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">د</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-navy-900">داروخانه آنلاین</h1>
              <p className="text-sm text-gray-600">مراقب سلامتی شما</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8 relative">
            <form onSubmit={handleSearch} className="relative">
              <motion.div
                animate={{
                  boxShadow: isSearchFocused ? '0 10px 25px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)'
                }}
                className="relative"
              >
                <input
                  type="text"
                  placeholder="جستجوی دارو، مکمل، محصولات بهداشتی..."
                  className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-full focus:border-primary-400 focus:outline-none transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary-600 transition-colors"
                >
                  <MagnifyingGlassIcon className="w-5 h-5" />
                </button>
              </motion.div>
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <BellIcon className="w-6 h-6" />
              <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                ۳
              </span>
            </button>

            {/* Favorites */}
            <button className="relative p-2 text-gray-600 hover:text-red-500 transition-colors">
              <HeartIcon className="w-6 h-6" />
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-primary-50 hover:bg-primary-100 rounded-full px-4 py-2 transition-colors"
              >
                <div className="relative">
                  <ShoppingCartIcon className="w-6 h-6 text-primary-600" />
                  {cartItemsCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center persian-numbers"
                    >
                      {cartItemsCount}
                    </motion.span>
                  )}
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-xs text-gray-600">سبد خرید</div>
                  <div className="text-sm font-semibold text-primary-700 persian-numbers">
                    {cartTotal.toLocaleString()} ت
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                {isAuthenticated && user ? (
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-6 h-6 text-gray-600" />
                )}
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50"
                  >
                    {isAuthenticated ? (
                      <>
                        <Link
                          to="/dashboard"
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          پنل کاربری
                        </Link>
                        <Link
                          to="/orders"
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          سفارشات من
                        </Link>
                        <hr className="my-2" />
                        <button
                          onClick={handleLogout}
                          className="block w-full text-right px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          خروج
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          ورود
                        </Link>
                        <Link
                          to="/register"
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          ثبت‌نام
                        </Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-gray-50 border-t">
        <div className="container mx-auto px-4">
          <div className="hidden md:flex items-center gap-8 py-4">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              صفحه اصلی
            </Link>
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              همه محصولات
            </Link>
            <Link
              to="/categories"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              دسته‌بندی‌ها
            </Link>
            <Link
              to="/vendors"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              داروخانه‌ها
            </Link>
            <Link
              to="/help"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              راهنما
            </Link>
            <Link
              to="/support"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              پشتیبانی
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="py-4 space-y-2">
              <Link
                to="/"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                صفحه اصلی
              </Link>
              <Link
                to="/products"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                همه محصولات
              </Link>
              <Link
                to="/categories"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                دسته‌بندی‌ها
              </Link>
              <Link
                to="/vendors"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                داروخانه‌ها
              </Link>
              <Link
                to="/help"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                راهنما
              </Link>
              <Link
                to="/support"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                پشتیبانی
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;