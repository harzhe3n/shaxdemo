/* ============================================================
   SHAX STORE — Main JavaScript
   Handles: i18n, products, categories, cart, auth, reviews,
            search, checkout, animations.

   All data (products, categories, orders, reviews, auth) is
   fetched from the backend API — nothing is hardcoded here.
   ============================================================ */

'use strict';

const API_BASE = '/api';

/* ─── ASSET PATHS ──────────────────────────────────────── */
const PLACEHOLDER_PRODUCT  = 'assets/placeholder-product.png';
const PLACEHOLDER_CATEGORY = 'assets/placeholder-category.png';
const ALL_CATEGORY_ICON    = 'assets/icon-all.png';

/* ─── TRANSLATIONS ─────────────────────────────────────── */
const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    nav_home: 'Home',
    nav_products: 'Products',
    nav_about: 'About',
    nav_contact: 'Contact',
    search_placeholder: 'Search products...',
    cart_title: 'Your Cart',
    cart_empty: 'Your cart is empty',
    cart_empty_sub: 'Add some products to get started!',
    cart_subtotal: 'Subtotal',
    cart_shipping: 'Shipping',
    cart_total: 'Total',
    cart_free_shipping: 'FREE',
    shipping_label: 'Shipping',
    free_shipping_label: 'Free shipping',
    checkout: 'Checkout',
    continue_shopping: 'Continue Shopping',
    add_to_cart: 'Add to Cart',
    buy_now: 'Buy Now',
    login: 'Login',
    signup: 'Sign Up',
    logout: 'Logout',
    my_orders: 'My Orders',
    hero_eyebrow: 'Premium Gym Wear — Kurdistan',
    hero_headline_1: 'ELEVATE',
    hero_headline_2: 'YOUR',
    hero_headline_3: 'PERFORMANCE',
    hero_desc: 'High-performance compression gear engineered for athletes who demand the best. Made for champions in Kurdistan and beyond.',
    hero_cta_shop: 'Shop Now',
    hero_cta_about: 'Our Story',
    bolt_label: 'Power Up',
    bolt_label2: 'Your Game',
    bolt_sub: 'Premium gear, delivered fast across Kurdistan',
    shirt_cta: 'View Collection',
    tap_to_spark: 'Drag to rotate · tap to spark',
    language_label: 'Language',
    badge_1: 'Premium Quality',
    badge_2: 'Fast Delivery',
    badge_3: 'Pro Grade',
    cat_title: 'Shop By',
    cat_all: 'All',
    products_title: 'Our',
    products_subtitle: 'Premium gear for your best performance',
    filter_all: 'All',
    filter_new: 'New',
    filter_bestseller: 'Best Seller',
    size_label: 'Select Size',
    qty_label: 'Quantity',
    about_title: 'About',
    about_title2: 'Shax Store',
    about_badge: 'Made for Champions',
    about_p1: 'Shax Store was born from a passion for fitness and a desire to bring world-class gym apparel to Kurdistan. Every product is chosen for its quality, durability, and performance.',
    about_p2: 'Our compression shirts and fitness gear are trusted by athletes across the region. We believe that great training starts with the right gear.',
    stat_products: 'Products',
    stat_customers: 'Happy Customers',
    stat_years: 'Years Experience',
    footer_desc: 'Your premier destination for gym accessories and compression wear in Kurdistan. Quality gear for serious athletes.',
    footer_links: 'Quick Links',
    footer_support: 'Support',
    footer_contact: 'Contact',
    faq: 'FAQ',
    returns: 'Returns',
    size_guide: 'Size Guide',
    shipping_info: 'Shipping Info',
    footer_location: 'Erbil, Kurdistan',
    shipping_subtitle: 'Everything you need to know about delivery',
    shipping_empty: 'Shipping information will be posted here soon.',
    shipping_error: 'Could not load shipping information. Please try again later.',
    loading: 'Loading…',
    sign_in: 'Sign In',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    copy: '© 2026 Shax Store. All rights reserved.',
    in_stock: 'In Stock',
    out_of_stock: 'Out of Stock',
    new_label: 'New',
    bestseller: 'Best Seller',
    currency: 'IQD',
    checkout_title: 'Complete Order',
    checkout_name: 'Full Name',
    checkout_phone: 'Phone Number',
    checkout_address: 'Delivery Address',
    checkout_city: 'City',
    checkout_note: 'Order Note (optional)',
    checkout_submit: 'Place Order',
    checkout_note_bot: 'Your order will be sent straight to our team.',
    checkout_choose_city: 'Choose your city',
    city_erbil: 'Erbil',
    city_slemani: 'Slemani',
    city_duhok: 'Duhok',
    checkout_location: 'Location (optional)',
    checkout_send_location: 'Send My Location',
    choose_city_error: 'Please choose your city.',
    location_unsupported: 'Location is not supported on this device.',
    location_getting: 'Getting your location…',
    location_shared: 'Location shared!',
    location_update: 'Update My Location',
    location_denied: 'Location permission denied. Turn on location and try again.',
    location_timeout: 'Could not get location in time. Try again.',
    cancel_order: 'Cancel Order',
    cancel_order_confirm: 'Cancel this order? This permanently removes it.',
    cancel_order_done: 'Your order has been cancelled.',
    order_success: "Order placed! We'll contact you soon.",
    order_failed: 'Could not place your order. Please try again.',
    sign_in_required: 'Please sign in to continue.',
    welcome_back: 'Welcome back!',
    account: 'My Account',
    no_results: 'No products found.',
    select_size: 'Please select a size.',
    fill_required: 'Please fill in all required fields.',
    invalid_credentials: 'Invalid email or password.',
    passwords_no_match: 'Passwords do not match.',
    email_taken: 'Email already registered.',
    network_error: 'Network error. Please try again.',
    session_expired: 'Your session has expired. Please log in again.',
    /* Reviews */
    reviews_title: 'Ratings & Reviews',
    write_review: 'Write a Review',
    your_rating: 'Your Rating',
    your_comment_placeholder: 'Share your thoughts about this product (optional)...',
    submit_review: 'Submit Review',
    review_saved: 'Thanks for your review!',
    review_deleted: 'Review deleted.',
    sign_in_to_review: 'Sign in to leave a rating and comment.',
    no_reviews_yet: 'No reviews yet — be the first!',
    reviews_loading: 'Loading reviews…',
    rating_required: 'Please select a rating.',
    reviews_count_suffix: 'reviews',
    review_count_suffix_one: 'review',
    delete_review: 'Delete',
    confirm_delete_review: 'Delete this review?',
    clear_rating: 'Clear',
    /* Account page */
    order_history: 'Order History',
    orders_label: 'Orders',
    total_spent_label: 'Total Spent',
    back_to_store: 'Back to Store',
    shop_now: 'Shop Now',
    no_orders: 'No orders yet.',
    no_orders_sub: 'Start shopping and your orders will appear here!',
    member_label: 'Member',
    admin_label: 'Admin',
    status_pending: 'Pending',
    status_processing: 'Processing',
    status_shipped: 'Shipped',
    status_delivered: 'Delivered',
    status_cancelled: 'Cancelled',
    order_items_label: 'Items',
    order_size_label: 'Size',
    order_total_label: 'Total',
  },
  ku: {
    dir: 'rtl',
    nav_home: 'سەرەکی',
    nav_products: 'بەرهەمەکان',
    nav_about: 'دەربارەمان',
    nav_contact: 'پەیوەندی',
    search_placeholder: 'گەڕان بە بەرهەمەکان...',
    cart_title: 'سەبەتەکەت',
    cart_empty: 'سەبەتەکەت بەتاڵە',
    cart_empty_sub: 'بەرهەمێک زیاد بکە بۆ دەستپێکردن!',
    cart_subtotal: 'کۆی گشتی',
    cart_shipping: 'گواستنەوە',
    cart_total: 'کۆی تەواو',
    cart_free_shipping: 'بەخۆڕایی',
    shipping_label: 'گەیاندن',
    free_shipping_label: 'گەیاندنی بەخۆڕایی',
    checkout: 'کڕین',
    continue_shopping: 'بەردەوام بە گەڕان',
    add_to_cart: 'زیادکردن بۆ سەبەتە',
    buy_now: 'ئێستا بکڕە',
    login: 'چوونەژوورەوە',
    signup: 'تۆمارکردن',
    logout: 'دەرچوون',
    my_orders: 'فەرمانەکانم',
    hero_eyebrow: 'جلی تایبەت بۆ وەرزشکاران — کوردستان',
    hero_headline_1: 'ئاستی',
    hero_headline_2: 'کارایی',
    hero_headline_3: 'بەرزبکەرەوە',
    hero_desc: 'جلی فشاری پیشەیی دروستکراو بۆ وەرزشکارانی ئامبیشیوزدار. بۆ قەهرەمانان لە کوردستان.',
    hero_cta_shop: 'ئێستا بکڕە',
    hero_cta_about: 'چیرۆکمان',
    bolt_label: 'بەهێز بکە',
    bolt_label2: 'یارییەکەت',
    bolt_sub: 'کەرەستەی نایاب، بە خێرایی لە سەرانسەری کوردستان دەگات',
    shirt_cta: 'بینینی کۆلێکشن',
    tap_to_spark: 'ڕایبکێشە بۆ سووڕانەوە · بیکە بۆ بریسکە',
    language_label: 'زمان',
    badge_1: 'کوالیتی بەرز',
    badge_2: 'گەیاندنی خێرا',
    badge_3: 'پایەی پیشەیی',
    cat_title: 'گەڕان بەپێی',
    cat_all: 'هەموو',
    products_title: 'بەرهەمەکانمان',
    products_subtitle: 'کەلوپەلی پریمیوم بۆ باشترین کارایی',
    filter_all: 'هەموو',
    filter_new: 'نوێ',
    filter_bestseller: 'باشترین فرۆشە',
    size_label: 'قەبارە هەڵبژێرە',
    qty_label: 'ژمارە',
    about_title: 'دەربارەی',
    about_title2: 'شاخ ستۆر',
    about_badge: 'بۆ قەهرەمانان',
    about_p1: 'شاخ ستۆر لە خۆشەویستی بۆ فیتنێس دروستبوو. هەموو بەرهەمێک بۆ کوالیتی و بەردەوامی هەڵبژێردراوە.',
    about_p2: 'کراسەکان و تەچەڵکەکانی فیتنێسمان لەلایەن وەرزشکاران بووەتەوە بڕوادەر لەناوچەکەدا.',
    stat_products: 'بەرهەم',
    stat_customers: 'کڕیاری دڵخۆش',
    stat_years: 'ساڵی ئەزموون',
    footer_desc: 'ئامانجی سەرەکیت بۆ پێداویستیەکانی جیم و جلی فشاری لە کوردستاندا.',
    footer_links: 'بەستەری خێرا',
    footer_support: 'پشتگیری',
    footer_contact: 'پەیوەندی',
    faq: 'پرسیارە باوەکان',
    returns: 'گەڕاندنەوە',
    size_guide: 'ڕێنمایی قەبارە',
    shipping_info: 'زانیاری گەیاندن',
    footer_location: 'هەولێر، کوردستان',
    shipping_subtitle: 'هەموو ئەو شتانەی پێویستە دەربارەی گەیاندن بیانزانیت',
    shipping_empty: 'زانیاری گەیاندن بەم زووانە لێرە دادەنرێت.',
    shipping_error: 'نەتوانرا زانیاری گەیاندن باربکرێت. تکایە دواتر هەوڵ بدەرەوە.',
    loading: 'بارکردن…',
    sign_in: 'چوونەژوورەوە',
    terms: 'مەرج و بەندەکان',
    privacy: 'پرایڤەسی',
    copy: '© ٢٠٢٦ شاخ ستۆر. هەموو مافەکان پارێزراون.',
    in_stock: 'بەردەستە',
    out_of_stock: 'نیە',
    new_label: 'نوێ',
    bestseller: 'باشترین فرۆشە',
    currency: 'د.ع',
    checkout_title: 'تەواوکردنی داواکاری',
    checkout_name: 'ناوی تەواو',
    checkout_phone: 'ژمارەی مۆبایل',
    checkout_address: 'ناونیشانی گەیاندن',
    checkout_city: 'شار',
    checkout_note: 'تێبینی (ئارەزووی)',
    checkout_submit: 'داواکاری بنێرە',
    checkout_note_bot: 'داواکارییەکەت ڕاستەوخۆ بۆ تیمەکەمان دەنێردرێت.',
    checkout_choose_city: 'شارەکەت هەڵبژێرە',
    city_erbil: 'هەولێر',
    city_slemani: 'سلێمانی',
    city_duhok: 'دهۆک',
    checkout_location: 'شوێن (ئارەزوومەندانە)',
    checkout_send_location: 'شوێنەکەم بنێرە',
    choose_city_error: 'تکایە شارەکەت هەڵبژێرە.',
    location_unsupported: 'شوێن لەسەر ئەم ئامێرە پشتگیری ناکرێت.',
    location_getting: 'وەرگرتنی شوێنەکەت…',
    location_shared: 'شوێن نێردرا!',
    location_update: 'نوێکردنەوەی شوێن',
    location_denied: 'ڕێگەی شوێن ڕەتکرایەوە. شوێن چالاک بکە و دووبارە هەوڵبدە.',
    location_timeout: 'نەتوانرا شوێن بەدەستبهێنرێت. دووبارە هەوڵبدە.',
    cancel_order: 'هەڵوەشاندنەوەی داواکاری',
    cancel_order_confirm: 'ئەم داواکارییە هەڵبوەشێنرێتەوە؟ بە تەواوی دەسڕێتەوە.',
    cancel_order_done: 'داواکارییەکەت هەڵوەشایەوە.',
    order_success: 'داواکاری ناردرا! بەم زوانە پەیوەندیت پێوەدەکەین.',
    order_failed: 'نەتوانرا داواکاریەکەت بنێردرێت. تکایە دووبارە هەوڵبدەرەوە.',
    sign_in_required: 'تکایە چوونەژوورەوە بکە بۆ بەردەوامبوون.',
    welcome_back: 'بەخێربێیتەوە!',
    account: 'ئەکاونتم',
    no_results: 'هیچ بەرهەمێک نەدۆزرایەوە.',
    select_size: 'تکایە قەبارەیەک هەڵبژێرە.',
    fill_required: 'تکایە هەموو خانە پێویستەکان پڕبکەرەوە.',
    invalid_credentials: 'ئیمەیل یان وشەی نهێنی هەڵەیە.',
    passwords_no_match: 'وشە نهێنییەکان وەک یەک نین.',
    email_taken: 'ئەم ئیمەیلە پێشتر تۆمارکراوە.',
    network_error: 'هەڵەی تۆڕ. تکایە دووبارە هەوڵبدەرەوە.',
    session_expired: 'دانیشتنەکەت بەسەرچووە. تکایە دووبارە بچۆرەژوورەوە.',
    reviews_title: 'هەڵسەنگاندن و بۆچوونەکان',
    write_review: 'بۆچوونێک بنووسە',
    your_rating: 'هەڵسەنگاندنی تۆ',
    your_comment_placeholder: 'بۆچوونت دەربارەی ئەم بەرهەمە بنووسە (ئارەزووی)...',
    submit_review: 'ناردنی بۆچوون',
    review_saved: 'سوپاس بۆ بۆچوونەکەت!',
    review_deleted: 'بۆچوونەکە سڕایەوە.',
    sign_in_to_review: 'بۆ نووسینی هەڵسەنگاندن و بۆچوون بچۆرە ژوورەوە.',
    no_reviews_yet: 'هێشتا هیچ بۆچوونێک نییە — یەکەم کەس بە!',
    reviews_loading: 'بارکردنی بۆچوونەکان…',
    rating_required: 'تکایە هەڵسەنگاندنێک هەڵبژێرە.',
    reviews_count_suffix: 'بۆچوون',
    review_count_suffix_one: 'بۆچوون',
    delete_review: 'سڕینەوە',
    confirm_delete_review: 'ئەم بۆچوونە بسڕدرێتەوە؟',
    clear_rating: 'پاککردنەوە',
    /* Account page */
    order_history: 'مێژووی فەرمانەکان',
    orders_label: 'فەرمان',
    total_spent_label: 'کۆی خەرجکراو',
    back_to_store: 'گەڕانەوە بۆ فرۆشگا',
    shop_now: 'ئێستا بکڕە',
    no_orders: 'هیچ فەرمانێک نیە.',
    no_orders_sub: 'دەستبکە بە کڕین و فەرمانەکانت ئێرە دەردەکەون!',
    member_label: 'ئەندام',
    admin_label: 'ئەدمین',
    status_pending: 'چاوەڕوان',
    status_processing: 'پرۆسەکردن',
    status_shipped: 'ناردرا',
    status_delivered: 'گەیشتووە',
    status_cancelled: 'هەڵوەشاندرا',
    order_items_label: 'کاڵا',
    order_size_label: 'قەبارە',
    order_total_label: 'کۆی تەواو',
  },
  ar: {
    dir: 'rtl',
    nav_home: 'الرئيسية',
    nav_products: 'المنتجات',
    nav_about: 'من نحن',
    nav_contact: 'تواصل معنا',
    search_placeholder: 'البحث عن منتجات...',
    cart_title: 'سلة التسوق',
    cart_empty: 'سلتك فارغة',
    cart_empty_sub: 'أضف منتجات للبدء!',
    cart_subtotal: 'المجموع الفرعي',
    cart_shipping: 'الشحن',
    cart_total: 'الإجمالي',
    cart_free_shipping: 'مجاني',
    shipping_label: 'الشحن',
    free_shipping_label: 'شحن مجاني',
    checkout: 'إتمام الشراء',
    continue_shopping: 'مواصلة التسوق',
    add_to_cart: 'أضف إلى السلة',
    buy_now: 'اشتر الآن',
    login: 'تسجيل الدخول',
    signup: 'إنشاء حساب',
    logout: 'تسجيل الخروج',
    my_orders: 'طلباتي',
    hero_eyebrow: 'ملابس رياضية فاخرة — كردستان',
    hero_headline_1: 'ارتقِ',
    hero_headline_2: 'بمستوى',
    hero_headline_3: 'أدائك',
    hero_desc: 'معدات ضغط عالية الأداء مصممة للرياضيين الذين يسعون للأفضل. صُنعت للأبطال في كردستان وما بعدها.',
    hero_cta_shop: 'تسوق الآن',
    hero_cta_about: 'قصتنا',
    bolt_label: 'انطلق',
    bolt_label2: 'بقوة',
    bolt_sub: 'منتجات مميزة، توصيل سريع في كردستان',
    shirt_cta: 'عرض المجموعة',
    tap_to_spark: 'اسحب للتدوير · انقر للوميض',
    language_label: 'اللغة',
    badge_1: 'جودة فاخرة',
    badge_2: 'توصيل سريع',
    badge_3: 'درجة احترافية',
    cat_title: 'تسوق حسب',
    cat_all: 'الكل',
    products_title: 'منتجاتنا',
    products_subtitle: 'معدات فاخرة لأفضل أداء',
    filter_all: 'الكل',
    filter_new: 'جديد',
    filter_bestseller: 'الأكثر مبيعاً',
    size_label: 'اختر المقاس',
    qty_label: 'الكمية',
    about_title: 'عن',
    about_title2: 'متجر شاكس',
    about_badge: 'صُنع للأبطال',
    about_p1: 'وُلد متجر شاكس من شغف بالياقة البدنية ورغبة في جلب ملابس رياضية عالمية المستوى إلى كردستان.',
    about_p2: 'قمصان الضغط ومعدات اللياقة لدينا موثوقة من قِبل الرياضيين في المنطقة.',
    stat_products: 'منتج',
    stat_customers: 'عميل سعيد',
    stat_years: 'سنة خبرة',
    footer_desc: 'وجهتك الأولى لملابس الجيم والملابس الضاغطة في كردستان.',
    footer_links: 'روابط سريعة',
    footer_support: 'الدعم',
    footer_contact: 'اتصل بنا',
    faq: 'الأسئلة الشائعة',
    returns: 'المرتجعات',
    size_guide: 'دليل المقاسات',
    shipping_info: 'معلومات الشحن',
    footer_location: 'أربيل، كردستان',
    shipping_subtitle: 'كل ما تحتاج معرفته عن التوصيل',
    shipping_empty: 'سيتم نشر معلومات الشحن هنا قريباً.',
    shipping_error: 'تعذّر تحميل معلومات الشحن. يرجى المحاولة لاحقاً.',
    loading: 'جارٍ التحميل…',
    sign_in: 'تسجيل الدخول',
    terms: 'الشروط والأحكام',
    privacy: 'سياسة الخصوصية',
    copy: '© ٢٠٢٦ متجر شاكس. جميع الحقوق محفوظة.',
    in_stock: 'متوفر',
    out_of_stock: 'غير متوفر',
    new_label: 'جديد',
    bestseller: 'الأكثر مبيعاً',
    currency: 'د.ع',
    checkout_title: 'إتمام الطلب',
    checkout_name: 'الاسم الكامل',
    checkout_phone: 'رقم الهاتف',
    checkout_address: 'عنوان التوصيل',
    checkout_city: 'المدينة',
    checkout_note: 'ملاحظة (اختياري)',
    checkout_submit: 'إرسال الطلب',
    checkout_note_bot: 'سيتم إرسال طلبك مباشرة إلى فريقنا.',
    checkout_choose_city: 'اختر مدينتك',
    city_erbil: 'أربيل',
    city_slemani: 'السليمانية',
    city_duhok: 'دهوك',
    checkout_location: 'الموقع (اختياري)',
    checkout_send_location: 'إرسال موقعي',
    choose_city_error: 'الرجاء اختيار مدينتك.',
    location_unsupported: 'الموقع غير مدعوم على هذا الجهاز.',
    location_getting: 'جارٍ تحديد موقعك…',
    location_shared: 'تم إرسال الموقع!',
    location_update: 'تحديث موقعي',
    location_denied: 'تم رفض إذن الموقع. فعّل الموقع وحاول مجدداً.',
    location_timeout: 'تعذّر تحديد الموقع في الوقت المناسب. حاول مجدداً.',
    cancel_order: 'إلغاء الطلب',
    cancel_order_confirm: 'إلغاء هذا الطلب؟ سيتم حذفه نهائياً.',
    cancel_order_done: 'تم إلغاء طلبك.',
    order_success: 'تم إرسال الطلب! سنتصل بك قريباً.',
    order_failed: 'تعذّر إرسال طلبك. حاول مرة أخرى.',
    sign_in_required: 'الرجاء تسجيل الدخول للمتابعة.',
    welcome_back: 'أهلاً بعودتك!',
    account: 'حسابي',
    no_results: 'لا توجد منتجات.',
    select_size: 'الرجاء اختيار المقاس.',
    fill_required: 'الرجاء تعبئة جميع الحقول المطلوبة.',
    invalid_credentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    passwords_no_match: 'كلمتا المرور غير متطابقتين.',
    email_taken: 'هذا البريد الإلكتروني مسجل بالفعل.',
    network_error: 'خطأ في الشبكة. حاول مرة أخرى.',
    session_expired: 'انتهت جلستك. الرجاء تسجيل الدخول مرة أخرى.',
    reviews_title: 'التقييمات والآراء',
    write_review: 'اكتب تقييماً',
    your_rating: 'تقييمك',
    your_comment_placeholder: 'شاركنا رأيك في هذا المنتج (اختياري)...',
    submit_review: 'إرسال التقييم',
    review_saved: 'شكراً على تقييمك!',
    review_deleted: 'تم حذف التقييم.',
    sign_in_to_review: 'سجّل الدخول لإضافة تقييم وتعليق.',
    no_reviews_yet: 'لا توجد تقييمات بعد — كن أول من يقيّم!',
    reviews_loading: 'جارٍ تحميل التقييمات…',
    rating_required: 'الرجاء اختيار تقييم.',
    reviews_count_suffix: 'تقييمات',
    review_count_suffix_one: 'تقييم',
    delete_review: 'حذف',
    confirm_delete_review: 'حذف هذا التقييم؟',
    clear_rating: 'مسح',
    /* Account page */
    order_history: 'سجل الطلبات',
    orders_label: 'طلبات',
    total_spent_label: 'إجمالي الإنفاق',
    back_to_store: 'العودة للمتجر',
    shop_now: 'تسوق الآن',
    no_orders: 'لا توجد طلبات بعد.',
    no_orders_sub: 'ابدأ التسوق وستظهر طلباتك هنا!',
    member_label: 'عضو',
    admin_label: 'مدير',
    status_pending: 'قيد الانتظار',
    status_processing: 'قيد المعالجة',
    status_shipped: 'تم الشحن',
    status_delivered: 'تم التسليم',
    status_cancelled: 'ملغي',
    order_items_label: 'منتجات',
    order_size_label: 'المقاس',
    order_total_label: 'الإجمالي',
  }
};

