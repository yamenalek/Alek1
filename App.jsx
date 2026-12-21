import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  Globe,
  Moon,
  Sun,
  LayoutDashboard,
  Store,
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Plus,
  Trash2,
  X,
  CheckCircle,
  Truck,
  ArrowLeft,
  ArrowRight,
  Minus,
  Copy,
  LogOut,
  Printer,
  FileText,
  Gift,
  MapPin,
  Edit3,
  Heart,
  MessageCircle,
} from 'lucide-react';

// ==========================================
// DEFAULT DATA
// ==========================================
const DEFAULT_SETTINGS = {
  storeNameAr: 'متجر أليك',
  storeNameEn: 'ALEK STORE',
  exchangeRate: 14900,
  whatsapp: '963999000000',
  shamCashAddress: 'e7f51611ef4cbb4cdf1f4ff90c52868e',
  freeShippingThresholdUSD: 15,
};

const DEFAULT_CATEGORIES = [
  { id: 'all', nameAr: 'الكل', nameEn: 'All' },
  { id: 'gifts', nameAr: 'هدايا', nameEn: 'Gifts' },
  { id: 'accessories', nameAr: 'إكسسوارات', nameEn: 'Accessories' },
  { id: 'personal_care', nameAr: 'عناية شخصية', nameEn: 'Personal Care' },
  { id: 'perfumes', nameAr: 'عطور / أطقم', nameEn: 'Perfumes & Sets' },
];

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    category: 'gifts',
    nameAr: 'صندوق هدايا أليك الفاخر',
    nameEn: 'ALEK Luxury Gift Box',
    priceUSD: 35,
    discount: 10,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
  },
  {
    id: 2,
    category: 'accessories',
    nameAr: 'سوار ذهبي ناعم مع علبة مخمل',
    nameEn: 'Gold Bracelet with Velvet Box',
    priceUSD: 28,
    discount: 0,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
  },
  {
    id: 3,
    category: 'perfumes',
    nameAr: 'طقم عطر عود ملكي 100مل',
    nameEn: 'Royal Oud Perfume Set',
    priceUSD: 55,
    discount: 15,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
  },
  {
    id: 4,
    category: 'personal_care',
    nameAr: 'مجموعة عناية بالبشرة فاخرة',
    nameEn: 'Luxury Skincare Gift Set',
    priceUSD: 42,
    discount: 5,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80',
  },
  {
    id: 5,
    category: 'accessories',
    nameAr: 'ساعة يد كلاسيكية ذهبية',
    nameEn: 'Classic Gold Wristwatch',
    priceUSD: 78,
    discount: 0,
    stock: 6,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80',
  },
  {
    id: 6,
    category: 'gifts',
    nameAr: 'حقيبة جلدية أنيقة مع تغليف هدية',
    nameEn: 'Leather Bag Gift Edition',
    priceUSD: 48,
    discount: 10,
    stock: 9,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
  },
];

const DEFAULT_SHIPPING = [
  { id: 'aleppo', nameAr: 'حلب', nameEn: 'Aleppo', feeSYP: 20000 },
  { id: 'homs', nameAr: 'حمص', nameEn: 'Homs', feeSYP: 20000 },
  { id: 'hama', nameAr: 'حماة', nameEn: 'Hama', feeSYP: 20000 },
  { id: 'latakia', nameAr: 'اللاذقية', nameEn: 'Latakia', feeSYP: 20000 },
  { id: 'tartus', nameAr: 'طرطوس', nameEn: 'Tartus', feeSYP: 20000 },
  { id: 'sweida', nameAr: 'السويداء', nameEn: 'Sweida', feeSYP: 20000 },
  { id: 'daraa', nameAr: 'درعا', nameEn: 'Daraa', feeSYP: 20000 },
  { id: 'deirezzor', nameAr: 'دير الزور', nameEn: 'Deir ez-Zor', feeSYP: 20000 },
];

const DAMASCUS_ZONES = [
  { id: 'mazzeh', nameAr: 'المزة', nameEn: 'Al-Mazzeh', feeSYP: 10000, lat: 33.5041, lng: 36.2564 },
  { id: 'malki', nameAr: 'المالكي', nameEn: 'Al-Malki', feeSYP: 10000, lat: 33.5162, lng: 36.2778 },
  { id: 'aburummaneh', nameAr: 'أبو رمانة', nameEn: 'Abu Rummaneh', feeSYP: 10000, lat: 33.5186, lng: 36.2845 },
  { id: 'kafrsouseh', nameAr: 'كفرسوسة', nameEn: 'Kafr Souseh', feeSYP: 12000, lat: 33.4956, lng: 36.2715 },
  { id: 'babtouma', nameAr: 'باب توما', nameEn: 'Bab Touma', feeSYP: 15000, lat: 33.5126, lng: 36.3168 },
  { id: 'barzeh', nameAr: 'مساكن برزة', nameEn: 'Masaken Barzeh', feeSYP: 18000, lat: 33.5515, lng: 36.3132 },
  { id: 'jaramana', nameAr: 'جرمانا', nameEn: 'Jaramana', feeSYP: 20000, lat: 33.4894, lng: 36.3512 },
  { id: 'dummar', nameAr: 'مشروع دمر', nameEn: 'Mashrou Dummar', feeSYP: 20000, lat: 33.5322, lng: 36.2248 },
];

const DEFAULT_ORDERS = [
  {
    id: 'ORD-1001',
    customerName: 'سارة الأحمد',
    phone: '0944123456',
    deliveryType: 'damascus',
    address: 'توصيل دمشق - المزة - فيلات شرقية بناء 14',
    locationUrl: 'https://www.google.com/maps?q=33.5041,36.2564',
    date: '2026-12-21',
    items: [
      {
        id: 1,
        nameAr: 'صندوق هدايا أليك الفاخر',
        nameEn: 'ALEK Luxury Gift Box',
        image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
        priceUSD: 31.5,
        qty: 1,
      },
    ],
    shippingFeeSYP: 10000,
    shippingFeeUSD: 10000 / 14900,
    totalUSD: 31.5 + 10000 / 14900,
    currency: 'SYP',
    exchangeRate: 14900,
    status: 'preparing',
    paymentMethod: 'sham',
    txRef: 'SHM-998811',
    receiptImage: '',
    isGift: true,
    recipientName: 'لينا الخطيب',
    recipientPhone: '0933654321',
    giftMessage: 'كل عام وأنتِ بخير وسعادة يا أغلى الناس ❤️',
    hidePrices: true,
  },
];

const ORDER_STATUSES = [
  { id: 'pending', labelAr: 'قيد المراجعة', labelEn: 'Pending' },
  { id: 'confirmed', labelAr: 'تم تأكيد التحويل', labelEn: 'Transfer Confirmed' },
  { id: 'preparing', labelAr: 'جاري التجهيز', labelEn: 'Preparing' },
  { id: 'shipping', labelAr: 'مع الشوفير / شركة الشحن', labelEn: 'Out for Delivery' },
  { id: 'delivered', labelAr: 'تم التسليم', labelEn: 'Delivered' },
];

function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [key, state]);

  return [state, setState];
}

