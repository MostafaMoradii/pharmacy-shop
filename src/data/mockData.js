export const categories = [
  {
    id: 1,
    name: 'داروهای عمومی',
    icon: '💊',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=200&fit=crop',
    count: 1250
  },
  {
    id: 2,
    name: 'مکمل‌های غذایی',
    icon: '🌿',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop',
    count: 850
  },
  {
    id: 3,
    name: 'محصولات بهداشتی',
    icon: '🧴',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop',
    count: 642
  },
  {
    id: 4,
    name: 'تجهیزات پزشکی',
    icon: '🩺',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop',
    count: 425
  },
  {
    id: 5,
    name: 'محصولات کودک و نوزاد',
    icon: '👶',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop',
    count: 312
  },
  {
    id: 6,
    name: 'داروهای گیاهی',
    icon: '🍃',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop',
    count: 287
  }
];

export const vendors = [
  {
    id: 1,
    name: 'داروخانه فردوسی',
    rating: 4.8,
    reviewCount: 2847,
    logo: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=100&h=100&fit=crop&crop=face',
    banner: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=300&fit=crop',
    address: 'تهران، خیابان فردوسی، پلاک ۱۲۳',
    phone: '021-88776655',
    isVerified: true,
    deliveryTime: '۳۰ دقیقه',
    deliveryFee: 15000,
    minOrder: 50000,
    specialties: ['داروهای عمومی', 'مکمل‌ها', 'محصولات بهداشتی']
  },
  {
    id: 2,
    name: 'داروخانه دکتر احمدی',
    rating: 4.9,
    reviewCount: 1923,
    logo: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=100&fit=crop&crop=face',
    banner: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=300&fit=crop',
    address: 'تهران، میدان تجرish، خیابان کریمخان',
    phone: '021-77665544',
    isVerified: true,
    deliveryTime: '۴۵ دقیقه',
    deliveryFee: 18000,
    minOrder: 75000,
    specialties: ['داروهای تخصصی', 'تجهیزات پزشکی']
  },
  {
    id: 3,
    name: 'داروخانه شبانه‌روزی نور',
    rating: 4.7,
    reviewCount: 3156,
    logo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face',
    banner: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=300&fit=crop',
    address: 'تهران، خیابان ولیعصر، نرسیده به پارک وی',
    phone: '021-99887766',
    isVerified: true,
    deliveryTime: '۲۰ دقیقه',
    deliveryFee: 12000,
    minOrder: 30000,
    specialties: ['خدمات ۲۴ساعته', 'داروهای ضروری', 'محصولات کودک']
  }
];

export const products = [
  {
    id: 1,
    name: 'قرص استامینوفن ۵۰۰ میلی‌گرم',
    genericName: 'Acetaminophen',
    brand: 'داروسازی البرز',
    price: 45000,
    originalPrice: 52000,
    discount: 13,
    rating: 4.6,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=400&fit=crop'
    ],
    category: 'داروهای عمومی',
    vendorId: 1,
    inStock: true,
    stockCount: 25,
    description: 'قرص ضد درد و تب‌بر قوی برای درمان درد و تب. مناسب برای بزرگسالان و کودکان بالای ۶ سال.',
    usage: 'یک قرص هر ۶ ساعت در صورت نیاز',
    sideEffects: ['تهوع خفیف', 'سردرد نادر'],
    warnings: ['عدم مصرف با الکل', 'مشورت با پزشک در صورت بارداری'],
    tags: ['ضد درد', 'تب‌بر', 'عمومی'],
    isPopular: true,
    isPrescriptionRequired: false
  },
  {
    id: 2,
    name: 'کپسول ویتامین D3 ۱۰۰۰ واحد',
    genericName: 'Vitamin D3',
    brand: 'داروسازی کوثر',
    price: 125000,
    originalPrice: 140000,
    discount: 11,
    rating: 4.8,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop'
    ],
    category: 'مکمل‌های غذایی',
    vendorId: 2,
    inStock: true,
    stockCount: 15,
    description: 'مکمل ویتامین D3 طبیعی برای تقویت استخوان‌ها و سیستم ایمنی بدن.',
    usage: 'یک کپسول روزانه با غذا',
    sideEffects: [],
    warnings: ['عدم مصرف بیش از حد مجاز'],
    tags: ['ویتامین', 'مکمل', 'استخوان'],
    isPopular: true,
    isPrescriptionRequired: false
  },
  {
    id: 3,
    name: 'شامپو ضد شوره سر نیزورال',
    genericName: 'Ketoconazole Shampoo',
    brand: 'جانسون',
    price: 89000,
    originalPrice: 95000,
    discount: 6,
    rating: 4.4,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop'
    ],
    category: 'محصولات بهداشتی',
    vendorId: 3,
    inStock: true,
    stockCount: 32,
    description: 'شامپو درمانی ضد قارچ برای درمان شوره و التهابات پوست سر.',
    usage: 'دو بار در هفته استفاده شود',
    sideEffects: ['خشکی مو در برخی افراد'],
    warnings: ['اجتناب از تماس با چشم'],
    tags: ['شامپو', 'ضد قارچ', 'درمانی'],
    isPopular: false,
    isPrescriptionRequired: false
  },
  {
    id: 4,
    name: 'دستگاه فشار سنج دیجیتال',
    genericName: 'Digital Blood Pressure Monitor',
    brand: 'اومرون',
    price: 850000,
    originalPrice: 950000,
    discount: 11,
    rating: 4.9,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop'
    ],
    category: 'تجهیزات پزشکی',
    vendorId: 1,
    inStock: true,
    stockCount: 8,
    description: 'دستگاه دیجیتال اندازه‌گیری فشار خون با دقت بالا و نمایشگر بزرگ.',
    usage: 'طبق دستورالعمل همراه دستگاه',
    sideEffects: [],
    warnings: ['کالیبراسیون منظم دستگاه'],
    tags: ['فشار سنج', 'دیجیتال', 'پزشکی'],
    isPopular: true,
    isPrescriptionRequired: false
  }
];