/* ─── APP STATE ───────────────────────────────────────── */
const STATE = {
  lang: localStorage.getItem('shax_lang') || 'en',
  cart: JSON.parse(localStorage.getItem('shax_cart') || '[]'),
  token: localStorage.getItem('shax_token') || null,
  user: JSON.parse(localStorage.getItem('shax_user') || 'null'),
  categories: [],
  products: [],
  activeCategory: 'all',
  activeFilter: 'all',
  modalProduct: null,
  selectedSize: null,
  selectedQty: 1,
  reviewRating: null
};

/* ─── i18n HELPERS ────────────────────────────────────── */
const t = key => (TRANSLATIONS[STATE.lang] || TRANSLATIONS.en)[key] || key;

/* Format a price in Iraqi Dinar.
   IQD has no minor units, so we drop decimals and add thousands separators,
   with the currency label after the number (e.g. "25,000 IQD"). */
function formatPrice(amount) {
  const n = Math.round(parseFloat(amount) || 0);
  const grouped = n.toLocaleString('en-US');
  return `${grouped} ${t('currency')}`;
}

function localizedField(obj, base) {
  if (!obj) return '';
  if (STATE.lang === 'ku' && obj[base + '_ku']) return obj[base + '_ku'];
  if (STATE.lang === 'ar' && obj[base + '_ar']) return obj[base + '_ar'];
  return obj[base] || '';
}
const getProductName = p => localizedField(p, 'name');
const getProductDesc = p => localizedField(p, 'description');
const getCategoryName = c => localizedField(c, 'name');

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyLanguage(lang) {
  STATE.lang = lang;
  localStorage.setItem('shax_lang', lang);
  const T = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = T.dir;
  document.body.classList.toggle('rtl', T.dir === 'rtl');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (T[key]) el.textContent = T[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (T[key]) el.placeholder = T[key];
  });

  syncLangButtons(lang);
  renderProducts();
  setupCategories();
  renderCart();
  updateCartCount();
}

