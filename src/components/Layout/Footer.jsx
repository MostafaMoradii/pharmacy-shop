import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold">د</span>
              </div>
              <h3 className="text-xl font-bold">داروخانه آنلاین</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              ارائه‌دهنده خدمات دارویی آنلاین با بیش از ۵ سال تجربه در زمینه سلامت و درمان. 
              ما متعهد به ارائه بهترین محصولات و خدمات به شما هستیم.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                <span className="text-sm font-bold">ت</span>
              </a>
              <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors">
                <span className="text-sm font-bold">ای</span>
              </a>
              <a href="#" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                <span className="text-sm font-bold">و</span>
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-white">دسترسی سریع</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  صفحه اصلی
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  محصولات
                </Link>
              </li>
              <li>
                <Link to="/vendors" className="hover:text-white transition-colors">
                  داروخانه‌ها
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-white transition-colors">
                  راهنما
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-white transition-colors">
                  پشتیبانی
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Customer Service */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-white">خدمات مشتریان</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  پنل کاربری
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition-colors">
                  پیگیری سفارش
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  سبد خرید
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-white transition-colors">
                  مرجوعی
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  حریم خصوصی
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  قوانین و مقررات
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-white">تماس با ما</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-3">
                <PhoneIcon className="w-5 h-5 text-primary-400" />
                <span className="persian-numbers">۰۲۱-۹۱۰۰۰۴۵۶</span>
              </div>
              <div className="flex items-center gap-3">
                <EnvelopeIcon className="w-5 h-5 text-primary-400" />
                <span className="ltr">info@pharmacy-online.ir</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPinIcon className="w-5 h-5 text-primary-400" />
                <span>تهران، خیابان آزادی، پلاک ۱۲۳</span>
              </div>
              <div className="flex items-center gap-3">
                <ClockIcon className="w-5 h-5 text-primary-400" />
                <span>پاسخگویی ۲۴ ساعته</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="font-medium text-white mb-3">خبرنامه</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="ایمیل شما"
                  className="flex-1 px-3 py-2 bg-navy-800 text-white placeholder-gray-400 rounded-lg border border-navy-700 focus:border-primary-400 focus:outline-none"
                />
                <button className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors">
                  عضویت
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="border-t border-navy-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">✓</span>
              </div>
              <span className="text-sm">تضمین اصالت محصول</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">🔒</span>
              </div>
              <span className="text-sm">پرداخت امن</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">⚡</span>
              </div>
              <span className="text-sm">تحویل سریع</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">📞</span>
              </div>
              <span className="text-sm">پشتیبانی ۲۴ ساعته</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-navy-950 border-t border-navy-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © ۱۴۰۳ داروخانه آنلاین. تمام حقوق محفوظ است.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link to="/privacy" className="hover:text-white transition-colors">
                حریم خصوصی
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                قوانین استفاده
              </Link>
              <Link to="/cookie-policy" className="hover:text-white transition-colors">
                سیاست کوکی‌ها
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;