export const reviews = [
  {
    id: 1,
    productId: 1,
    userId: 1,
    userName: 'احمد رضایی',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    comment: 'داروی بسیار مؤثر و با کیفیت. تحویل سریع و بسته‌بندی مناسب.',
    date: '۱۴۰۳/۰۸/۱۵',
    helpful: 12,
    verified: true
  },
  {
    id: 2,
    productId: 1,
    userId: 2,
    userName: 'فاطمه احمدی',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b232a8f5?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    comment: 'قیمت مناسب و کیفیت خوب. پیشنهاد می‌کنم.',
    date: '۱۴۰۳/۰۸/۱۰',
    helpful: 8,
    verified: true
  }
];

export const orders = [
  {
    id: 1001,
    date: '۱۴۰۳/۰۸/۲۰',
    status: 'تحویل شده',
    total: 245000,
    vendor: 'داروخانه فردوسی',
    vendorLogo: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=60&h=60&fit=crop&crop=face',
    items: [
      {
        id: 1,
        name: 'قرص استامینوفن',
        image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=60&h=60&fit=crop',
        quantity: 2,
        price: 45000
      },
      {
        id: 2,
        name: 'ویتامین D3',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=60&h=60&fit=crop',
        quantity: 1,
        price: 125000
      }
    ],
    deliveryAddress: 'تهران، خیابان آزادی، پلاک ۴۵۶',
    trackingNumber: 'TRK123456789'
  },
  {
    id: 1002,
    date: '۱۴۰۳/۰۸/۱۸',
    status: 'در حال ارسال',
    total: 89000,
    vendor: 'داروخانه نور',
    vendorLogo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=60&h=60&fit=crop&crop=face',
    items: [
      {
        id: 3,
        name: 'شامپو نیزورال',
        image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=60&h=60&fit=crop',
        quantity: 1,
        price: 89000
      }
    ],
    deliveryAddress: 'تهران، خیابان کریمخان، پلاک ۷۸۹',
    trackingNumber: 'TRK987654321'
  }
];

export const heroSlides = [
  {
    id: 1,
    title: 'تحویل رایگان داروهای شما',
    subtitle: 'برای سفارشات بالای ۱۰۰ هزار تومان',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=600&fit=crop',
    cta: 'همین حالا سفارش دهید',
    color: 'blue'
  },
  {
    id: 2,
    title: 'داروخانه‌های معتبر شهر',
    subtitle: 'تنها با داروخانه‌های دارای مجوز همکاری می‌کنیم',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=600&fit=crop',
    cta: 'مشاهده داروخانه‌ها',
    color: 'primary'
  },
  {
    id: 3,
    title: 'مشاوره رایگان داروساز',
    subtitle: '۲۴ ساعته در خدمت شما هستیم',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&h=600&fit=crop',
    cta: 'شروع مشاوره',
    color: 'navy'
  }
];

export const faqs = [
  {
    id: 1,
    question: 'چگونه می‌توانم سفارش دهم؟',
    answer: 'شما می‌توانید از طریق وب‌سایت یا اپلیکیشن موبایل ما محصولات مورد نظرتان را انتخاب کرده و سفارش دهید. پس از انتخاب محصولات، آدرس تحویل را وارد کرده و پرداخت را انجام دهید.'
  },
  {
    id: 2,
    question: 'زمان تحویل سفارش چقدر است؟',
    answer: 'معمولاً سفارشات در کمتر از ۶۰ دقیقه به دست شما می‌رسد. این زمان بسته به موقعیت مکانی شما و داروخانه انتخابی متفاوت است.'
  },
  {
    id: 3,
    question: 'آیا نسخه پزشک لازم است؟',
    answer: 'برای برخی داروها نسخه پزشک الزامی است. این داروها با علامت مخصوص مشخص شده‌اند. شما می‌توانید تصویر نسخه را آپلود کنید.'
  },
  {
    id: 4,
    question: 'هزینه ارسال چقدر است؟',
    answer: 'هزینه ارسال بسته به فاصله و داروخانه انتخابی متفاوت است. برای سفارشات بالای ۱۰۰ هزار تومان، ارسال رایگان است.'
  }
];

export const supportTickets = [
  {
    id: 1,
    subject: 'مشکل در پرداخت',
    status: 'در حال بررسی',
    priority: 'بالا',
    date: '۱۴۰۳/۰۸/۲۰',
    lastResponse: '۱۴۰۳/۰۸/۲۰ - ۱۴:۳۰',
    messages: [
      {
        id: 1,
        from: 'شما',
        message: 'سلام، هنگام پرداخت با مشکل مواجه شدم',
        time: '۱۴۰۳/۰۸/۲۰ - ۱۰:۱۵',
        isUser: true
      },
      {
        id: 2,
        from: 'پشتیبانی',
        message: 'سلام، لطفاً شماره سفارش را ارسال کنید',
        time: '۱۴۰۳/۰۸/۲۰ - ۱۴:۳۰',
        isUser: false,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
      }
    ]
  }
];