function syncLangButtons(lang) {
  document.querySelectorAll('.lang-dropdown').forEach(dd => {
    const flagImg  = dd.querySelector('.lang-btn-flag');
    const codeEl   = dd.querySelector('.lang-btn-code');
    if (flagImg) flagImg.src = `assets/flags/${lang}.png`;
    if (codeEl)  codeEl.textContent = lang.toUpperCase();
    dd.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });
  });
}

/* ─── API HELPER ──────────────────────────────────────── */
async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (STATE.token) headers['Authorization'] = `Bearer ${STATE.token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error(t('network_error'));
  }

  let data = null;
  try { data = await res.json(); } catch { /* no body */ }

  if (res.status === 401 && STATE.token) {
    /* token invalid/expired — clear session silently */
    clearSession();
  }

  if (!res.ok) {
    throw new Error((data && data.error) || t('network_error'));
  }
  return data;
}

function clearSession() {
  STATE.token = null;
  STATE.user = null;
  localStorage.removeItem('shax_token');
  localStorage.removeItem('shax_user');
  updateAuthUI();
}

/* ─── TOAST ───────────────────────────────────────────── */
function showToast(msg, type = 'success') {
  const c = document.getElementById('toast-container');
  if (!c) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

/* ─── CATEGORIES ──────────────────────────────────────── */
async function loadCategories() {
  try {
    STATE.categories = await api('/categories');
  } catch {
    STATE.categories = [];
  }
}

function categoryImage(cat) {
  return (cat && cat.image_url) || PLACEHOLDER_CATEGORY;
}

function categoryLabelById(id) {
  if (id === 'all') return t('cat_all');
  const cat = STATE.categories.find(c => c.id === id);
  return cat ? getCategoryName(cat) : id;
}

function setupCategories() {
  const slider = document.getElementById('cat-slider');
  if (!slider) return;

  const cats = [{ id: 'all', name: t('cat_all'), image_url: ALL_CATEGORY_ICON }, ...STATE.categories];

  slider.innerHTML = cats.map(c => {
    const count = c.id === 'all'
      ? STATE.products.length
      : STATE.products.filter(p => p.category === c.id).length;
    const label = c.id === 'all' ? t('cat_all') : getCategoryName(c);
    return `
      <div class="cat-item ${STATE.activeCategory === c.id ? 'active' : ''}" onclick="filterByCategory('${c.id}')">
        <div class="cat-icon">
          <img src="${escapeHtml(categoryImage(c))}" alt="${escapeHtml(label)}"
               onerror="this.onerror=null;this.src='${PLACEHOLDER_CATEGORY}'">
        </div>
        <div class="cat-name">${escapeHtml(label)}</div>
        <div class="cat-count">${count}</div>
      </div>
    `;
  }).join('');
}

function filterByCategory(id) {
  STATE.activeCategory = id;
  setupCategories();
  renderProducts();
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
}

/* ─── PRODUCTS ────────────────────────────────────────── */
async function loadProducts() {
  try {
    STATE.products = await api('/products');
  } catch {
    STATE.products = [];
    showToast(t('network_error'), 'error');
  }
  pruneCart();
}

function productImage(p) {
  return (p && p.image) || PLACEHOLDER_PRODUCT;
}

function getBadgeLabel(badge) {
  if (!badge) return '';
  if (badge === 'new') return `<span class="product-badge new">${t('new_label')}</span>`;
  if (badge === 'bestseller') return `<span class="product-badge">${t('bestseller')}</span>`;
  return `<span class="product-badge">${escapeHtml(badge)}</span>`;
}

function starsHTML(rating, sizeClass = '') {
  const r = Math.round(Number(rating) || 0);
  let html = `<span class="stars ${sizeClass}">`;
  for (let i = 1; i <= 5; i++) {
    html += `<i class="fas fa-star${i <= r ? ' filled' : ''}"></i>`;
  }
  html += '</span>';
  return html;
}

function ratingRowHTML(p, rowClass) {
  const count = p.reviewCount || 0;
  const countLabel = count === 1 ? t('review_count_suffix_one') : t('reviews_count_suffix');
  return `
    <div class="${rowClass}">
      ${starsHTML(p.avgRating)}
      <span class="rating-count">${count > 0 ? `${p.avgRating.toFixed(1)} · ${count} ${countLabel}` : t('no_reviews_yet')}</span>
    </div>
  `;
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  let filtered = STATE.products;
  if (STATE.activeCategory !== 'all') {
    filtered = filtered.filter(p => p.category === STATE.activeCategory);
  }
  if (STATE.activeFilter === 'new') {
    filtered = filtered.filter(p => p.badge === 'new');
  } else if (STATE.activeFilter === 'bestseller') {
    filtered = filtered.filter(p => p.badge === 'bestseller');
  }

  const searchVal = (document.getElementById('search-input')?.value || '').toLowerCase().trim();
  if (searchVal) {
    filtered = filtered.filter(p =>
      (p.name && p.name.toLowerCase().includes(searchVal)) ||
      (p.name_ku && p.name_ku.toLowerCase().includes(searchVal)) ||
      (p.name_ar && p.name_ar.toLowerCase().includes(searchVal)) ||
      (p.category && p.category.toLowerCase().includes(searchVal))
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results"><i class="fas fa-search"></i>${escapeHtml(t('no_results'))}</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card reveal" onclick="openProductModal(${p.id})">
      <div class="product-img-wrap">
        <img src="${escapeHtml(productImage(p))}" alt="${escapeHtml(getProductName(p))}"
             loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER_PRODUCT}'">
        ${!p.inStock ? `<span class="product-badge out">${t('out_of_stock')}</span>` : getBadgeLabel(p.badge)}
        ${p.inStock ? `
          <div class="product-quick-add">
            <button class="btn btn-gold btn-sm" style="width:100%"
              onclick="event.stopPropagation(); quickAddToCart(${p.id})">
              <i class="fas fa-cart-plus"></i> ${t('add_to_cart')}
            </button>
          </div>
        ` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${escapeHtml(categoryLabelById(p.category)).toUpperCase()}</div>
        <div class="product-name">${escapeHtml(getProductName(p))}</div>
        ${ratingRowHTML(p, 'product-rating-row')}
        <div class="product-desc">${escapeHtml(getProductDesc(p))}</div>
        <div class="product-footer">
          <div class="product-price">
            ${p.oldPrice ? `<span class="old">${formatPrice(p.oldPrice)}</span>` : ''}
            ${formatPrice(p.price)}
          </div>
          ${p.inStock ? `
            <button class="add-to-cart-btn"
              onclick="event.stopPropagation(); quickAddToCart(${p.id})"
              title="${escapeHtml(t('add_to_cart'))}">
              <i class="fas fa-plus"></i>
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');

  /* Animate the freshly-rendered cards into view (staggered via CSS nth-child) */
  revealProductCards();
}

