import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckIcon,
  MapPinIcon,
  CreditCardIcon,
  TruckIcon,
  ClockIcon,
  ShieldCheckIcon,
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  HomeIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import useStore from '../store/useStore';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, isAuthenticated, user, clearCart, addOrder } = useStore();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    // Personal Info
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    
    // Address
    address: '',
    city: 'تهران',
    postalCode: '',
    
    // Delivery
    deliveryTime: 'asap',
    deliveryDate: '',
    specialInstructions: '',
    
    // Payment
    paymentMethod: 'online',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    
    // Prescription
    prescriptionFile: null,
    hasPrescription: false
  });

  const [errors, setErrors] = useState({});

  const steps = [
    {
      id: 'personal',
      title: 'اطلاعات شخصی',
      icon: UserIcon,
      description: 'اطلاعات تماس و هویتی'
    },
    {
      id: 'address',
      title: 'آدرس تحویل',
      icon: MapPinIcon,
      description: 'محل تحویل سفارش'
    },
    {
      id: 'delivery',
      title: 'نحوه تحویل',
      icon: TruckIcon,
      description: 'زمان و روش ارسال'
    },
    {
      id: 'payment',
      title: 'پرداخت',
      icon: CreditCardIcon,
      description: 'روش پرداخت'
    }
  ];

  const deliveryFee = cartTotal >= 100000 ? 0 : 15000;
  const finalTotal = cartTotal + deliveryFee;

  // Check if cart has prescription-required products
  const requiresPrescription = cartItems.some(item => item.isPrescriptionRequired);

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 0: // Personal Info
        if (!formData.name.trim()) newErrors.name = 'نام الزامی است';
        if (!formData.phone.trim()) newErrors.phone = 'شماره تلفن الزامی است';
        else if (!/^09\d{9}$/.test(formData.phone)) newErrors.phone = 'شماره تلفن معتبر نیست';
        if (!formData.email.trim()) newErrors.email = 'ایمیل الزامی است';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'ایمیل معتبر نیست';
        break;
        
      case 1: // Address
        if (!formData.address.trim()) newErrors.address = 'آدرس الزامی است';
        if (!formData.postalCode.trim()) newErrors.postalCode = 'کد پستی الزامی است';
        else if (!/^\d{10}$/.test(formData.postalCode)) newErrors.postalCode = 'کد پستی معتبر نیست';
        break;
        
      case 2: // Delivery
        if (formData.deliveryTime === 'scheduled' && !formData.deliveryDate) {
          newErrors.deliveryDate = 'لطفاً تاریخ تحویل را انتخاب کنید';
        }
        if (requiresPrescription && !formData.hasPrescription && !formData.prescriptionFile) {
          newErrors.prescription = 'برای برخی محصولات نسخه پزشک لازم است';
        }
        break;
        
      case 3: // Payment
        if (formData.paymentMethod === 'card') {
          if (!formData.cardNumber.trim()) newErrors.cardNumber = 'شماره کارت الزامی است';
          else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
            newErrors.cardNumber = 'شماره کارت معتبر نیست';
          }
          if (!formData.expiryMonth) newErrors.expiryMonth = 'ماه انقضا الزامی است';
          if (!formData.expiryYear) newErrors.expiryYear = 'سال انقضا الزامی است';
          if (!formData.cvv.trim()) newErrors.cvv = 'CVV الزامی است';
          else if (!/^\d{3,4}$/.test(formData.cvv)) newErrors.cvv = 'CVV معتبر نیست';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file') {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Create order
      const newOrder = {
        id: Math.floor(Math.random() * 10000) + 1000,
        date: new Date().toLocaleDateString('fa-IR'),
        status: 'در حال پردازش',
        total: finalTotal,
        items: cartItems,
        customer: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email
        },
        delivery: {
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          time: formData.deliveryTime,
          date: formData.deliveryDate,
          instructions: formData.specialInstructions
        },
        payment: {
          method: formData.paymentMethod,
          amount: finalTotal
        }
      };

      addOrder(newOrder);
      clearCart();

      toast.success('سفارش شما با موفقیت ثبت شد!', {
        duration: 4000,
        icon: '🎉'
      });

      navigate('/dashboard', { 
        state: { showOrderSuccess: true, orderId: newOrder.id } 
      });

    } catch (error) {
      toast.error('خطایی در پردازش سفارش رخ داد');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  if (!isAuthenticated) {
    navigate('/login', { state: { from: '/checkout' } });
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">تکمیل سفارش</h1>
        <p className="text-gray-600">مراحل نهایی خرید</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Steps and Form */}
        <div className="lg:col-span-2">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
                      index <= currentStep
                        ? 'bg-primary-600 border-primary-600 text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}
                  >
                    {index < currentStep ? (
                      <CheckIcon className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-16 h-1 mx-4 transition-all ${
                        index < currentStep ? 'bg-primary-600' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex-1 text-center">
                  <h3
                    className={`font-medium ${
                      index <= currentStep ? 'text-primary-600' : 'text-gray-400'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              {/* Personal Info Step */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">اطلاعات شخصی</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نام و نام خانوادگی
                    </label>
                    <div className="relative">
                      <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full pr-10 pl-4 py-3 border-2 rounded-xl transition-all focus:outline-none ${
                          errors.name ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                        }`}
                        placeholder="نام خود را وارد کنید"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      شماره تلفن
                    </label>
                    <div className="relative">
                      <PhoneIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full pr-10 pl-4 py-3 border-2 rounded-xl transition-all focus:outline-none ltr ${
                          errors.phone ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                        }`}
                        placeholder="09123456789"
                        dir="ltr"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ایمیل
                    </label>
                    <div className="relative">
                      <EnvelopeIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full pr-10 pl-4 py-3 border-2 rounded-xl transition-all focus:outline-none ltr ${
                          errors.email ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                        }`}
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Address Step */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">آدرس تحویل</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      شهر
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-400"
                    >
                      <option value="تهران">تهران</option>
                      <option value="اصفهان">اصفهان</option>
                      <option value="مشهد">مشهد</option>
                      <option value="شیراز">شیراز</option>
                      <option value="تبریز">تبریز</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      آدرس کامل
                    </label>
                    <div className="relative">
                      <HomeIcon className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows="3"
                        className={`w-full pr-10 pl-4 py-3 border-2 rounded-xl transition-all focus:outline-none resize-none ${
                          errors.address ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                        }`}
                        placeholder="آدرس کامل محل تحویل را وارد کنید"
                      />
                    </div>
                    {errors.address && (
                      <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      کد پستی
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none ltr persian-numbers ${
                        errors.postalCode ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                      }`}
                      placeholder="1234567890"
                      dir="ltr"
                      maxLength="10"
                    />
                    {errors.postalCode && (
                      <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Delivery Step */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">نحوه تحویل</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      زمان تحویل
                    </label>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 cursor-pointer transition-colors">
                        <input
                          type="radio"
                          name="deliveryTime"
                          value="asap"
                          checked={formData.deliveryTime === 'asap'}
                          onChange={handleInputChange}
                          className="text-primary-600"
                        />
                        <ClockIcon className="w-5 h-5 text-orange-500" />
                        <div>
                          <div className="font-medium">در اسرع وقت</div>
                          <div className="text-sm text-gray-600">تحویل در کمتر از ۶۰ دقیقه</div>
                        </div>
                      </label>
                      
                      <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 cursor-pointer transition-colors">
                        <input
                          type="radio"
                          name="deliveryTime"
                          value="scheduled"
                          checked={formData.deliveryTime === 'scheduled'}
                          onChange={handleInputChange}
                          className="text-primary-600"
                        />
                        <ClockIcon className="w-5 h-5 text-blue-500" />
                        <div>
                          <div className="font-medium">زمان‌بندی شده</div>
                          <div className="text-sm text-gray-600">انتخاب تاریخ و ساعت دلخواه</div>
                        </div>
                      </label>
                    </div>

                    {formData.deliveryTime === 'scheduled' && (
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تاریخ تحویل
                        </label>
                        <input
                          type="date"
                          name="deliveryDate"
                          value={formData.deliveryDate}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none ltr ${
                            errors.deliveryDate ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                          }`}
                        />
                        {errors.deliveryDate && (
                          <p className="text-red-500 text-sm mt-1">{errors.deliveryDate}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {requiresPrescription && (
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
                      <h3 className="font-medium text-orange-800 mb-3">نسخه پزشک</h3>
                      <p className="text-orange-700 text-sm mb-4">
                        برای برخی محصولات نسخه پزشک الزامی است. لطفاً تصویر نسخه را آپلود کنید.
                      </p>
                      
                      <label className="flex items-center gap-3 mb-3">
                        <input
                          type="checkbox"
                          name="hasPrescription"
                          checked={formData.hasPrescription}
                          onChange={(e) => setFormData(prev => ({ ...prev, hasPrescription: e.target.checked }))}
                          className="rounded border-orange-300 text-orange-600"
                        />
                        <span className="text-orange-700">نسخه پزشک دارم</span>
                      </label>

                      {formData.hasPrescription && (
                        <input
                          type="file"
                          name="prescriptionFile"
                          onChange={handleInputChange}
                          accept="image/*,.pdf"
                          className="w-full px-3 py-2 border border-orange-300 rounded-lg"
                        />
                      )}

                      {errors.prescription && (
                        <p className="text-red-500 text-sm mt-2">{errors.prescription}</p>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      توضیحات ویژه (اختیاری)
                    </label>
                    <textarea
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-400 resize-none"
                      placeholder="توضیحات ویژه برای پیک تحویل (طبقه، زنگ، ...)"
                    />
                  </div>
                </div>
              )}

              {/* Payment Step */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">روش پرداخت</h2>
                  
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={formData.paymentMethod === 'online'}
                        onChange={handleInputChange}
                        className="text-primary-600"
                      />
                      <CreditCardIcon className="w-5 h-5 text-green-500" />
                      <div>
                        <div className="font-medium">پرداخت آنلاین</div>
                        <div className="text-sm text-gray-600">پرداخت امن با کارت بانکی</div>
                      </div>
                    </label>
                    
                    <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={formData.paymentMethod === 'cash'}
                        onChange={handleInputChange}
                        className="text-primary-600"
                      />
                      <TruckIcon className="w-5 h-5 text-blue-500" />
                      <div>
                        <div className="font-medium">پرداخت در محل</div>
                        <div className="text-sm text-gray-600">پرداخت نقدی به پیک</div>
                      </div>
                    </label>
                  </div>

                  {formData.paymentMethod === 'card' && (
                    <div className="space-y-4 mt-6 p-4 bg-gray-50 rounded-xl">
                      <h3 className="font-medium text-gray-800">اطلاعات کارت</h3>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          شماره کارت
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none ltr persian-numbers ${
                            errors.cardNumber ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                          }`}
                          placeholder="1234 5678 9012 3456"
                          dir="ltr"
                          maxLength="19"
                        />
                        {errors.cardNumber && (
                          <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            ماه
                          </label>
                          <select
                            name="expiryMonth"
                            value={formData.expiryMonth}
                            onChange={handleInputChange}
                            className={`w-full px-3 py-3 border-2 rounded-xl focus:outline-none ${
                              errors.expiryMonth ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                            }`}
                          >
                            <option value="">ماه</option>
                            {Array.from({ length: 12 }, (_, i) => (
                              <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                {String(i + 1).padStart(2, '0')}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            سال
                          </label>
                          <select
                            name="expiryYear"
                            value={formData.expiryYear}
                            onChange={handleInputChange}
                            className={`w-full px-3 py-3 border-2 rounded-xl focus:outline-none ${
                              errors.expiryYear ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                            }`}
                          >
                            <option value="">سال</option>
                            {Array.from({ length: 10 }, (_, i) => (
                              <option key={i} value={new Date().getFullYear() + i}>
                                {new Date().getFullYear() + i}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            CVV
                          </label>
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            className={`w-full px-3 py-3 border-2 rounded-xl transition-all focus:outline-none ltr persian-numbers ${
                              errors.cvv ? 'border-red-300' : 'border-gray-200 focus:border-primary-400'
                            }`}
                            placeholder="123"
                            dir="ltr"
                            maxLength="4"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="p-4 bg-green-50 rounded-xl">
                    <div className="flex items-center gap-2 text-green-700 mb-2">
                      <ShieldCheckIcon className="w-5 h-5" />
                      <span className="font-medium">پرداخت امن</span>
                    </div>
                    <p className="text-green-600 text-sm">
                      اطلاعات شما با استفاده از رمزنگاری SSL محافظت می‌شود
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                    currentStep === 0
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  <ChevronRightIcon className="w-5 h-5" />
                  مرحله قبل
                </button>

                {currentStep < steps.length - 1 ? (
                  <button
                    onClick={nextStep}
                    className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
                  >
                    مرحله بعد
                    <ChevronLeftIcon className="w-5 h-5" />
                  </button>
                ) : (
                  <motion.button
                    whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                    whileTap={{ scale: isProcessing ? 1 : 0.98 }}
                    onClick={handleSubmit}
                    disabled={isProcessing}
                    className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
                      isProcessing
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        در حال پردازش...
                      </>
                    ) : (
                      <>
                        <CheckIcon className="w-5 h-5" />
                        تکمیل سفارش
                      </>
                    )}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">خلاصه سفارش</h3>

            {/* Items */}
            <div className="space-y-4 mb-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-800 text-sm line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-gray-600 text-xs persian-numbers">
                      {item.quantity} × {item.price.toLocaleString()} ت
                    </p>
                  </div>
                  <span className="font-medium text-gray-800 persian-numbers">
                    {(item.price * item.quantity).toLocaleString()} ت
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">جمع کل:</span>
                <span className="persian-numbers">
                  {cartTotal.toLocaleString()} تومان
                </span>
              </div>
              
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

              <hr />

              <div className="flex justify-between text-lg font-bold">
                <span>مبلغ نهایی:</span>
                <span className="text-primary-600 persian-numbers">
                  {finalTotal.toLocaleString()} تومان
                </span>
              </div>
            </div>

            {/* Security Badge */}
            <div className="mt-6 p-4 bg-green-50 rounded-xl">
              <div className="flex items-center gap-2 text-green-700 mb-2">
                <ShieldCheckIcon className="w-5 h-5" />
                <span className="font-medium text-sm">خرید امن</span>
              </div>
              <p className="text-green-600 text-xs">
                اطلاعات شما محفوظ است
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;