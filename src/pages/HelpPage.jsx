import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDownIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  ClockIcon,
  MapPinIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { faqs } from '../data/mockData';
import toast from 'react-hot-toast';

const HelpPage = () => {
  const [activeSection, setActiveSection] = useState('faq');
  const [openFaq, setOpenFaq] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sections = [
    {
      id: 'faq',
      title: 'سوالات متداول',
      icon: QuestionMarkCircleIcon,
      description: 'پاسخ سوالات رایج کاربران'
    },
    {
      id: 'contact',
      title: 'تماس با ما',
      icon: PhoneIcon,
      description: 'راه‌های ارتباط با پشتیبانی'
    },
    {
      id: 'guides',
      title: 'راهنمای استفاده',
      icon: DocumentTextIcon,
      description: 'آموزش استفاده از سایت'
    },
    {
      id: 'live-chat',
      title: 'چت آنلاین',
      icon: ChatBubbleLeftRightIcon,
      description: 'گفتگو با پشتیبانی'
    }
  ];

  const contactMethods = [
    {
      title: 'تماس تلفنی',
      icon: PhoneIcon,
      value: '۰۲۱-۹۱۰۰۰۴۵۶',
      description: 'پاسخگویی ۲۴ ساعته',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'ایمیل',
      icon: EnvelopeIcon,
      value: 'support@pharmacy-online.ir',
      description: 'پاسخ در کمتر از ۲۴ ساعت',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'آدرس دفتر',
      icon: MapPinIcon,
      value: 'تهران، خیابان آزادی، پلاک ۱۲۳',
      description: 'ساعت کاری: ۸ تا ۲۰',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const guides = [
    {
      title: 'نحوه ثبت سفارش',
      description: 'راهنمای کامل برای ثبت اولین سفارش',
      duration: '۵ دقیقه',
      steps: ['انتخاب محصول', 'اضافه کردن به سبد', 'تکمیل اطلاعات', 'پرداخت']
    },
    {
      title: 'آپلود نسخه پزشک',
      description: 'چگونه نسخه پزشک خود را آپلود کنیم',
      duration: '۲ دقیقه',
      steps: ['انتخاب محصول', 'کلیک روی آپلود نسخه', 'انتخاب فایل', 'ارسال']
    },
    {
      title: 'پیگیری سفارش',
      description: 'نحوه پیگیری وضعیت سفارش',
      duration: '۱ دقیقه',
      steps: ['ورود به حساب', 'رفتن به سفارشات', 'مشاهده جزئیات']
    },
    {
      title: 'مرجوعی کالا',
      description: 'شرایط و نحوه مرجوعی محصولات',
      duration: '۳ دقیقه',
      steps: ['تماس با پشتیبانی', 'ارسال درخواست', 'بازگشت کالا', 'بازپرداخت']
    }
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast.success('پیام شما با موفقیت ارسال شد. پشتیبانی به زودی پاسخ خواهد داد.', {
        duration: 4000
      });

      setContactForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        category: 'general'
      });
    } catch (error) {
      toast.error('خطایی در ارسال پیام رخ داد');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-4">مرکز راهنمایی و پشتیبانی</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          برای هر سوال یا مشکلی که دارید، ما در کنار شما هستیم. راهنما، پاسخ سوالات و راه‌های تماس را در اینجا بیابید.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden sticky top-24">
            <nav className="p-2">
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl text-right transition-all hover:bg-gray-50 ${
                    activeSection === section.id
                      ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600'
                      : 'text-gray-700'
                  }`}
                >
                  <section.icon className="w-5 h-5 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-medium">{section.title}</div>
                    <div className="text-xs text-gray-500 line-clamp-1">
                      {section.description}
                    </div>
                  </div>
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* FAQ Section */}
              {activeSection === 'faq' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">سوالات متداول</h2>
                    <p className="text-gray-600 mb-8">
                      پاسخ رایج‌ترین سوالات کاربران را در اینجا مشاهده کنید
                    </p>

                    <div className="space-y-4">
                      {faqs.map((faq, index) => (
                        <motion.div
                          key={faq.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border border-gray-200 rounded-xl overflow-hidden"
                        >
                          <button
                            onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                            className="w-full flex items-center justify-between p-6 text-right hover:bg-gray-50 transition-colors"
                          >
                            <span className="font-medium text-gray-800">{faq.question}</span>
                            <motion.div
                              animate={{ rotate: openFaq === faq.id ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                            </motion.div>
                          </button>
                          
                          <AnimatePresence>
                            {openFaq === faq.id && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                                  {faq.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Section */}
              {activeSection === 'contact' && (
                <div className="space-y-8">
                  {/* Contact Methods */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {contactMethods.map((method, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`${method.bgColor} rounded-2xl p-6 text-center hover:shadow-lg transition-all`}
                      >
                        <div className={`w-16 h-16 ${method.color} bg-white rounded-full flex items-center justify-center mx-auto mb-4`}>
                          <method.icon className="w-8 h-8" />
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-2">{method.title}</h3>
                        <p className={`${method.color} font-medium mb-2`}>{method.value}</p>
                        <p className="text-gray-600 text-sm">{method.description}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Contact Form */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">ارسال پیام</h2>
                    
                    <form onSubmit={handleContactSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            نام و نام خانوادگی
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={contactForm.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-400"
                            placeholder="نام خود را وارد کنید"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            ایمیل
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={contactForm.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-400 ltr"
                            placeholder="example@email.com"
                            dir="ltr"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            شماره تلفن
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={contactForm.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-400 ltr"
                            placeholder="09123456789"
                            dir="ltr"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            دسته‌بندی
                          </label>
                          <select
                            name="category"
                            value={contactForm.category}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-400"
                          >
                            <option value="general">عمومی</option>
                            <option value="order">مشکل سفارش</option>
                            <option value="payment">مشکل پرداخت</option>
                            <option value="delivery">مشکل تحویل</option>
                            <option value="product">مشکل محصول</option>
                            <option value="suggestion">پیشنهاد</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          موضوع
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={contactForm.subject}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-400"
                          placeholder="موضوع پیام خود را وارد کنید"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          پیام
                        </label>
                        <textarea
                          name="message"
                          value={contactForm.message}
                          onChange={handleInputChange}
                          required
                          rows="5"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-400 resize-none"
                          placeholder="پیام خود را به تفصیل بنویسید..."
                        />
                      </div>

                      <motion.button
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 rounded-xl font-semibold transition-all ${
                          isSubmitting
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl'
                        }`}
                      >
                        {isSubmitting ? (
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                            در حال ارسال...
                          </div>
                        ) : (
                          'ارسال پیام'
                        )}
                      </motion.button>
                    </form>
                  </div>
                </div>
              )}

              {/* Guides Section */}
              {activeSection === 'guides' && (
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">راهنمای استفاده</h2>
                  <p className="text-gray-600 mb-8">
                    آموزش‌های گام به گام برای استفاده بهتر از سایت
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {guides.map((guide, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <DocumentTextIcon className="w-6 h-6 text-primary-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">{guide.title}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <ClockIcon className="w-4 h-4" />
                              <span>{guide.duration}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-600 mb-4">{guide.description}</p>

                        <div className="space-y-2">
                          <h4 className="font-medium text-gray-800 text-sm">مراحل:</h4>
                          <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1">
                            {guide.steps.map((step, i) => (
                              <li key={i}>{step}</li>
                            ))}
                          </ol>
                        </div>

                        <button className="mt-4 w-full py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors font-medium">
                          مشاهده راهنما
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Live Chat Section */}
              {activeSection === 'live-chat' && (
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <ChatBubbleLeftRightIcon className="w-12 h-12 text-primary-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">چت آنلاین</h2>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      برای دریافت پاسخ سریع سوالات خود، با کارشناسان ما گفتگو کنید
                    </p>

                    <div className="bg-green-50 rounded-xl p-6 mb-8">
                      <div className="flex items-center justify-center gap-2 text-green-700 mb-2">
                        <CheckCircleIcon className="w-5 h-5" />
                        <span className="font-medium">پشتیبانی آنلاین</span>
                      </div>
                      <p className="text-green-600 text-sm">
                        کارشناسان ما آماده پاسخگویی هستند
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
                    >
                      شروع گفتگو
                    </motion.button>

                    <div className="mt-8 text-sm text-gray-500">
                      <p>ساعات پاسخگویی: شنبه تا پنج‌شنبه، ۸ صبح تا ۲۰</p>
                      <p>زمان متوسط پاسخ: کمتر از ۲ دقیقه</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default HelpPage;