/* Reveal dynamically-rendered product cards. On first paint they fade up via an
   observer; on re-filter/search they're already in view so we just show them. */
function revealProductCards() {
  const cards = document.querySelectorAll('#products-grid .product-card.reveal');
  if (!cards.length) return;

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    cards.forEach(c => io.observe(c));
    /* Fallback: if still not visible shortly after (e.g. already on-screen
       above the fold), force them visible so nothing stays hidden. */
    setTimeout(() => cards.forEach(c => c.classList.add('visible')), 400);
  } else {
    cards.forEach(c => c.classList.add('visible'));
  }
}

function quickAddToCart(productId) {
  const product = STATE.products.find(p => p.id === productId);
  if (!product) return;
  if (product.sizes[0] === 'ONE SIZE') {
    addToCart(productId, 'ONE SIZE', 1);
  } else {
    openProductModal(productId);
  }
}

/* ─── CART ────────────────────────────────────────────── */
function saveCart() {
  localStorage.setItem('shax_cart', JSON.stringify(STATE.cart));
}

function pruneCart() {
  const before = STATE.cart.length;
  STATE.cart = STATE.cart.filter(i => STATE.products.some(p => p.id === i.productId));
  if (STATE.cart.length !== before) saveCart();
}

function getCartProduct(item) {
  return STATE.products.find(p => p.id === item.productId);
}