// ==========================================
// INLINE SVG LOGO MARK (Gift Box + Bow + AS + Sparkle)
// ==========================================
function AlekLogoMark({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Ribbon Bow */}
      <path d="M50 22 C43 10, 26 8, 28 20 C30 26, 44 25, 50 22 Z M33 19 C32 14, 41 14, 45 20 C41 21, 34 21, 33 19 Z" />
      <path d="M50 22 C57 10, 74 8, 72 20 C70 26, 56 25, 50 22 Z M67 19 C68 14, 59 14, 55 20 C59 21, 66 21, 67 19 Z" />
      {/* Gift Bag Frame & Monogram */}
      <path d="M25 25 H46 L42 32 H30 L21 76 L14 78 L25 25 Z" />
      <path d="M54 25 H75 L82 60 H76 L70 32 H54 Z" />
      {/* Stylized 'A' */}
      <path d="M20 82 L49 26 L56 29 L31 76 L58 63 L60 70 L20 82 Z" />
      {/* Stylized 'S' */}
      <path d="M74 34 C60 28, 49 36, 52 47 C54 55, 72 58, 75 69 C78 82, 60 88, 45 77 L50 71 C60 79, 71 76, 69 69 C67 62, 50 60, 46 48 C43 36, 55 23, 74 28 Z" />
      {/* Sparkle */}
      <path d="M65 36 L67.2 41.8 L73 44 L67.2 46.2 L65 52 L62.8 46.2 L57 44 L62.8 41.8 Z" />
    </svg>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useLocalStorage('alek_dark', false);
  const [currency, setCurrency] = useLocalStorage('alek_currency', 'SYP');
  const [settings, setSettings] = useLocalStorage('alek_settings', DEFAULT_SETTINGS);
  const [products, setProducts] = useLocalStorage('alek_products', DEFAULT_PRODUCTS);
  const [orders, setOrders] = useLocalStorage('alek_orders', DEFAULT_ORDERS);
  const [damascusZones, setDamascusZones] = useLocalStorage('alek_damascus_zones', DAMASCUS_ZONES);
  const [cart, setCart] = useLocalStorage('alek_cart', []);

  const [view, setView] = useState(() => (window.location.hash === '#admin' ? 'admin' : 'home'));
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Checkout state
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    phone: '',
    deliveryType: 'damascus',
    damascusZone: damascusZones[0]?.id || 'mazzeh',
    province: 'aleppo',
    address: '',
    locationUrl: '',
    txRef: '',
    receiptImage: '',
    isGift: false,
    recipientName: '',
    recipientPhone: '',
    giftMessage: '',
    hidePrices: true,
  });
  const [locLoading, setLocLoading] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  // Track order state
  const [trackInput, setTrackInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(undefined);

  // Admin state
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminPass, setAdminPass] = useState('admin123');
  const [adminTab, setAdminTab] = useState('orders');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [prodForm, setProdForm] = useState({
    nameAr: '',
    category: 'gifts',
    priceUSD: '',
    discount: 0,
    stock: 10,
    image: '',
  });
  const [newZone, setNewZone] = useState({ nameAr: '', feeSYP: 15000, lat: 33.5138, lng: 36.2765 });
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [receiptModalImage, setReceiptModalImage] = useState(null);

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#admin') setView('admin');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const navigateTo = (target) => {
    setView(target);
    if (target === 'admin') {
      window.location.hash = 'admin';
    } else if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getDiscountedUSD = (p) => p.priceUSD * (1 - (p.discount || 0) / 100);

  const formatPrice = (usd, overrideCurr = currency, rate = settings.exchangeRate) => {
    if (overrideCurr === 'SYP') {
      const syp = Math.round((usd * rate) / 500) * 500;
      return `${syp.toLocaleString('en-US')} ل.س`;
    }
    return `$${Number(usd).toFixed(2)}`;
  };

  const formatDualPrice = (usd) => {
    const syp = Math.round((usd * settings.exchangeRate) / 500) * 500;
    return {
      usd: `$${Number(usd).toFixed(2)}`,
      syp: `${syp.toLocaleString('en-US')} ل.س`,
    };
  };

  const addToCart = (product) => {
    const priceUSD = getDiscountedUSD(product);
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          id: product.id,
          nameAr: product.nameAr,
          nameEn: product.nameEn,
          image: product.image,
          priceUSD,
          qty: 1,
        },
      ];
    });
    showToast('تمت إضافة المنتج إلى السلة بنجاح');
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartSubtotalUSD = cart.reduce((sum, i) => sum + i.priceUSD * i.qty, 0);
  const freeShippingThresholdUSD = Number(settings.freeShippingThresholdUSD ?? 15);
  const qualifiesFreeShipping =
    freeShippingThresholdUSD > 0 && cartSubtotalUSD >= freeShippingThresholdUSD;
  const remainingForFreeShippingUSD = Math.max(0, freeShippingThresholdUSD - cartSubtotalUSD);
  const freeShippingProgress =
    freeShippingThresholdUSD > 0
      ? Math.min(100, Math.round((cartSubtotalUSD / freeShippingThresholdUSD) * 100))
      : 100;
  const selectedDamascusZone =
    damascusZones.find((z) => z.id === checkoutForm.damascusZone) ||
    damascusZones[0] || { id: 'default', nameAr: 'دمشق', feeSYP: 15000 };
  const baseShippingFeeSYP =
    checkoutForm.deliveryType === 'damascus' ? selectedDamascusZone.feeSYP : 20000;
  const currentShippingFeeSYP = qualifiesFreeShipping ? 0 : baseShippingFeeSYP;
  const currentShippingFeeUSD = currentShippingFeeSYP / (settings.exchangeRate || 14900);
  const cartTotalUSD = cartSubtotalUSD + currentShippingFeeUSD;

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.nameAr.toLowerCase().includes(q) ||
        (p.nameEn || '').toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      showToast('متصفحك لا يدعم تحديد الموقع تلقائياً');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

        let nearest = null;
        let minDist = Infinity;
        damascusZones.forEach((zone) => {
          if (zone.lat != null && zone.lng != null) {
            const dist = Math.hypot(zone.lat - latitude, zone.lng - longitude);
            if (dist < minDist) {
              minDist = dist;
              nearest = zone;
            }
          }
        });

        let detectedArea = '';
        try {
          const resp = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=ar`,
            { headers: { Accept: 'application/json' } }
          );
          if (resp.ok) {
            const geoData = await resp.json();
            const addr = geoData?.address || {};
            detectedArea =
              addr.neighbourhood ||
              addr.suburb ||
              addr.quarter ||
              addr.city_district ||
              addr.town ||
              addr.city ||
              '';
          }
        } catch (_) {}

        setCheckoutForm((prev) => ({
          ...prev,
          locationUrl: mapsUrl,
          ...(nearest ? { damascusZone: nearest.id } : {}),
          ...(detectedArea ? { address: detectedArea } : {}),
        }));
        setLocLoading(false);

        if (detectedArea) {
          showToast(`تم تحديد الموقع: ${detectedArea}`);
        } else if (nearest) {
          showToast(
            `تم تحديد: ${nearest.nameAr} — التوصيل: ${nearest.feeSYP.toLocaleString('en-US')} ل.س`
          );
        } else {
          showToast('تم حفظ موقعك بنجاح للشوفير');
        }
      },
      () => {
        setLocLoading(false);
        showToast('تعذّر الوصول للموقع، تأكد من تفعيل GPS في الجهاز');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleReceiptUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setCheckoutForm((prev) => ({ ...prev, receiptImage: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const id = `ORD-${1000 + orders.length + 1}`;
    const provinceObj = DEFAULT_SHIPPING.find((s) => s.id === checkoutForm.province);
    const locationLabel =
      checkoutForm.deliveryType === 'damascus'
        ? `توصيل دمشق - ${selectedDamascusZone.nameAr}${checkoutForm.address ? ` - ${checkoutForm.address}` : ''}`
        : `شحن محافظات - ${provinceObj?.nameAr || ''}`;

    const newOrder = {
      id,
      customerName: checkoutForm.fullName,
      phone: checkoutForm.phone,
      deliveryType: checkoutForm.deliveryType,
      address: locationLabel,
      locationUrl: checkoutForm.deliveryType === 'damascus' ? checkoutForm.locationUrl : '',
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      shippingFeeSYP: currentShippingFeeSYP,
      shippingFeeUSD: currentShippingFeeUSD,
      totalUSD: cartTotalUSD,
      currency,
      exchangeRate: settings.exchangeRate,
      status: 'pending',
      paymentMethod: 'sham',
      txRef: checkoutForm.txRef,
      receiptImage: checkoutForm.receiptImage,
      isGift: checkoutForm.isGift,
      recipientName: checkoutForm.isGift ? checkoutForm.recipientName : '',
      recipientPhone: checkoutForm.isGift ? checkoutForm.recipientPhone : '',
      giftMessage: checkoutForm.isGift ? checkoutForm.giftMessage : '',
      hidePrices: checkoutForm.isGift ? checkoutForm.hidePrices : false,
    };

    setOrders([newOrder, ...orders]);
    setLastOrder(newOrder);
    setCart([]);
    setCheckoutForm({
      fullName: '',
      phone: '',
      deliveryType: 'damascus',
      damascusZone: damascusZones[0]?.id || 'mazzeh',
      province: 'aleppo',
      address: '',
      locationUrl: '',
      txRef: '',
      receiptImage: '',
      isGift: false,
      recipientName: '',
      recipientPhone: '',
      giftMessage: '',
      hidePrices: true,
    });
    navigateTo('success');
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!prodForm.nameAr.trim()) return;
    if (editingProduct) {
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                nameAr: prodForm.nameAr,
                category: prodForm.category,
                priceUSD: Number(prodForm.priceUSD) || 10,
                discount: Number(prodForm.discount) || 0,
                stock: Number(prodForm.stock) || 1,
                image:
                  prodForm.image.trim() ||
                  p.image ||
                  'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
              }
            : p
        )
      );
      showToast('تم تحديث المنتج بنجاح');
    } else {
      const created = {
        id: Date.now(),
        nameAr: prodForm.nameAr,
        nameEn: prodForm.nameAr,
        category: prodForm.category,
        priceUSD: Number(prodForm.priceUSD) || 10,
        discount: Number(prodForm.discount) || 0,
        stock: Number(prodForm.stock) || 10,
        image:
          prodForm.image.trim() ||
          'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
      };
      setProducts([created, ...products]);
      showToast('تمت إضافة المنتج بنجاح');
    }
    setShowAddModal(false);
    setEditingProduct(null);
    setProdForm({ nameAr: '', category: 'gifts', priceUSD: '', discount: 0, stock: 10, image: '' });
  };

  const getStatusLabel = (statusId) => {
    const found = ORDER_STATUSES.find((s) => s.id === statusId);
    return found ? found.labelAr : statusId;
  };

  // Build pre-filled WhatsApp confirmation URL for a placed order
  const buildWhatsAppOrderUrl = (order) => {
    const cleanPhone = String(settings.whatsapp || '963999000000').replace(/\D/g, '');
    const totalSyp = formatPrice(order.totalUSD, 'SYP', order.exchangeRate);
    const totalUsd = formatPrice(order.totalUSD, 'USD', order.exchangeRate);

    const lines = [
      `مرحباً متجر أليك (ALEK STORE) 👋`,
      `أرغب بتأكيد طلبي رقم: *${order.id}*`,
      `الاسم: ${order.customerName}`,
      `المبلغ الإجمالي: ${totalSyp} (${totalUsd})`,
      `طريقة التوصيل والعنوان: ${order.address}`,
    ];

    if (order.locationUrl) {
      lines.push(`رابط الموقع (GPS): ${order.locationUrl}`);
    }
    if (order.txRef) {
      lines.push(`رقم عملية شام كاش: ${order.txRef}`);
    }
    if (order.isGift) {
      lines.push(`🎁 *طلب هدية*`);
      lines.push(`اسم المستلم: ${order.recipientName}`);
      lines.push(`رقم المستلم: ${order.recipientPhone}`);
      if (order.giftMessage) {
        lines.push(`رسالة الإهداء: ${order.giftMessage}`);
      }
    }

    lines.push(`تم رفع إشعار التحويل عبر الموقع، بانتظار التأكيد السريع. شكراً لكم! ✨`);
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  // Styling tokens
  const bgPage = darkMode ? 'bg-[#17120F] text-[#F7EFE1]' : 'bg-[#FAF7F2] text-[#422714]';
  const bgCard = darkMode
    ? 'bg-[#241C17] border-[#3A2E26] text-[#F7EFE1]'
    : 'bg-white border-[#E7DAC6] text-[#422714]';
  const textMuted = darkMode ? 'text-[#C2B09E]' : 'text-[#7C5A40]';
  const inputStyle = darkMode
    ? 'bg-[#17120F] border-[#3A2E26] text-[#F7EFE1] placeholder-[#8A7765] focus:border-[#C29B61]'
    : 'bg-[#FAF7F2] border-[#E7DAC6] text-[#422714] placeholder-[#9B7B62] focus:border-[#C29B61]';

  return (
    <div dir="rtl" className={`min-h-screen font-sans transition-colors duration-200 ${bgPage}`}>
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[120] px-5 py-2.5 rounded-full bg-[#C29B61] text-[#17120F] font-bold text-sm shadow-xl flex items-center gap-2 whitespace-nowrap">
          <CheckCircle className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* ==========================================
          ADMIN DASHBOARD (#admin)
      ========================================== */}
      {view === 'admin' ? (
        !isAdminAuth ? (
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className={`w-full max-w-md rounded-3xl border p-7 shadow-2xl ${bgCard}`}>
              <div className="flex flex-col items-center text-center mb-6">
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-3 shadow-md ${
                    darkMode
                      ? 'bg-[#17120F] border border-[#C29B61]/40 text-[#F7EFE1]'
                      : 'bg-[#422714] text-[#F7EFE1]'
                  }`}
                >
                  <AlekLogoMark className="w-12 h-12" />
                </div>
                <h1 className="text-2xl font-black">لوحة تحكم ALEK STORE</h1>
                <p className={`text-xs mt-1 ${textMuted}`}>
                  أدخل كلمة المرور للدخول (الافتراضية: <strong dir="ltr">admin123</strong>)
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminPass.trim() === 'admin123') {
                    setIsAdminAuth(true);
                  } else {
                    showToast('كلمة المرور غير صحيحة');
                  }
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold block mb-1.5">كلمة المرور</label>
                  <input
                    type="password"
                    dir="ltr"
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${inputStyle}`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#422714] hover:bg-[#2F1B0D] text-[#F7EFE1] font-bold transition-colors shadow-md"
                >
                  دخول إلى لوحة التحكم
                </button>
              </form>
              <button
                onClick={() => navigateTo('home')}
                className={`w-full mt-3 py-2.5 rounded-xl border text-sm font-bold ${bgCard}`}
              >
                العودة إلى المتجر
              </button>
            </div>
          </div>
        ) : (
          <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Sidebar */}
            <aside className={`lg:w-64 border-b lg:border-b-0 lg:border-l p-4 flex flex-col gap-3 ${bgCard}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 font-black text-base text-[#C29B61]">
                  <LayoutDashboard className="w-5 h-5" />
                  <span>إدارة متجر أليك</span>
                </div>
                <button
                  onClick={() => navigateTo('home')}
                  className="lg:hidden px-3 py-1 rounded-lg text-xs border border-[#C29B61]/50 text-[#C29B61] font-bold"
                >
                  المتجر
                </button>
              </div>

              <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                {[
                  { id: 'orders', label: `الطلبات (${orders.length})`, icon: ShoppingCart },
                  { id: 'products', label: `المنتجات (${products.length})`, icon: Package },
                  { id: 'settings', label: 'الإعدادات ومناطق التوصيل', icon: DollarSign },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setAdminTab(tab.id)}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${
                        adminTab === tab.id
                          ? 'bg-[#C29B61] text-[#17120F]'
                          : `${textMuted} hover:bg-[#C29B61]/15 hover:text-[#C29B61]`
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className={`mt-auto hidden lg:flex flex-col gap-2 pt-4 border-t ${darkMode ? 'border-[#3A2E26]' : 'border-[#E7DAC6]'}`}>
                <div className={`p-3 rounded-xl text-xs ${darkMode ? 'bg-[#17120F]' : 'bg-[#FAF7F2]'}`}>
                  <div className={textMuted}>إجمالي الطلبات</div>
                  <div className="text-lg font-black text-[#C29B61] flex items-center gap-1 mt-0.5">
                    <TrendingUp className="w-4 h-4" />
                    <span>{formatPrice(orders.reduce((s, o) => s + o.totalUSD, 0), 'USD')}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigateTo('home')}
                  className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border ${bgCard}`}
                >
                  <Store className="w-4 h-4 text-[#C29B61]" />
                  <span>العودة للمتجر</span>
                </button>
                <button
                  onClick={() => {
                    setIsAdminAuth(false);
                    navigateTo('home');
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-red-500 hover:bg-red-500/10"
                >
                  <LogOut className="w-4 h-4" />
                  <span>تسجيل الخروج</span>
                </button>
              </div>
            </aside>

            {/* Admin Main */}
            <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
              {adminTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-2xl font-black">إدارة الطلبات</h2>
                    <span className={`text-xs font-bold ${textMuted}`}>
                      سعر الصرف: 1$ = {settings.exchangeRate.toLocaleString('en-US')} ل.س
                    </span>
                  </div>
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div key={order.id} className={`p-4 rounded-2xl border space-y-3 shadow-sm ${bgCard}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-black text-[#C29B61]">{order.id}</span>
                            <span className="font-bold">{order.customerName}</span>
                            <span className={`text-xs ${textMuted}`} dir="ltr">
                              {order.phone}
                            </span>
                            {order.isGift && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-500/15 text-pink-600 text-xs font-black">
                                <Gift className="w-3.5 h-3.5" />
                                طلب هدية
                              </span>
                            )}
                          </div>
                          <select
                            value={order.status}
                            onChange={(e) =>
                              setOrders(
                                orders.map((o) =>
                                  o.id === order.id ? { ...o, status: e.target.value } : o
                                )
                              )
                            }
                            className={`px-3 py-1.5 rounded-xl border text-xs font-bold outline-none ${inputStyle}`}
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st.id} value={st.id}>
                                {st.labelAr}
                              </option>
                            ))}
                          </select>
                        </div>

                        {order.isGift && (
                          <div className={`p-3 rounded-xl border text-xs space-y-1 ${darkMode ? 'bg-pink-950/20 border-pink-500/30' : 'bg-pink-50 border-pink-200'}`}>
                            <div className="font-black text-pink-600">
                              بيانات مستلم الهدية: {order.recipientName} —{' '}
                              <span dir="ltr">{order.recipientPhone}</span>
                            </div>
                            {order.giftMessage && (
                              <div className="italic text-[#422714] dark:text-[#F7EFE1]">
                                رسالة بطاقة الإهداء: "{order.giftMessage}"
                              </div>
                            )}
                            {order.hidePrices && (
                              <div className="text-[11px] font-bold text-pink-700 dark:text-pink-400">
                                ملاحظة: تم تفعيل خيار إخفاء الأسعار من الفاتورة الورقية للهدية.
                              </div>
                            )}
                          </div>
                        )}

                        <div className={`text-xs flex flex-wrap gap-3 items-center justify-between ${textMuted}`}>
                          <div className="flex flex-wrap gap-3 items-center">
                            <span>{order.address}</span>
                            <span className="font-black text-emerald-600">
                              {formatPrice(order.totalUSD, 'SYP', order.exchangeRate)} (
                              {formatPrice(order.totalUSD, 'USD')})
                            </span>
                            {order.txRef && (
                              <span className="font-bold text-[#C29B61]">
                                رقم العملية: {order.txRef}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            {order.locationUrl && (
                              <a
                                href={order.locationUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600/15 text-blue-600 font-bold text-xs"
                              >
                                <MapPin className="w-3.5 h-3.5" />
                                موقع الشوفير
                              </a>
                            )}
                            {order.receiptImage && (
                              <button
                                type="button"
                                onClick={() => setReceiptModalImage(order.receiptImage)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600/15 text-emerald-600 font-bold text-xs hover:bg-emerald-600/25 transition-colors"
                              >
                                إشعار شام كاش
                              </button>
                            )}
                            <button
                              onClick={() => setInvoiceOrder(order)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C29B61] hover:bg-[#b08a50] text-[#17120F] font-bold text-xs"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              عرض / طباعة الفاتورة
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === 'products' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-2xl font-black">المنتجات</h2>
                    <button
                      onClick={() => {
                        setEditingProduct(null);
                        setProdForm({
                          nameAr: '',
                          category: 'gifts',
                          priceUSD: '',
                          discount: 0,
                          stock: 10,
                          image: '',
                        });
                        setShowAddModal(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#C29B61] hover:bg-[#b08a50] text-[#17120F] font-bold text-sm flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>إضافة منتج جديد</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {products.map((p) => {
                      const dual = formatDualPrice(p.priceUSD);
                      return (
                        <div key={p.id} className={`rounded-2xl border p-3 flex gap-3 items-center ${bgCard}`}>
                          <img
                            src={p.image}
                            alt={p.nameAr}
                            className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E7DAC6]"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-sm truncate">{p.nameAr}</div>
                            <div className="text-[#C29B61] font-bold text-xs">
                              {dual.usd} • {dual.syp}
                            </div>
                            <div className={`text-[11px] ${textMuted}`}>
                              المخزون: {p.stock} {p.discount > 0 ? `• خصم ${p.discount}%` : ''}
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <button
                              onClick={() => {
                                setEditingProduct(p);
                                setProdForm({
                                  nameAr: p.nameAr,
                                  category: p.category,
                                  priceUSD: p.priceUSD,
                                  discount: p.discount || 0,
                                  stock: p.stock || 10,
                                  image: p.image,
                                });
                                setShowAddModal(true);
                              }}
                              className="p-1.5 rounded-lg text-[#C29B61] hover:bg-[#C29B61]/10"
                              title="تعديل"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setProducts(products.filter((x) => x.id !== p.id))}
                              className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                              title="حذف"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {adminTab === 'settings' && (
                <div className="max-w-2xl space-y-5">
                  <h2 className="text-2xl font-black">الإعدادات ومناطق التوصيل</h2>
                  <div className={`p-5 rounded-2xl border space-y-4 ${bgCard}`}>
                    <div>
                      <label className="text-sm font-bold block mb-2">سعر صرف الدولار (ل.س)</label>
                      <input
                        type="number"
                        value={settings.exchangeRate}
                        onChange={(e) =>
                          setSettings({ ...settings, exchangeRate: Number(e.target.value) || 14900 })
                        }
                        className={`w-full px-4 py-2.5 rounded-xl border font-bold outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold block mb-2">عنوان محفظة شام كاش</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.shamCashAddress}
                        onChange={(e) =>
                          setSettings({ ...settings, shamCashAddress: e.target.value })
                        }
                        className={`w-full px-4 py-2.5 rounded-xl border font-mono text-xs outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold block mb-2">
                        رقم واتساب المتجر (مع رمز الدولة، بدون +)
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        placeholder="963999000000"
                        value={settings.whatsapp}
                        onChange={(e) =>
                          setSettings({ ...settings, whatsapp: e.target.value })
                        }
                        className={`w-full px-4 py-2.5 rounded-xl border font-mono text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold block mb-2">
                        حد التوصيل المجاني (بالدولار $ — ضع 0 لإيقافه)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={settings.freeShippingThresholdUSD ?? 15}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            freeShippingThresholdUSD: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className={`w-full px-4 py-2.5 rounded-xl border font-bold outline-none ${inputStyle}`}
                      />
                    </div>
                    <button
                      onClick={() => showToast('تم حفظ الإعدادات بنجاح')}
                      className="px-6 py-2.5 rounded-xl bg-[#422714] text-[#F7EFE1] font-bold text-sm"
                    >
                      حفظ التغييرات
                    </button>
                  </div>

                  {/* Damascus Zones Management */}
                  <div className={`p-5 rounded-2xl border space-y-4 ${bgCard}`}>
                    <h3 className="text-lg font-black">إدارة مناطق وأسعار توصيل دمشق</h3>
                    <div className="space-y-2 max-h-80 overflow-y-auto pl-1">
                      {damascusZones.map((zone) => (
                        <div
                          key={zone.id}
                          className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${
                            darkMode ? 'bg-[#17120F] border-[#3A2E26]' : 'bg-[#FAF7F2] border-[#E7DAC6]'
                          }`}
                        >
                          <div className="font-bold text-sm">{zone.nameAr}</div>
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              value={zone.feeSYP}
                              onChange={(e) =>
                                setDamascusZones(
                                  damascusZones.map((z) =>
                                    z.id === zone.id ? { ...z, feeSYP: Number(e.target.value) || 0 } : z
                                  )
                                )
                              }
                              className={`w-28 px-2.5 py-1.5 rounded-lg border text-xs font-bold outline-none ${inputStyle}`}
                            />
                            <span className={`text-xs font-bold ${textMuted}`}>ل.س</span>
                            <button
                              type="button"
                              onClick={() => {
                                if (damascusZones.length <= 1) {
                                  showToast('يجب إبقاء منطقة واحدة على الأقل');
                                  return;
                                }
                                setDamascusZones(damascusZones.filter((z) => z.id !== zone.id));
                                showToast('تم حذف المنطقة');
                              }}
                              className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newZone.nameAr.trim()) return;
                        setDamascusZones([
                          ...damascusZones,
                          {
                            id: `zone_${Date.now()}`,
                            nameAr: newZone.nameAr.trim(),
                            nameEn: newZone.nameAr.trim(),
                            feeSYP: Number(newZone.feeSYP) || 15000,
                            lat: Number(newZone.lat) || 33.5138,
                            lng: Number(newZone.lng) || 36.2765,
                          },
                        ]);
                        setNewZone({ nameAr: '', feeSYP: 15000, lat: 33.5138, lng: 36.2765 });
                        showToast('تمت إضافة المنطقة بنجاح');
                      }}
                      className={`pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-2.5 ${
                        darkMode ? 'border-[#3A2E26]' : 'border-[#E7DAC6]'
                      }`}
                    >
                      <input
                        required
                        placeholder="اسم المنطقة (مثلاً: الدويلعة)"
                        value={newZone.nameAr}
                        onChange={(e) => setNewZone({ ...newZone, nameAr: e.target.value })}
                        className={`px-3 py-2 rounded-xl border text-xs outline-none ${inputStyle}`}
                      />
                      <input
                        required
                        type="number"
                        placeholder="سعر التوصيل (ل.س)"
                        value={newZone.feeSYP}
                        onChange={(e) => setNewZone({ ...newZone, feeSYP: e.target.value })}
                        className={`px-3 py-2 rounded-xl border text-xs outline-none ${inputStyle}`}
                      />
                      <button
                        type="submit"
                        className="sm:col-span-2 py-2.5 rounded-xl bg-[#C29B61] hover:bg-[#b08a50] text-[#17120F] font-bold text-xs flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        <span>إضافة منطقة جديدة</span>
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </main>
          </div>
        )
      ) : (
        /* ==========================================
           STOREFRONT VIEW
        ========================================== */
        <div className="flex flex-col min-h-screen pb-16 md:pb-0">
          {/* Header */}
          <header
            className={`sticky top-0 z-40 border-b backdrop-blur-md ${
              darkMode
                ? 'bg-[#17120F]/90 border-[#3A2E26]'
                : 'bg-[#F7EFE1]/90 border-[#E7DAC6]'
            }`}
          >
            <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => navigateTo('home')}
                className="flex items-center gap-2.5 shrink-0"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${
                    darkMode
                      ? 'bg-[#241C17] border border-[#C29B61]/40 text-[#F7EFE1]'
                      : 'bg-[#422714] text-[#F7EFE1]'
                  }`}
                >
                  <AlekLogoMark className="w-7 h-7" />
                </div>
                <div className="text-right leading-tight">
                  <div className="font-black text-base tracking-wide">متجر أليك</div>
                  <div className="text-[10px] tracking-[0.22em] text-[#C29B61] font-bold">
                    ALEK STORE
                  </div>
                </div>
              </button>

              <nav className="hidden md:flex items-center gap-6 text-sm font-bold">
                <button
                  onClick={() => navigateTo('home')}
                  className={view === 'home' ? 'text-[#C29B61]' : textMuted}
                >
                  الرئيسية
                </button>
                <button
                  onClick={() => navigateTo('shop')}
                  className={view === 'shop' ? 'text-[#C29B61]' : textMuted}
                >
                  المتجر
                </button>
                <button
                  onClick={() => navigateTo('track')}
                  className={view === 'track' ? 'text-[#C29B61]' : textMuted}
                >
                  تتبع الطلب
                </button>
              </nav>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  onClick={() => setCurrency(currency === 'SYP' ? 'USD' : 'SYP')}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-black transition-colors ${bgCard}`}
                >
                  {currency}
                </button>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-1.5 rounded-lg border transition-colors ${bgCard}`}
                  title="الوضع الليلي"
                >
                  {darkMode ? (
                    <Sun className="w-4 h-4 text-[#C29B61]" />
                  ) : (
                    <Moon className="w-4 h-4 text-[#422714]" />
                  )}
                </button>
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-2 rounded-xl bg-[#422714] hover:bg-[#2F1B0D] text-[#F7EFE1] shadow-md shrink-0"
                  aria-label="السلة"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-600 text-white text-[10px] font-black flex items-center justify-center border-2 border-white">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </header>

          {/* Free Shipping Promo Bar */}
          {freeShippingThresholdUSD > 0 && (
            <div
              className={`border-b px-3 py-2 text-xs font-bold ${
                darkMode
                  ? 'bg-[#241C17] border-[#3A2E26] text-[#F7EFE1]'
                  : 'bg-[#EFE3CE] border-[#E7DAC6] text-[#422714]'
              }`}
            >
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 text-center">
                <Truck className="w-4 h-4 text-[#C29B61] shrink-0" />
                {qualifiesFreeShipping ? (
                  <span className="text-emerald-700 dark:text-emerald-400 font-black">
                    مبروك! طلبتك تجاوزت ${freeShippingThresholdUSD} — التوصيل مجاني بالكامل 🎉
                  </span>
                ) : (
                  <span>
                    توصيل مجاني للطلبات فوق{' '}
                    <span className="text-[#C29B61] font-black">${freeShippingThresholdUSD}</span>
                    {cartSubtotalUSD > 0 && (
                      <>
                        {' '}
                        • أضف{' '}
                        <span className="font-black">
                          {formatPrice(remainingForFreeShippingUSD)}
                        </span>{' '}
                        لتحصل عليه مجاناً
                      </>
                    )}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5 pb-10">
            {view === 'home' && (
              <div className="space-y-8">
                {/* Hero Banner */}
                <section
                  className={`relative rounded-3xl overflow-hidden border p-6 sm:p-10 md:p-14 shadow-sm ${
                    darkMode
                      ? 'bg-gradient-to-br from-[#241C17] via-[#17120F] to-[#241C17] border-[#3A2E26]'
                      : 'bg-gradient-to-br from-[#F7EFE1] via-[#EFE3CE] to-[#F7EFE1] border-[#E7DAC6]'
                  }`}
                >
                  <div className="max-w-xl space-y-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C29B61]/20 border border-[#C29B61]/40 text-xs font-bold text-[#422714] dark:text-[#C29B61]">
                      <Gift className="w-3.5 h-3.5" />
                      هدايا، إكسسوارات وعناية شخصية • دمشق
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight">
                      أناقة تُهدى بحب في متجر أليك
                    </h1>
                    <p className={`text-sm sm:text-base ${textMuted}`}>
                      اختر هديتك المميزة مع إمكانية إرسالها مباشرة كهدية لشخص آخر مع بطاقة إهداء وإخفاء السعر، ودفع سهل عبر شام كاش.
                    </p>
                    <button
                      onClick={() => navigateTo('shop')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#422714] hover:bg-[#2F1B0D] text-[#F7EFE1] font-bold text-sm shadow-lg"
                    >
                      <span>تسوق الآن</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </section>

                {/* Categories */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {DEFAULT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        navigateTo('shop');
                      }}
                      className={`px-4 py-2 rounded-xl border text-sm font-bold whitespace-nowrap transition-colors ${bgCard} hover:border-[#C29B61]`}
                    >
                      {cat.nameAr}
                    </button>
                  ))}
                </div>

                {/* Products Grid */}
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl sm:text-2xl font-black">منتجاتنا المميزة</h2>
                    <button
                      onClick={() => navigateTo('shop')}
                      className="text-xs font-bold text-[#C29B61] hover:underline"
                    >
                      عرض الكل
                    </button>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                    {products.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        bgCard={bgCard}
                        textMuted={textMuted}
                        formatDualPrice={formatDualPrice}
                        getDiscountedUSD={getDiscountedUSD}
                        addToCart={addToCart}
                      />
                    ))}
                  </div>
                </section>
              </div>
            )}

            {view === 'shop' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className={`w-4 h-4 absolute top-1/2 -translate-y-1/2 right-3.5 ${textMuted}`} />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث عن هدية أو منتج..."
                      className={`w-full py-2.5 pr-10 pl-4 rounded-xl border text-sm outline-none ${inputStyle}`}
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {DEFAULT_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold whitespace-nowrap ${
                          selectedCategory === cat.id
                            ? 'bg-[#422714] text-[#F7EFE1] border-[#422714]'
                            : bgCard
                        }`}
                      >
                        {cat.nameAr}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      bgCard={bgCard}
                      textMuted={textMuted}
                      formatDualPrice={formatDualPrice}
                      getDiscountedUSD={getDiscountedUSD}
                      addToCart={addToCart}
                    />
                  ))}
                </div>
              </div>
            )}

            {view === 'track' && (
              <div className="max-w-lg mx-auto py-8 space-y-6">
                <div className="text-center space-y-2">
                  <Truck className="w-10 h-10 text-[#C29B61] mx-auto" />
                  <h1 className="text-2xl font-black">تتبع حالة الطلب</h1>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const found = orders.find(
                      (o) =>
                        o.id.toUpperCase() === trackInput.trim().toUpperCase() ||
                        o.phone === trackInput.trim()
                    );
                    setTrackedOrder(found || null);
                  }}
                  className="flex gap-2"
                >
                  <input
                    required
                    value={trackInput}
                    onChange={(e) => setTrackInput(e.target.value)}
                    placeholder="أدخل رقم الطلب مثل ORD-1001"
                    className={`flex-1 px-4 py-3 rounded-xl border text-sm outline-none ${inputStyle}`}
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#422714] text-[#F7EFE1] font-bold text-sm"
                  >
                    بحث
                  </button>
                </form>

                {trackedOrder === null && (
                  <div className={`p-4 rounded-xl border text-center text-sm text-red-500 ${bgCard}`}>
                    لم يتم العثور على طلب بهذا الرقم.
                  </div>
                )}

                {trackedOrder && (
                  <div className={`p-5 rounded-2xl border space-y-3 ${bgCard}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-black text-[#C29B61]">{trackedOrder.id}</span>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 text-xs font-bold">
                        {getStatusLabel(trackedOrder.status)}
                      </span>
                    </div>
                    <div className="text-sm font-bold">{trackedOrder.customerName}</div>
                    <div className={`text-xs ${textMuted}`}>{trackedOrder.address}</div>
                    {trackedOrder.isGift && (
                      <div className="inline-flex items-center gap-1 text-xs font-bold text-pink-600">
                        <Gift className="w-3.5 h-3.5" />
                        <span>طلب هدية إلى: {trackedOrder.recipientName}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {view === 'checkout' && (
              <div className="max-w-2xl mx-auto py-4 space-y-5">
                <h1 className="text-2xl font-black">إتمام الطلب</h1>
                <form onSubmit={handlePlaceOrder} className={`p-5 rounded-3xl border space-y-5 shadow-sm ${bgCard}`}>
                  {/* Customer Info */}
                  <div className="space-y-3">
                    <h2 className="text-sm font-black">بيانات صاحب الطلب</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        placeholder="الاسم الكامل"
                        value={checkoutForm.fullName}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value })}
                        className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                      <input
                        required
                        placeholder="رقم الهاتف"
                        dir="ltr"
                        value={checkoutForm.phone}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                        className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                  </div>

                  {/* Gift Feature Toggle */}
                  <div
                    className={`p-4 rounded-2xl border space-y-3 transition-colors ${
                      checkoutForm.isGift
                        ? darkMode
                          ? 'bg-pink-950/20 border-pink-500/40'
                          : 'bg-pink-50/70 border-pink-200'
                        : darkMode
                        ? 'bg-[#17120F] border-[#3A2E26]'
                        : 'bg-[#FAF7F2] border-[#E7DAC6]'
                    }`}
                  >
                    <label className="flex items-center justify-between cursor-pointer select-none">
                      <span className="flex items-center gap-2 font-black text-sm text-pink-600">
                        <Gift className="w-5 h-5" />
                        <span>إرسال هذا الطلب كهدية لشخص آخر 🎁</span>
                      </span>
                      <input
                        type="checkbox"
                        checked={checkoutForm.isGift}
                        onChange={(e) =>
                          setCheckoutForm({ ...checkoutForm, isGift: e.target.checked })
                        }
                        className="w-5 h-5 accent-pink-600 rounded cursor-pointer"
                      />
                    </label>

                    {checkoutForm.isGift && (
                      <div className="space-y-3 pt-2 border-t border-pink-200/70 dark:border-pink-500/20">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            required
                            placeholder="اسم المستلم"
                            value={checkoutForm.recipientName}
                            onChange={(e) =>
                              setCheckoutForm({ ...checkoutForm, recipientName: e.target.value })
                            }
                            className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                          />
                          <input
                            required
                            placeholder="رقم هاتف المستلم"
                            dir="ltr"
                            value={checkoutForm.recipientPhone}
                            onChange={(e) =>
                              setCheckoutForm({ ...checkoutForm, recipientPhone: e.target.value })
                            }
                            className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                          />
                        </div>
                        <textarea
                          rows={2}
                          placeholder="اكتب رسالة بطاقة الإهداء (اختياري)..."
                          value={checkoutForm.giftMessage}
                          onChange={(e) =>
                            setCheckoutForm({ ...checkoutForm, giftMessage: e.target.value })
                          }
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                        />
                        <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={checkoutForm.hidePrices}
                            onChange={(e) =>
                              setCheckoutForm({ ...checkoutForm, hidePrices: e.target.checked })
                            }
                            className="w-4 h-4 accent-pink-600"
                          />
                          <span>إخفاء الأسعار من الفاتورة الورقية</span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Delivery Options */}
                  <div className="space-y-3">
                    <h2 className="text-sm font-black">طريقة التوصيل</h2>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setCheckoutForm({ ...checkoutForm, deliveryType: 'damascus' })}
                        className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
                          checkoutForm.deliveryType === 'damascus'
                            ? 'bg-[#422714] text-[#F7EFE1] border-[#422714]'
                            : bgCard
                        }`}
                      >
                        توصيل داخل دمشق
                      </button>
                      <button
                        type="button"
                        onClick={() => setCheckoutForm({ ...checkoutForm, deliveryType: 'provinces' })}
                        className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
                          checkoutForm.deliveryType === 'provinces'
                            ? 'bg-[#422714] text-[#F7EFE1] border-[#422714]'
                            : bgCard
                        }`}
                      >
                        شحن للمحافظات (20,000 ل.س)
                      </button>
                    </div>

                    {checkoutForm.deliveryType === 'damascus' ? (
                      <div className={`p-3.5 rounded-2xl border space-y-3 ${darkMode ? 'bg-[#17120F] border-[#3A2E26]' : 'bg-[#FAF7F2] border-[#E7DAC6]'}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold">اضغط على تحديد الموقع لحساب سعر التوصيل تلقائياً:</span>
                          <button
                            type="button"
                            onClick={handleGetLocation}
                            disabled={locLoading}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C29B61] hover:bg-[#b08a50] text-[#17120F] text-xs font-bold"
                          >
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{locLoading ? 'جاري التحديد...' : 'تحديد موقعي الحالي (GPS)'}</span>
                          </button>
                        </div>

                        {checkoutForm.locationUrl && (
                          <div className={`p-2.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${darkMode ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-700'}`}>
                            <span className="font-bold">
                              المنطقة: {selectedDamascusZone.nameAr} — التوصيل: {selectedDamascusZone.feeSYP.toLocaleString('en-US')} ل.س
                            </span>
                            <a
                              href={checkoutForm.locationUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-bold underline"
                            >
                              <MapPin className="w-3.5 h-3.5" />
                              معاينة الموقع
                            </a>
                          </div>
                        )}

                        <input
                          required
                          placeholder="العنوان التفصيلي (الشارع، البناء، الطابق)..."
                          value={checkoutForm.address}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputStyle}`}
                        />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <select
                          value={checkoutForm.province}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, province: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                        >
                          {DEFAULT_SHIPPING.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.nameAr} (+20,000 ل.س)
                            </option>
                          ))}
                        </select>
                        <p className={`text-xs px-1 ${textMuted}`}>
                          تكلفة الشحن ثابتة 20,000 ل.س لجميع المحافظات السورية (لا يتطلب تحديد موقع GPS).
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Sham Cash Payment */}
                  <div className={`p-4 rounded-2xl border space-y-4 ${darkMode ? 'bg-[#17120F] border-[#3A2E26]' : 'bg-[#FAF7F2] border-[#E7DAC6]'}`}>
                    <div className="flex flex-col items-center text-center space-y-3">
                      <span className="px-3 py-1 rounded-full bg-[#422714] text-[#F7EFE1] text-xs font-bold">
                        الدفع عبر شام كاش (Sham Cash) فقط
                      </span>
                      <div className="bg-white p-3 rounded-2xl shadow-md border border-[#E7DAC6] inline-block">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=30416D&data=${encodeURIComponent(
                            settings.shamCashAddress
                          )}`}
                          alt="Sham Cash QR"
                          className="w-40 h-40 rounded-lg object-contain"
                        />
                      </div>
                      <div className="w-full max-w-sm flex items-center gap-2 bg-white dark:bg-[#241C17] border border-[#E7DAC6] dark:border-[#3A2E26] rounded-xl px-3 py-2">
                        <span className="text-[11px] font-mono font-bold truncate flex-1 select-all" dir="ltr">
                          {settings.shamCashAddress}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(settings.shamCashAddress);
                            showToast('تم نسخ عنوان محفظة شام كاش');
                          }}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#C29B61] text-[#17120F] text-xs font-bold"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          نسخ
                        </button>
                      </div>
                    </div>

                    <input
                      required
                      placeholder="رقم عملية التحويل"
                      value={checkoutForm.txRef}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, txRef: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                    />

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold block">إرفاق صورة إشعار التحويل</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleReceiptUpload}
                        className={`w-full text-xs px-3 py-2 rounded-xl border outline-none file:ml-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#422714] file:text-[#F7EFE1] file:font-bold file:cursor-pointer ${inputStyle}`}
                      />
                      {checkoutForm.receiptImage && (
                        <div className="pt-2 flex items-center gap-3">
                          <img
                            src={checkoutForm.receiptImage}
                            alt="Receipt"
                            className="w-16 h-16 rounded-xl object-cover border border-[#C29B61]"
                          />
                          <span className="text-xs font-bold text-emerald-600">
                            تم إرفاق إشعار التحويل بنجاح
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className={`border-t pt-4 space-y-2 text-sm ${darkMode ? 'border-[#3A2E26]' : 'border-[#E7DAC6]'}`}>
                    <div className="flex justify-between">
                      <span className={textMuted}>المجموع الفرعي</span>
                      <span className="font-bold">{formatPrice(cartSubtotalUSD)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={textMuted}>التوصيل / الشحن</span>
                      {qualifiesFreeShipping ? (
                        <span className="flex items-center gap-2 font-black text-emerald-600">
                          <span className="line-through text-xs opacity-60">
                            {baseShippingFeeSYP.toLocaleString('en-US')} ل.س
                          </span>
                          <span>مجاني 🎉</span>
                        </span>
                      ) : (
                        <span className="font-bold">{currentShippingFeeSYP.toLocaleString('en-US')} ل.س</span>
                      )}
                    </div>
                    <div className="flex justify-between text-lg font-black text-[#C29B61]">
                      <span>الإجمالي النهائي</span>
                      <span>{formatPrice(cartTotalUSD)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#422714] hover:bg-[#2F1B0D] text-[#F7EFE1] font-bold shadow-lg"
                  >
                    تأكيد الطلب
                  </button>
                </form>
              </div>
            )}

            {view === 'success' && lastOrder && (
              <div className="max-w-md mx-auto py-12 text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
                <h1 className="text-2xl font-black">تم استلام طلبك بنجاح!</h1>
                <div className={`p-4 rounded-2xl border ${bgCard}`}>
                  <div className={`text-xs ${textMuted}`}>رقم الطلب</div>
                  <div className="text-2xl font-black text-[#C29B61] mt-1">{lastOrder.id}</div>
                  <div className={`text-xs mt-1 font-bold ${textMuted}`}>
                    الإجمالي: {formatPrice(lastOrder.totalUSD, 'SYP', lastOrder.exchangeRate)} (
                    {formatPrice(lastOrder.totalUSD, 'USD', lastOrder.exchangeRate)})
                  </div>
                </div>

                {/* Prominent WhatsApp Confirmation Button */}
                <a
                  href={buildWhatsAppOrderUrl(lastOrder)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-sm sm:text-base shadow-lg transition-transform active:scale-[0.98]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>أرسل رقم طلبك عبر واتساب للتأكيد السريع</span>
                </a>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
                  <button
                    onClick={() => setInvoiceOrder(lastOrder)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C29B61] hover:bg-[#b08a50] text-[#17120F] font-bold text-sm"
                  >
                    <FileText className="w-4 h-4" />
                    عرض / طباعة الفاتورة
                  </button>
                  <button
                    onClick={() => navigateTo('home')}
                    className="px-6 py-3 rounded-xl bg-[#422714] text-[#F7EFE1] font-bold text-sm"
                  >
                    العودة للمتجر
                  </button>
                </div>
              </div>
            )}
          </main>

          {/* Footer with subtle Admin button */}
          <footer
            className={`border-t py-5 px-4 text-center text-xs ${
              darkMode ? 'border-[#3A2E26] text-[#C2B09E]' : 'border-[#E7DAC6] text-[#7C5A40]'
            }`}
          >
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <span>© {new Date().getFullYear()} متجر أليك (ALEK STORE) — دمشق، سوريا</span>
              <button
                onClick={() => navigateTo('admin')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-current/20 hover:border-[#C29B61] hover:text-[#C29B61] font-bold transition-colors"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>الإدارة</span>
              </button>
            </div>
          </footer>

          {/* Mobile Bottom Nav */}
          <nav
            className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t h-16 flex items-center justify-around px-2 shadow-2xl ${
              darkMode ? 'bg-[#17120F]/95 border-[#3A2E26]' : 'bg-[#F7EFE1]/95 border-[#E7DAC6]'
            }`}
          >
            {[
              { id: 'home', label: 'الرئيسية', icon: Store },
              { id: 'shop', label: 'المتجر', icon: Search },
              { id: 'cart', label: 'السلة', icon: ShoppingBag, isCart: true },
              { id: 'track', label: 'تتبع', icon: Truck },
            ].map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => (item.isCart ? setIsCartOpen(true) : navigateTo(item.id))}
                  className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
                    active ? 'text-[#C29B61]' : textMuted
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {item.isCart && cartCount > 0 && (
                    <span className="absolute -top-1 right-1 min-w-[17px] h-[17px] rounded-full bg-red-600 text-white text-[10px] font-black flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Slide-out Cart Drawer */}
          {isCartOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
              <div className={`w-full max-w-md h-full flex flex-col border-r shadow-2xl ${bgCard}`}>
                <div className={`p-4 border-b flex items-center justify-between ${darkMode ? 'border-[#3A2E26]' : 'border-[#E7DAC6]'}`}>
                  <h2 className="font-black text-lg flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#C29B61]" />
                    <span>سلة التسوق ({cartCount})</span>
                  </h2>
                  <button onClick={() => setIsCartOpen(false)} className="p-1.5 rounded-lg hover:bg-black/10">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {cart.length === 0 ? (
                    <div className={`h-full flex flex-col items-center justify-center text-center ${textMuted}`}>
                      <ShoppingBag className="w-12 h-12 opacity-40 mb-2" />
                      <p className="text-sm font-bold">سلة التسوق فارغة حالياً</p>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className={`p-3 rounded-xl border flex items-center gap-3 ${
                          darkMode ? 'bg-[#17120F] border-[#3A2E26]' : 'bg-[#FAF7F2] border-[#E7DAC6]'
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.nameAr}
                          className="w-16 h-16 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm truncate">{item.nameAr}</div>
                          <div className="text-[#C29B61] font-bold text-xs mt-0.5">
                            {formatPrice(item.priceUSD * item.qty)}
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateCartQty(item.id, -1)}
                              className="w-6 h-6 rounded-md bg-black/10 flex items-center justify-center"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold">{item.qty}</span>
                            <button
                              onClick={() => updateCartQty(item.id, 1)}
                              className="w-6 h-6 rounded-md bg-black/10 flex items-center justify-center"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <div className={`p-4 border-t space-y-3 ${darkMode ? 'border-[#3A2E26]' : 'border-[#E7DAC6]'}`}>
                    {freeShippingThresholdUSD > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold">
                          {qualifiesFreeShipping ? (
                            <span className="text-emerald-600 font-black">
                              🎉 حصلت على توصيل مجاني!
                            </span>
                          ) : (
                            <span className={textMuted}>
                              باقي {formatPrice(remainingForFreeShippingUSD)} للتوصيل المجاني (${freeShippingThresholdUSD})
                            </span>
                          )}
                          <span className="text-[#C29B61]">{freeShippingProgress}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#C29B61] transition-all duration-300"
                            style={{ width: `${freeShippingProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <div className="flex justify-between font-black text-lg">
                      <span>المجموع الفرعي</span>
                      <span className="text-[#C29B61]">{formatPrice(cartSubtotalUSD)}</span>
                    </div>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateTo('checkout');
                      }}
                      className="w-full py-3 rounded-xl bg-[#422714] hover:bg-[#2F1B0D] text-[#F7EFE1] font-bold text-sm shadow-lg"
                    >
                      متابعة إتمام الطلب
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==========================================
          RECEIPT IMAGE MODAL (Admin)
      ========================================== */}
      {receiptModalImage && (
        <div
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReceiptModalImage(null)}
        >
          <div
            className="relative max-w-lg w-full bg-white dark:bg-[#241C17] rounded-2xl overflow-hidden shadow-2xl border border-[#E7DAC6] dark:border-[#3A2E26]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E7DAC6] dark:border-[#3A2E26]">
              <span className="font-black text-sm">إشعار تحويل شام كاش</span>
              <button
                type="button"
                onClick={() => setReceiptModalImage(null)}
                className="p-1.5 rounded-lg hover:bg-black/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex justify-center bg-[#FAF7F2] dark:bg-[#17120F]">
              <img
                src={receiptModalImage}
                alt="إشعار شام كاش"
                className="max-h-[70vh] w-auto rounded-xl object-contain shadow"
              />
            </div>
            <div className="p-3 border-t border-[#E7DAC6] dark:border-[#3A2E26] flex justify-end gap-2">
              <a
                href={receiptModalImage}
                download="sham-cash-receipt.png"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                تحميل الصورة
              </a>
              <button
                type="button"
                onClick={() => setReceiptModalImage(null)}
                className="px-4 py-2 rounded-xl bg-[#422714] text-[#F7EFE1] text-xs font-bold"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          INVOICE MODAL (Admin & Customer Success)
      ========================================== */}
      {invoiceOrder && (
        <div
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          onClick={() => setInvoiceOrder(null)}
        >
          <div
            className="relative max-w-lg w-full bg-white text-[#422714] rounded-3xl overflow-hidden shadow-2xl border border-[#E7DAC6] my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#FAF7F2] border-b border-[#E7DAC6] print:hidden">
              <div className="font-black text-sm">
                فاتورة رقم #{invoiceOrder.id}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#422714] hover:bg-[#2F1B0D] text-[#F7EFE1] text-xs font-bold"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة الفاتورة</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInvoiceOrder(null)}
                  className="p-1.5 rounded-lg hover:bg-black/10 text-[#422714]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Invoice Body */}
            <div className="p-5 space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E7DAC6] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-11 h-11 rounded-xl bg-[#422714] text-[#F7EFE1] flex items-center justify-center shadow-sm">
                    <AlekLogoMark className="w-7 h-7" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-black text-base">متجر أليك</div>
                    <div className="text-[10px] tracking-[0.22em] text-[#C29B61] font-bold">
                      ALEK STORE
                    </div>
                  </div>
                </div>
                <div className="text-left text-xs">
                  <div className="font-black text-[#C29B61] text-sm">
                    {invoiceOrder.id}
                  </div>
                  <div className="text-[#7C5A40] mt-0.5">
                    التاريخ: {invoiceOrder.date}
                  </div>
                </div>
              </div>

              {/* Gift Card Banner */}
              {invoiceOrder.isGift && (
                <div className="p-3 rounded-2xl bg-pink-50 border border-pink-200 text-xs space-y-1">
                  <div className="font-black text-pink-600 flex items-center gap-1">
                    <Gift className="w-4 h-4" />
                    <span>طلب هدية 🎁</span>
                  </div>
                  <div className="font-bold text-[#422714]">
                    المستلم: {invoiceOrder.recipientName} —{' '}
                    <span dir="ltr">{invoiceOrder.recipientPhone}</span>
                  </div>
                  {invoiceOrder.giftMessage && (
                    <div className="italic text-[#7C5A40]">
                      "{invoiceOrder.giftMessage}"
                    </div>
                  )}
                </div>
              )}

              {/* Customer & Delivery Details */}
              <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E7DAC6] text-xs space-y-1.5">
                <div className="font-black border-b border-[#E7DAC6] pb-1.5 mb-1.5">
                  بيانات الطلب والتوصيل
                </div>
                <div>
                  <span className="text-[#7C5A40]">صاحب الطلب: </span>
                  <span className="font-bold">{invoiceOrder.customerName}</span>{' '}
                  <span dir="ltr" className="text-[#7C5A40]">
                    ({invoiceOrder.phone})
                  </span>
                </div>
                <div>
                  <span className="text-[#7C5A40]">العنوان: </span>
                  <span className="font-bold">{invoiceOrder.address}</span>
                </div>
                {invoiceOrder.locationUrl && (
                  <div className="pt-1 print:hidden">
                    <a
                      href={invoiceOrder.locationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600/15 text-blue-700 font-bold text-xs"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      فتح الموقع في Google Maps (للشوفير)
                    </a>
                  </div>
                )}
              </div>

              {/* Items Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead>
                    <tr className="bg-[#FAF7F2] text-[#7C5A40] border-y border-[#E7DAC6]">
                      <th className="py-2 px-2 font-black">المنتج</th>
                      <th className="py-2 px-2 font-black text-center">الكمية</th>
                      {!invoiceOrder.hidePrices && (
                        <th className="py-2 px-2 font-black text-left">السعر</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7DAC6]/60">
                    {(invoiceOrder.items || []).map((item, idx) => (
                      <tr key={item.id || idx}>
                        <td className="py-2.5 px-2">
                          <div className="flex items-center gap-2">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.nameAr}
                                className="w-10 h-10 rounded-lg object-cover border border-[#E7DAC6] shrink-0"
                              />
                            )}
                            <span className="font-bold">{item.nameAr}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-center font-bold">
                          {item.qty}
                        </td>
                        {!invoiceOrder.hidePrices && (
                          <td className="py-2.5 px-2 text-left font-bold whitespace-nowrap">
                            {formatPrice(
                              item.priceUSD * item.qty,
                              'SYP',
                              invoiceOrder.exchangeRate
                            )}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals or Hidden Price Note */}
              {!invoiceOrder.hidePrices ? (
                <div className="border-t-2 border-[#422714] pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-xs text-[#7C5A40]">
                    <span>التوصيل / الشحن</span>
                    <span className="font-bold">
                      {(invoiceOrder.shippingFeeSYP || 0).toLocaleString('en-US')} ل.س
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black">
                    <span>الإجمالي</span>
                    <span className="text-[#C29B61]">
                      {formatPrice(
                        invoiceOrder.totalUSD,
                        'SYP',
                        invoiceOrder.exchangeRate
                      )}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="border-t border-pink-200 pt-3 text-center text-xs font-bold text-pink-600">
                  تم إخفاء الأسعار بناءً على رغبة المرسل (فاتورة هدية) 🎁
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          ADD / EDIT PRODUCT MODAL (Admin)
      ========================================== */}
      {showAddModal && (
        <div className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl space-y-4 ${bgCard}`}>
            <div className="flex items-center justify-between border-b border-[#E7DAC6]/50 pb-3">
              <h3 className="font-black text-lg">
                {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-black/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-3">
              <input
                required
                placeholder="اسم المنتج"
                value={prodForm.nameAr}
                onChange={(e) => setProdForm({ ...prodForm, nameAr: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
              />
              <select
                value={prodForm.category}
                onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
              >
                {DEFAULT_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nameAr}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-2">
                <input
                  required
                  type="number"
                  step="0.01"
                  placeholder="السعر ($)"
                  value={prodForm.priceUSD}
                  onChange={(e) => setProdForm({ ...prodForm, priceUSD: e.target.value })}
                  className={`px-3 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                />
                <input
                  type="number"
                  min="0"
                  max="90"
                  placeholder="الخصم %"
                  value={prodForm.discount}
                  onChange={(e) => setProdForm({ ...prodForm, discount: e.target.value })}
                  className={`px-3 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                />
                <input
                  type="number"
                  min="1"
                  placeholder="المخزون"
                  value={prodForm.stock}
                  onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                  className={`px-3 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                />
              </div>
              <input
                placeholder="رابط صورة المنتج (اختياري)"
                dir="ltr"
                value={prodForm.image}
                onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputStyle}`}
              />
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#C29B61] hover:bg-[#b08a50] text-[#17120F] font-bold text-sm"
                >
                  حفظ المنتج
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-bold ${bgCard}`}
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, bgCard, textMuted, formatDualPrice, getDiscountedUSD, addToCart }) {
  const finalUSD = getDiscountedUSD(product);
  const dual = formatDualPrice(finalUSD);
  return (
    <div
      className={`rounded-2xl border overflow-hidden flex flex-col transition-all hover:border-[#C29B61] shadow-sm ${bgCard}`}
    >
      <div className="relative aspect-square overflow-hidden bg-[#EFE3CE]">
        <img
          src={product.image}
          alt={product.nameAr}
          className="w-full h-full object-cover"
        />
        {product.discount > 0 && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-[#422714] text-[#F7EFE1] text-[11px] font-black">
            -{product.discount}%
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col flex-1 justify-between gap-2">
        <div>
          <h3 className="font-bold text-xs sm:text-sm line-clamp-1">{product.nameAr}</h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
            <span className="font-black text-[#C29B61] text-xs sm:text-sm whitespace-nowrap">{dual.syp}</span>
            <span className={`text-[11px] font-bold ${textMuted}`}>{dual.usd}</span>
          </div>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="w-full py-2 rounded-xl bg-[#422714] hover:bg-[#2F1B0D] text-[#F7EFE1] font-bold text-xs transition-colors"
        >
          إضافة إلى السلة
        </button>
      </div>
    </div>
  );
}