function addToCart(productId, size, qty = 1) {
  if (!STATE.user) {
    openAuth();
    showToast(t('sign_in_required'), 'error');
    return;
  }
  const product = STATE.products.find(p => p.id === productId);
  if (!product) return;
  if (!size && product.sizes[0] !== 'ONE SIZE') {
    showToast(t('select_size'), 'error');
    return;
  }

  const key = `${productId}-${size || 'OS'}`;
  const existing = STATE.cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    STATE.cart.push({ key, productId, size: size || 'ONE SIZE', qty });
  }
  saveCart();
  updateCartCount();
  renderCart();
  openCart();
  showToast(`${getProductName(product)} ${t('add_to_cart')} ✓`);
}

function removeFromCart(key) {
  STATE.cart = STATE.cart.filter(i => i.key !== key);
  saveCart();
  updateCartCount();
  renderCart();
}

function updateCartQty(key, delta) {
  const item = STATE.cart.find(i => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function getCartTotal() {
  return STATE.cart.reduce((s, i) => {
    const p = getCartProduct(i);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
}

/* Per-product shipping: each distinct product's shipping is charged once,
   regardless of quantity. Products with shipping 0 are free. */
function getCartShipping() {
  const seen = new Set();
  let ship = 0;
  for (const i of STATE.cart) {
    const p = getCartProduct(i);
    if (!p) continue;
    if (seen.has(p.id)) continue;   // count each product's shipping once
    seen.add(p.id);
    ship += parseFloat(p.shipping) || 0;
  }
  return ship;
}

function updateCartCount() {
  const total = STATE.cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const prev = parseInt(badge.textContent, 10) || 0;
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
  /* Little pop when the count actually changes */
  if (total !== prev && total > 0) {
    badge.classList.remove('bump');
    void badge.offsetWidth; /* reflow so the animation can restart */
    badge.classList.add('bump');
  }
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const emptyEl   = document.getElementById('cart-empty');
  const footerEl  = document.getElementById('cart-footer');
  if (!container) return;

  if (STATE.cart.length === 0) {
    container.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'block';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = 'block';

  container.innerHTML = STATE.cart.map(item => {
    const p = getCartProduct(item);
    if (!p) return '';
    return `
    <div class="cart-item">
      <img class="cart-item-img" src="${escapeHtml(productImage(p))}" alt="${escapeHtml(getProductName(p))}"
           onerror="this.onerror=null;this.src='${PLACEHOLDER_PRODUCT}'">
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHtml(getProductName(p))}</div>
        <div class="cart-item-variant">${escapeHtml(item.size)} · ${formatPrice(p.price)}</div>
        <div class="cart-item-price">${formatPrice(p.price * item.qty)}</div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="updateCartQty('${item.key}', -1)"><i class="fas fa-minus"></i></button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.key}', 1)"><i class="fas fa-plus"></i></button>
        </div>
        <button class="cart-remove" onclick="removeFromCart('${item.key}')"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `;
  }).join('');

  const subtotal = getCartTotal();
  const shipping = getCartShipping();
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl    = document.getElementById('cart-total');
  const shippingEl = document.getElementById('cart-shipping-value');
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shipping > 0 ? formatPrice(shipping) : t('cart_free_shipping');
  if (totalEl)    totalEl.textContent    = formatPrice(subtotal + shipping);
}

function openCart() {
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── PRODUCT MODAL ────────────────────────────────────── */
function openProductModal(productId) {
  const product = STATE.products.find(p => p.id === productId);
  if (!product) return;
  STATE.modalProduct = product;
  STATE.selectedSize = null;
  STATE.selectedQty = 1;
  STATE.reviewRating = null;

  const overlay = document.getElementById('product-modal-overlay');
  const modal   = document.getElementById('product-modal');
  if (!overlay || !modal) return;

  modal.innerHTML = `
    <img class="modal-img" src="${escapeHtml(productImage(product))}" alt="${escapeHtml(getProductName(product))}"
         onerror="this.onerror=null;this.src='${PLACEHOLDER_PRODUCT}'">
    <div class="modal-details">
      <button class="modal-close" onclick="closeProductModal()"><i class="fas fa-times"></i></button>
      <div class="modal-cat">${escapeHtml(categoryLabelById(product.category)).toUpperCase()}</div>
      <div class="modal-name">${escapeHtml(getProductName(product))}</div>
      <div class="modal-rating-row" id="modal-rating-row">
        ${starsHTML(product.avgRating, 'lg')}
        <span class="rating-count">${product.reviewCount > 0 ? `${product.avgRating.toFixed(1)} (${product.reviewCount})` : t('no_reviews_yet')}</span>
      </div>
      <div class="modal-price">
        ${product.oldPrice ? `<span style="font-size:1rem;color:#555;text-decoration:line-through;margin-right:8px">${formatPrice(product.oldPrice)}</span>` : ''}
        ${formatPrice(product.price)}
      </div>
      <div style="font-size:0.85rem;margin:6px 0 2px;color:${(parseFloat(product.shipping)||0) > 0 ? 'var(--white-dim)' : '#27ae60'}">
        <i class="fas fa-truck" style="margin-right:6px"></i>${(parseFloat(product.shipping)||0) > 0
          ? `${t('shipping_label')}: ${formatPrice(product.shipping)}`
          : t('free_shipping_label')}
      </div>
      <div class="modal-desc">${escapeHtml(getProductDesc(product))}</div>
      <div class="modal-sizes">
        <div class="modal-size-label">${t('size_label')}</div>
        <div class="size-opts" id="modal-sizes">
          ${product.sizes.map(s => `
            <button class="size-btn" onclick="selectSize('${escapeHtml(s)}')">${escapeHtml(s)}</button>
          `).join('')}
        </div>
      </div>
      <div class="modal-qty">
        <span class="modal-qty-label">${t('qty_label')}</span>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeModalQty(-1)"><i class="fas fa-minus"></i></button>
          <span class="qty-num" id="modal-qty-num">1</span>
          <button class="qty-btn" onclick="changeModalQty(1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <div class="modal-actions">
        ${product.inStock ? `
          <button class="btn btn-gold" onclick="addModalToCart()">
            <i class="fas fa-cart-plus"></i> ${t('add_to_cart')}
          </button>
          <button class="btn btn-outline" onclick="buyNow()">
            ${t('buy_now')}
          </button>
        ` : `<span class="badge badge-danger" style="padding:12px 20px;">${t('out_of_stock')}</span>`}
      </div>
    </div>
    <div class="modal-reviews" id="modal-reviews">
      <div class="reviews-heading">${t('reviews_title')}</div>
      <div class="reviews-loading">${t('reviews_loading')}</div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  loadAndRenderReviews(productId);
}

function closeProductModal() {
  document.getElementById('product-modal-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

function selectSize(size) {
  STATE.selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => {
    b.classList.toggle('selected', b.textContent === size);
  });
}

function changeModalQty(delta) {
  STATE.selectedQty = Math.max(1, STATE.selectedQty + delta);
  const el = document.getElementById('modal-qty-num');
  if (el) el.textContent = STATE.selectedQty;
}

function addModalToCart() {
  if (!STATE.modalProduct) return;
  const size = STATE.selectedSize || (STATE.modalProduct.sizes[0] === 'ONE SIZE' ? 'ONE SIZE' : null);
  if (!size && STATE.modalProduct.sizes[0] !== 'ONE SIZE') {
    showToast(t('select_size'), 'error');
    return;
  }
  addToCart(STATE.modalProduct.id, size, STATE.selectedQty);
  closeProductModal();
}

function buyNow() {
  addModalToCart();
  closeCart();
  openCheckout();
}

/* ─── REVIEWS ─────────────────────────────────────────── */
async function loadAndRenderReviews(productId) {
  const container = document.getElementById('modal-reviews');
  if (!container) return;

  let data;
  try {
    data = await api(`/reviews/${productId}`);
  } catch {
    container.innerHTML = `<div class="reviews-heading">${t('reviews_title')}</div><div class="no-reviews">${t('network_error')}</div>`;
    return;
  }

  /* Keep the header rating row in sync with fresh data */
  const headerRow = document.getElementById('modal-rating-row');
  if (headerRow) {
    const countLabel = data.count === 1 ? t('review_count_suffix_one') : t('reviews_count_suffix');
    headerRow.innerHTML = `
      ${starsHTML(data.average, 'lg')}
      <span class="rating-count">${data.count > 0 ? `${data.average.toFixed(1)} (${data.count} ${countLabel})` : t('no_reviews_yet')}</span>
    `;
  }

  const formHTML = STATE.user ? `
    <div class="review-form">
      <div class="review-form-label">${t('your_rating')}</div>
      <div class="star-input" id="review-star-input">
        ${[1,2,3,4,5].map(v => `<i class="fas fa-star" data-val="${v}" onclick="setReviewRating(${v})"></i>`).join('')}
        <button type="button" class="link-btn" style="font-size:.72rem;color:var(--white-dim);margin-left:8px;background:none;border:none;cursor:pointer"
                onclick="setReviewRating(0)">${t('clear_rating')}</button>
      </div>
      <textarea id="review-comment" maxlength="1000" placeholder="${escapeHtml(t('your_comment_placeholder'))}"></textarea>
      <button class="btn btn-gold btn-sm" onclick="submitReview(${productId})">
        <i class="fas fa-paper-plane"></i> ${t('submit_review')}
      </button>
    </div>
  ` : `
    <div class="review-signin-note">
      <i class="fas fa-lock" style="color:var(--gold);margin-right:6px"></i>
      ${t('sign_in_to_review')}
      <span class="link-btn" onclick="closeProductModal();openAuth()">${t('login')}</span>
    </div>
  `;

  const listHTML = data.reviews.length === 0
    ? `<div class="no-reviews">${t('no_reviews_yet')}</div>`
    : `<div class="review-list">${data.reviews.map(r => reviewItemHTML(r)).join('')}</div>`;

  container.innerHTML = `
    <div class="reviews-heading">${t('reviews_title')}</div>
    ${formHTML}
    ${listHTML}
  `;
}

function reviewItemHTML(r) {
  const canDelete = STATE.user && (STATE.user.id === r.userId || STATE.user.isAdmin);
  const date = r.date ? new Date(r.date).toLocaleDateString() : '';
  return `
    <div class="review-item">
      <div class="review-item-top">
        <span class="review-author">${escapeHtml(r.userName)}</span>
        ${starsHTML(r.rating)}
        <span class="review-date">${date}</span>
        ${canDelete ? `<button class="link-btn" style="background:none;border:none;color:#C0392B;font-size:.72rem;cursor:pointer"
            onclick="deleteReview(${r.id}, ${STATE.modalProduct ? STATE.modalProduct.id : 'null'})">${t('delete_review')}</button>` : ''}
      </div>
      ${r.comment ? `<div class="review-comment">${escapeHtml(r.comment)}</div>` : ''}
    </div>
  `;
}

function setReviewRating(val) {
  STATE.reviewRating = val;
  document.querySelectorAll('#review-star-input i').forEach(star => {
    star.classList.toggle('filled', Number(star.dataset.val) <= val);
  });
}

async function submitReview(productId) {
  if (STATE.reviewRating === null) {
    showToast(t('rating_required'), 'error');
    return;
  }
  const comment = document.getElementById('review-comment')?.value.trim() || '';
  try {
    await api(`/reviews/${productId}`, {
      method: 'POST',
      body: JSON.stringify({ rating: STATE.reviewRating, comment })
    });
    showToast(t('review_saved'));
    /* Refresh the product's aggregate rating in the local cache too */
    await loadAndRenderReviews(productId);
    refreshProductRatingLocally(productId);
  } catch (err) {
    showToast(err.message || t('network_error'), 'error');
  }
}

async function deleteReview(reviewId, productId) {
  if (!confirm(t('confirm_delete_review'))) return;
  try {
    await api(`/reviews/${reviewId}`, { method: 'DELETE' });
    showToast(t('review_deleted'));
    if (productId) {
      await loadAndRenderReviews(productId);
      refreshProductRatingLocally(productId);
    }
  } catch (err) {
    showToast(err.message || t('network_error'), 'error');
  }
}

async function refreshProductRatingLocally(productId) {
  try {
    const data = await api(`/reviews/${productId}`);
    const p = STATE.products.find(x => x.id === productId);
    if (p) {
      p.avgRating = data.average;
      p.reviewCount = data.count;
    }
    renderProducts();
  } catch { /* non-critical */ }
}

/* ─── SEARCH ──────────────────────────────────────────── */
function setupSearch(inputId = 'search-input', resultsId = 'search-results') {
  const input   = document.getElementById(inputId);
  const results = document.getElementById(resultsId);
  if (!input) return;

  input.addEventListener('input', () => {
    const val = input.value.trim().toLowerCase();
    if (val.length < 2) { results?.classList.remove('open'); return; }

    const matches = STATE.products.filter(p =>
      (p.name && p.name.toLowerCase().includes(val)) ||
      (p.name_ku && p.name_ku.toLowerCase().includes(val)) ||
      (p.name_ar && p.name_ar.toLowerCase().includes(val))
    ).slice(0, 5);

    if (!results) return;
    if (matches.length === 0) { results.classList.remove('open'); return; }
    results.classList.add('open');
    results.innerHTML = matches.map(p => `
      <div class="search-item" onclick="goToProduct(${p.id})">
        <img src="${escapeHtml(productImage(p))}" alt="${escapeHtml(getProductName(p))}"
             onerror="this.onerror=null;this.src='${PLACEHOLDER_PRODUCT}'">
        <div class="search-item-info">
          <div class="search-item-name">${escapeHtml(getProductName(p))}</div>
          <div class="search-item-price">${formatPrice(p.price)}</div>
        </div>
      </div>
    `).join('');
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      renderProducts();
      results?.classList.remove('open');
    }
  });

  document.addEventListener('click', e => {
    if (!input.closest('.nav-search')?.contains(e.target)) {
      results?.classList.remove('open');
    }
  });
}

function goToProduct(id) {
  document.querySelectorAll('#search-results, #search-results-mobile').forEach(r => r.classList.remove('open'));
  ['search-input', 'search-input-mobile'].forEach(i => {
    const el = document.getElementById(i);
    if (el) el.value = '';
  });
  closeMobileMenu();
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => openProductModal(id), 600);
}

/* ─── LANGUAGE DROPDOWN ───────────────────────────────── */
function toggleLangMenu(dropdownId) {
  const dd = document.getElementById(dropdownId);
  if (!dd) return;
  const wasOpen = dd.classList.contains('open');
  closeAllLangMenus();
  if (!wasOpen) dd.classList.add('open');
}
function closeAllLangMenus() {
  document.querySelectorAll('.lang-dropdown.open').forEach(dd => dd.classList.remove('open'));
}
function selectLanguage(lang) {
  applyLanguage(lang);
  closeAllLangMenus();
}
document.addEventListener('click', e => {
  if (!e.target.closest('.lang-dropdown')) closeAllLangMenus();
});

/* ─── AUTH ────────────────────────────────────────────── */
function openAuth() {
  document.getElementById('auth-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  const err1 = document.getElementById('login-error');
  const err2 = document.getElementById('signup-error');
  if (err1) err1.textContent = '';
  if (err2) err2.textContent = '';
}
function closeAuth() {
  document.getElementById('auth-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email')?.value.trim();
  const pass  = document.getElementById('login-pass')?.value;
  const errEl = document.getElementById('login-error');
  if (errEl) errEl.textContent = '';

  try {
    const data = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: pass })
    });
    STATE.token = data.token;
    STATE.user  = data.user;
    localStorage.setItem('shax_token', STATE.token);
    localStorage.setItem('shax_user', JSON.stringify(STATE.user));
    closeAuth();
    updateAuthUI();
    showToast(`${t('welcome_back')}`);
    if (STATE.user.isAdmin) {
      window.location.href = 'admin/index.html';
    } else if (STATE.user.role === 'sponsor') {
      window.location.href = 'sponsor/index.html';
    }
  } catch (err) {
    if (errEl) errEl.textContent = err.message || t('invalid_credentials');
  }
}

async function handleSignup(e) {
  e.preventDefault();
  const name  = document.getElementById('signup-name')?.value.trim();
  const email = document.getElementById('signup-email')?.value.trim();
  const pass  = document.getElementById('signup-pass')?.value;
  const pass2 = document.getElementById('signup-pass2')?.value;
  const errEl = document.getElementById('signup-error');
  if (errEl) errEl.textContent = '';

  if (pass !== pass2) {
    if (errEl) errEl.textContent = t('passwords_no_match');
    return;
  }

  try {
    const data = await api('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password: pass })
    });
    STATE.token = data.token;
    STATE.user  = data.user;
    localStorage.setItem('shax_token', STATE.token);
    localStorage.setItem('shax_user', JSON.stringify(STATE.user));
    closeAuth();
    updateAuthUI();
    showToast(`${t('welcome_back')} ${STATE.user.name}! 🎉`);
  } catch (err) {
    if (errEl) errEl.textContent = err.message || t('network_error');
  }
}

function logout() {
  clearSession();
  document.getElementById('user-dropdown')?.classList.remove('open');
  showToast(t('logout') + '.');
}

function updateAuthUI() {
  const authButtons = document.getElementById('nav-auth-buttons');
  const userMenu    = document.getElementById('nav-user-menu');
  const mobileAuth  = document.getElementById('mobile-auth');
  const adminLink   = document.getElementById('admin-panel-link');

  if (STATE.user) {
    if (authButtons) authButtons.style.display = 'none';
    if (userMenu) {
      userMenu.style.display = 'flex';
      const nameEl = document.getElementById('user-name');
      if (nameEl) nameEl.textContent = STATE.user.name.split(' ')[0];
    }
    if (adminLink) adminLink.style.display = STATE.user.isAdmin ? 'flex' : 'none';
    if (mobileAuth) {
      mobileAuth.innerHTML = `<a class="mobile-nav-link" onclick="logout()">${t('logout')}</a>`;
    }
  } else {
    if (authButtons) authButtons.style.display = 'flex';
    if (userMenu) userMenu.style.display = 'none';
    if (mobileAuth) {
      mobileAuth.innerHTML = `<a class="mobile-nav-link" onclick="openAuth(); closeMobileMenu()">${t('login')} / ${t('signup')}</a>`;
    }
  }
}

/* Verify a stored token is still valid on page load, and refresh user info */
async function verifySession() {
  if (!STATE.token) return;
  try {
    const user = await api('/auth/me');
    STATE.user = user;
    localStorage.setItem('shax_user', JSON.stringify(user));
  } catch {
    clearSession();
  }
}

/* ─── CHECKOUT ────────────────────────────────────────── */
/* Captured checkout location (set by shareLocation), sent with the order. */
let checkoutLocation = { lat: null, lng: null };

function shareLocation() {
  const status = document.getElementById('co-location-status');
  const btn    = document.getElementById('co-location-btn');
  if (!('geolocation' in navigator)) {
    if (status) { status.textContent = t('location_unsupported'); status.style.color = '#e74c3c'; }
    return;
  }
  if (status) { status.textContent = t('location_getting'); status.style.color = 'var(--white-dim)'; }
  if (btn) btn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    pos => {
      checkoutLocation.lat = pos.coords.latitude;
      checkoutLocation.lng = pos.coords.longitude;
      if (status) { status.innerHTML = `<i class="fas fa-check-circle" style="color:#27ae60;margin-right:4px"></i>${t('location_shared')}`; status.style.color = '#27ae60'; }
      if (btn) { btn.disabled = false; btn.innerHTML = `<i class="fas fa-location-crosshairs" style="margin-right:6px"></i>${t('location_update')}`; }
    },
    err => {
      if (btn) btn.disabled = false;
      let msg = t('location_denied');
      if (err.code === err.TIMEOUT) msg = t('location_timeout');
      if (status) { status.textContent = msg; status.style.color = '#e74c3c'; }
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

function openCheckout() {
  if (!STATE.user) { openAuth(); showToast(t('sign_in_required'), 'error'); return; }
  if (STATE.cart.length === 0) return;

  const overlay = document.getElementById('checkout-overlay');
  const modal   = document.getElementById('checkout-modal');
  if (!overlay || !modal) return;

  const total = getCartTotal();
  const shipping = getCartShipping();
  const grandTotal = total + shipping;

  modal.innerHTML = `
    <button class="modal-close" onclick="closeCheckout()" style="position:absolute;top:16px;right:16px;">
      <i class="fas fa-times"></i>
    </button>
    <div class="section-title" style="font-size:1.4rem;margin-bottom:24px;">
      ${t('checkout_title')} <span style="color:var(--gold)">SHAX</span>
    </div>
    <div style="background:var(--gray);border-radius:8px;padding:14px;margin-bottom:20px;">
      <div style="font-size:0.78rem;letter-spacing:1px;text-transform:uppercase;color:var(--white-dim);margin-bottom:8px;">Order Summary</div>
      ${STATE.cart.map(i => {
        const p = getCartProduct(i);
        if (!p) return '';
        return `
        <div style="display:flex;justify-content:space-between;font-size:0.88rem;padding:4px 0;">
          <span>${escapeHtml(getProductName(p))} × ${i.qty} (${escapeHtml(i.size)})</span>
          <span style="color:var(--gold)">${formatPrice(p.price * i.qty)}</span>
        </div>
      `;
      }).join('')}
      <div style="display:flex;justify-content:space-between;font-size:0.85rem;padding:4px 0;color:var(--white-dim);">
        <span>${t('cart_shipping')}</span>
        <span>${shipping > 0 ? formatPrice(shipping) : t('cart_free_shipping')}</span>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.07);margin-top:10px;padding-top:10px;display:flex;justify-content:space-between;font-weight:700;">
        <span>${t('cart_total')}</span>
        <span style="color:var(--gold)">${formatPrice(grandTotal)}</span>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="form-group">
        <label class="form-label">${t('checkout_name')}</label>
        <input class="form-input" id="co-name" value="${escapeHtml(STATE.user.name)}" placeholder="${escapeHtml(t('checkout_name'))}">
      </div>
      <div class="form-group">
        <label class="form-label">${t('checkout_phone')}</label>
        <input class="form-input" id="co-phone" placeholder="${escapeHtml(t('checkout_phone'))}" type="tel">
      </div>
      <div class="form-group">
        <label class="form-label">${t('checkout_city')}</label>
        <select class="form-input" id="co-city">
          <option value="">${escapeHtml(t('checkout_choose_city'))}</option>
          <option value="Erbil">${escapeHtml(t('city_erbil'))}</option>
          <option value="Slemani">${escapeHtml(t('city_slemani'))}</option>
          <option value="Duhok">${escapeHtml(t('city_duhok'))}</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">${t('checkout_address')}</label>
        <input class="form-input" id="co-address" placeholder="${escapeHtml(t('checkout_address'))}">
      </div>
      <div class="form-group">
        <label class="form-label">${t('checkout_location')}</label>
        <button type="button" class="btn btn-outline" id="co-location-btn" onclick="shareLocation()" style="width:100%;justify-content:center">
          <i class="fas fa-location-crosshairs" style="margin-right:6px"></i>${t('checkout_send_location')}
        </button>
        <p id="co-location-status" style="font-size:0.78rem;color:var(--white-dim);margin-top:6px;text-align:center"></p>
      </div>
      <div class="form-group">
        <label class="form-label">${t('checkout_note')}</label>
        <input class="form-input" id="co-note" placeholder="${escapeHtml(t('checkout_note'))}">
      </div>
      <p style="font-size:0.8rem;color:var(--white-dim);text-align:center;">
        <i class="fas fa-paper-plane" style="color:#C9A84C;margin-right:4px;"></i> ${t('checkout_note_bot')}
      </p>
      <button class="btn btn-gold btn-lg" id="co-submit-btn" onclick="placeOrder()" style="width:100%;">
        <i class="fas fa-paper-plane"></i> ${t('checkout_submit')}
      </button>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  checkoutLocation = { lat: null, lng: null };  // fresh each time
}

function closeCheckout() {
  document.getElementById('checkout-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

async function placeOrder() {
  const name    = document.getElementById('co-name')?.value.trim();
  const phone   = document.getElementById('co-phone')?.value.trim();
  const city    = document.getElementById('co-city')?.value.trim();
  const address = document.getElementById('co-address')?.value.trim();
  const note    = document.getElementById('co-note')?.value.trim();

  if (!name || !phone || !address) {
    showToast(t('fill_required'), 'error');
    return;
  }
  if (!city) {
    showToast(t('choose_city_error'), 'error');
    return;
  }

  const items = STATE.cart.map(i => {
    const p = getCartProduct(i);
    return {
      product_id: i.productId,
      product_name: p ? getProductName(p) : 'Product',
      size: i.size,
      quantity: i.qty,
      unit_price: p ? p.price : 0
    };
  });

  const btn = document.getElementById('co-submit-btn');
  if (btn) btn.disabled = true;

  try {
    await api('/orders', {
      method: 'POST',
      body: JSON.stringify({
        customer_name: name, phone, city, address, note, items,
        latitude: checkoutLocation.lat, longitude: checkoutLocation.lng
      })
    });

    STATE.cart = [];
    saveCart();
    updateCartCount();
    renderCart();
    closeCheckout();
    showToast(t('order_success'));
  } catch (err) {
    showToast(err.message || t('order_failed'), 'error');
    if (btn) btn.disabled = false;
  }
}

/* ─── MOBILE MENU ─────────────────────────────────────── */
function toggleMobileMenu() {
  document.getElementById('mobile-menu')?.classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open');
}

/* ─── USER DROPDOWN ──────────────────────────────────── */
function toggleUserDropdown() {
  document.getElementById('user-dropdown')?.classList.toggle('open');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.user-menu-wrap')) {
    document.getElementById('user-dropdown')?.classList.remove('open');
  }
});

/* ─── HERO CARD GLOW ──────────────────────────────────── */
/* The 3D lightning rotation/spark is handled in bolt3d.js. Here we only add
   the subtle proximity glow on the card. No card-level click handler, so
   dragging/tapping the bolt never triggers a scroll. */
function setupHeroShirt() {
  const card = document.getElementById('bolt-card');
  if (!card) return;

  document.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / window.innerWidth;
    const dy = (e.clientY - cy) / window.innerHeight;
    const dist = Math.sqrt(dx * dx + dy * dy);
    card.classList.toggle('hovered', dist < 0.4);
  });
}

/* ─── SCROLL REVEAL ───────────────────────────────────── */
function setupScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.classList.add('visible');
        observer.unobserve(el.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ─── COUNTER ANIMATION ───────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let count = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = Math.floor(count) + (el.dataset.suffix || '');
      if (count >= target) clearInterval(timer);
    }, 20);
  });
}

/* ─── REAL HOMEPAGE STATS ─────────────────────────────── */
async function loadStats() {
  try {
    const stats = await api('/stats');

    const prodEl = document.getElementById('stat-products');
    const custEl = document.getElementById('stat-customers');

    if (prodEl) prodEl.dataset.count = String(stats.products ?? 0);
    if (custEl) custEl.dataset.count = String(stats.happyCustomers ?? 0);

    // If the About section is already on screen, the counter animation may have
    // already run with the placeholder 0s — re-run it now that targets are real.
    const about = document.getElementById('about');
    if (about) {
      const r = about.getBoundingClientRect();
      const visible = r.top < window.innerHeight && r.bottom > 0;
      if (visible) animateCounters();
    }
  } catch {
    // Stats are non-critical; on failure the counters just stay at 0+.
  }
}

/* ─── NAVBAR SCROLL ───────────────────────────────────── */
function setupNavbar() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    nav.style.background = window.scrollY > 60
      ? 'rgba(10,10,10,0.98)'
      : 'rgba(10,10,10,0.92)';
  });
}

/* ─── LOADER ──────────────────────────────────────────── */
function hideLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('hidden'), 800);
}

/* ─── CATEGORY SLIDER ARROWS (bound once) ─────────────── */
function setupCategoryArrows() {
  const slider = document.getElementById('cat-slider');
  document.getElementById('cat-left')?.addEventListener('click', () => {
    slider?.scrollBy({ left: -200, behavior: 'smooth' });
  });
  document.getElementById('cat-right')?.addEventListener('click', () => {
    slider?.scrollBy({ left: 200, behavior: 'smooth' });
  });
}

/* ─── INIT ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', async () => {
  await verifySession();
  await Promise.all([loadCategories(), loadProducts()]);

  hideLoader();
  applyLanguage(STATE.lang);
  setupNavbar();
  setupSearch();
  setupSearch('search-input-mobile', 'search-results-mobile');
  setupCategoryArrows();
  setupCategories();
  renderProducts();
  renderCart();
  updateCartCount();
  updateAuthUI();
  setupHeroShirt();
  setupScrollReveal();
  loadStats();

  const aboutSection = document.getElementById('about');
  if (aboutSection) {
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(aboutSection);
  }

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(tb => tb.classList.remove('active'));
      document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab)?.classList.add('active');
    });
  });

  document.getElementById('login-form')?.addEventListener('submit', handleLogin);
  document.getElementById('signup-form')?.addEventListener('submit', handleSignup);

  document.getElementById('cart-overlay')?.addEventListener('click', closeCart);

  document.getElementById('product-modal-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('product-modal-overlay')) closeProductModal();
  });

  document.getElementById('auth-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('auth-overlay')) closeAuth();
  });

  document.getElementById('checkout-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('checkout-overlay')) closeCheckout();
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });
});
