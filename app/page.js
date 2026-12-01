"use client";
import React, { useState, useEffect } from "react";
import {
  ShoppingBag, Search, MapPin, MessageCircle, Heart, Plus, X,
  Star, ShieldCheck, Eye, Flame, Trash2, CheckCircle2,
  Sparkles, Loader2, Play, Store, Home, Compass, Zap, Share2,
  Image as ImageIcon, Video, Link2, ExternalLink, Truck,
  ClipboardList, Send, Users, Pencil, ChevronLeft, ChevronRight,
} from "lucide-react";

const SUPABASE_URL = "https://yvicrakxdkotiiqqaytp.supabase.co";
const SUPABASE_KEY = "sb_publishable_n07Cj8nMSHGFmMpuwrArrQ_S8MPBUAx";
const STORAGE_BUCKET = "media";
const DRAFT_STORAGE_KEY = "livesouk_offer_draft_v6";
const MODAL_OPEN_KEY = "livesouk_add_modal_open_v6";

const COUNTRIES = {
  MA: {
    name: "المغرب • Maroc", flag: "🇲🇦", secondLang: "fr", currency: "درهم / MAD", dial: "212",
    cities: [
      { ar: "الدار البيضاء", alt: "Casablanca" }, { ar: "الرباط", alt: "Rabat" },
      { ar: "مراكش", alt: "Marrakech" }, { ar: "طنجة", alt: "Tanger" },
      { ar: "فاس", alt: "Fès" }, { ar: "أكادير", alt: "Agadir" },
      { ar: "مكناس", alt: "Meknès" }, { ar: "وجدة", alt: "Oujda" },
      { ar: "القنيطرة", alt: "Kénitra" }, { ar: "تطوان", alt: "Tétouan" },
      { ar: "سلا", alt: "Salé" }, { ar: "تمارة", alt: "Témara" },
      { ar: "المحمدية", alt: "Mohammedia" }, { ar: "الجديدة", alt: "El Jadida" },
      { ar: "بني ملال", alt: "Béni Mellal" }, { ar: "آسفي", alt: "Safi" },
      { ar: "الناظور", alt: "Nador" }, { ar: "خريبكة", alt: "Khouribga" },
      { ar: "سطات", alt: "Settat" }, { ar: "برشيد", alt: "Berrechid" },
      { ar: "تازة", alt: "Taza" }, { ar: "الحسيمة", alt: "Al Hoceïma" },
      { ar: "العرائش", alt: "Larache" }, { ar: "القصر الكبير", alt: "Ksar El Kébir" },
      { ar: "الخميسات", alt: "Khémisset" }, { ar: "كلميم", alt: "Guelmim" },
      { ar: "العيون", alt: "Laâyoune" }, { ar: "الداخلة", alt: "Dakhla" },
      { ar: "ورزازات", alt: "Ouarzazate" }, { ar: "الرشيدية", alt: "Errachidia" },
      { ar: "الصويرة", alt: "Essaouira" }, { ar: "تارودانت", alt: "Taroudant" },
      { ar: "إنزكان", alt: "Inezgane" }, { ar: "آيت ملول", alt: "Aït Melloul" },
      { ar: "بركان", alt: "Berkane" }, { ar: "تاوريرت", alt: "Taourirt" },
      { ar: "سيدي قاسم", alt: "Sidi Kacem" }, { ar: "سيدي سليمان", alt: "Sidi Slimane" },
      { ar: "صفرو", alt: "Sefrou" }, { ar: "إفران", alt: "Ifrane" },
      { ar: "خنيفرة", alt: "Khénifra" }, { ar: "الفقيه بن صالح", alt: "Fquih Ben Salah" },
      { ar: "وادي زم", alt: "Oued Zem" }, { ar: "اليوسفية", alt: "Youssoufia" },
      { ar: "بن جرير", alt: "Ben Guerir" }, { ar: "قلعة السراغنة", alt: "El Kelâa des Sraghna" },
      { ar: "تيزنيت", alt: "Tiznit" }, { ar: "طانطان", alt: "Tan-Tan" },
      { ar: "السمارة", alt: "Smara" }, { ar: "زاكورة", alt: "Zagora" },
      { ar: "ميدلت", alt: "Midelt" }, { ar: "شفشاون", alt: "Chefchaouen" },
      { ar: "وزان", alt: "Ouezzane" }, { ar: "المضيق", alt: "M'diq" },
      { ar: "الفنيدق", alt: "Fnideq" }, { ar: "أصيلة", alt: "Asilah" },
    ],
  },
  DZ: {
    name: "الجزائر • Algérie", flag: "🇩🇿", secondLang: "fr", currency: "د.ج / DZD", dial: "213",
    cities: [
      { ar: "الجزائر العاصمة", alt: "Alger" }, { ar: "وهران", alt: "Oran" },
      { ar: "قسنطينة", alt: "Constantine" }, { ar: "عنابة", alt: "Annaba" },
      { ar: "البليدة", alt: "Blida" }, { ar: "باتنة", alt: "Batna" },
      { ar: "سطيف", alt: "Sétif" }, { ar: "سيدي بلعباس", alt: "Sidi Bel Abbès" },
      { ar: "بسكرة", alt: "Biskra" }, { ar: "تبسة", alt: "Tébessa" },
      { ar: "تلمسان", alt: "Tlemcen" }, { ar: "بجاية", alt: "Béjaïa" },
      { ar: "تيارت", alt: "Tiaret" }, { ar: "ورقلة", alt: "Ouargla" },
      { ar: "الشلف", alt: "Chlef" }, { ar: "تيزي وزو", alt: "Tizi Ouzou" },
      { ar: "بشار", alt: "Béchar" }, { ar: "مستغانم", alt: "Mostaganem" },
      { ar: "برج بوعريريج", alt: "Bordj Bou Arreridj" }, { ar: "سكيكدة", alt: "Skikda" },
      { ar: "جيجل", alt: "Jijel" }, { ar: "المسيلة", alt: "M'Sila" },
      { ar: "غرداية", alt: "Ghardaïa" }, { ar: "الوادي", alt: "El Oued" },
    ],
  },
  TN: {
    name: "تونس • Tunisie", flag: "🇹🇳", secondLang: "fr", currency: "د.ت / TND", dial: "216",
    cities: [
      { ar: "تونس العاصمة", alt: "Tunis" }, { ar: "صفاقس", alt: "Sfax" },
      { ar: "سوسة", alt: "Sousse" }, { ar: "القيروان", alt: "Kairouan" },
      { ar: "بنزرت", alt: "Bizerte" }, { ar: "قابس", alt: "Gabès" },
      { ar: "أريانة", alt: "Ariana" }, { ar: "قفصة", alt: "Gafsa" },
      { ar: "المنستير", alt: "Monastir" }, { ar: "بن عروس", alt: "Ben Arous" },
      { ar: "القصرين", alt: "Kasserine" }, { ar: "مدنين", alt: "Médenine" },
      { ar: "نابل", alt: "Nabeul" }, { ar: "تطاوين", alt: "Tataouine" },
      { ar: "المهدية", alt: "Mahdia" }, { ar: "جندوبة", alt: "Jendouba" },
      { ar: "الكاف", alt: "Le Kef" }, { ar: "توزر", alt: "Tozeur" },
    ],
  },
  SA: {
    name: "السعودية • Saudi Arabia", flag: "🇸🇦", secondLang: "en", currency: "ر.س / SAR", dial: "966",
    cities: [
      { ar: "الرياض", alt: "Riyadh" }, { ar: "جدة", alt: "Jeddah" },
      { ar: "مكة المكرمة", alt: "Makkah" }, { ar: "المدينة المنورة", alt: "Madinah" },
      { ar: "الدمام", alt: "Dammam" }, { ar: "الخبر", alt: "Khobar" },
      { ar: "الظهران", alt: "Dhahran" }, { ar: "الطائف", alt: "Taif" },
      { ar: "تبوك", alt: "Tabuk" }, { ar: "بريدة", alt: "Buraidah" },
      { ar: "خميس مشيط", alt: "Khamis Mushait" }, { ar: "أبها", alt: "Abha" },
      { ar: "حائل", alt: "Hail" }, { ar: "نجران", alt: "Najran" },
      { ar: "جازان", alt: "Jazan" }, { ar: "ينبع", alt: "Yanbu" },
      { ar: "الجبيل", alt: "Jubail" }, { ar: "الأحساء", alt: "Al Ahsa" },
      { ar: "القطيف", alt: "Qatif" }, { ar: "عرعر", alt: "Arar" },
      { ar: "سكاكا", alt: "Sakaka" }, { ar: "الباحة", alt: "Al Bahah" },
    ],
  },
  AE: {
    name: "الإمارات • UAE", flag: "🇦🇪", secondLang: "en", currency: "د.إ / AED", dial: "971",
    cities: [
      { ar: "دبي", alt: "Dubai" }, { ar: "أبوظبي", alt: "Abu Dhabi" },
      { ar: "الشارقة", alt: "Sharjah" }, { ar: "العين", alt: "Al Ain" },
      { ar: "عجمان", alt: "Ajman" }, { ar: "رأس الخيمة", alt: "Ras Al Khaimah" },
      { ar: "الفجيرة", alt: "Fujairah" }, { ar: "أم القيوين", alt: "Umm Al Quwain" },
      { ar: "خورفكان", alt: "Khor Fakkan" }, { ar: "الظفرة", alt: "Al Dhafra" },
    ],
  },
  EG: {
    name: "مصر • Egypt", flag: "🇪🇬", secondLang: "en", currency: "ج.م / EGP", dial: "20",
    cities: [
      { ar: "القاهرة", alt: "Cairo" }, { ar: "الإسكندرية", alt: "Alexandria" },
      { ar: "الجيزة", alt: "Giza" }, { ar: "شبرا الخيمة", alt: "Shubra El Kheima" },
      { ar: "بورسعيد", alt: "Port Said" }, { ar: "السويس", alt: "Suez" },
      { ar: "المنصورة", alt: "Mansoura" }, { ar: "طنطا", alt: "Tanta" },
      { ar: "أسيوط", alt: "Asyut" }, { ar: "الإسماعيلية", alt: "Ismailia" },
      { ar: "الفيوم", alt: "Faiyum" }, { ar: "الزقازيق", alt: "Zagazig" },
      { ar: "دمياط", alt: "Damietta" }, { ar: "أسوان", alt: "Aswan" },
      { ar: "المنيا", alt: "Minya" }, { ar: "دمنهور", alt: "Damanhur" },
      { ar: "بني سويف", alt: "Beni Suef" }, { ar: "الأقصر", alt: "Luxor" },
      { ar: "قنا", alt: "Qena" }, { ar: "سوهاج", alt: "Sohag" },
      { ar: "الغردقة", alt: "Hurghada" }, { ar: "شرم الشيخ", alt: "Sharm El Sheikh" },
    ],
  },
  QA: {
    name: "قطر • Qatar", flag: "🇶🇦", secondLang: "en", currency: "ر.ق / QAR", dial: "974",
    cities: [
      { ar: "الدوحة", alt: "Doha" }, { ar: "الريان", alt: "Al Rayyan" },
      { ar: "الوكرة", alt: "Al Wakrah" }, { ar: "الخور", alt: "Al Khor" },
      { ar: "أم صلال", alt: "Umm Salal" }, { ar: "الضعاين", alt: "Al Daayen" },
      { ar: "الشمال", alt: "Al Shamal" }, { ar: "الشيحانية", alt: "Al-Shahaniya" },
    ],
  },
  KW: {
    name: "الكويت • Kuwait", flag: "🇰🇼", secondLang: "en", currency: "د.ك / KWD", dial: "965",
    cities: [
      { ar: "مدينة الكويت", alt: "Kuwait City" }, { ar: "حولي", alt: "Hawalli" },
      { ar: "السالمية", alt: "Salmiya" }, { ar: "الفروانية", alt: "Farwaniya" },
      { ar: "الأحمدي", alt: "Ahmadi" }, { ar: "الجهراء", alt: "Jahra" },
      { ar: "مبارك الكبير", alt: "Mubarak Al-Kabeer" }, { ar: "الفحيحيل", alt: "Fahaheel" },
    ],
  },
};

const CATEGORIES = [
  { id: "ملابس", icon: "👗", ar: "ملابس", fr: "Mode", en: "Fashion" },
  { id: "إلكترونيات", icon: "📱", ar: "إلكترونيات", fr: "Tech", en: "Electronics" },
  { id: "تجميل", icon: "💄", ar: "تجميل", fr: "Beauté", en: "Beauty" },
  { id: "منزل وديكور", icon: "🛋️", ar: "منزل وديكور", fr: "Maison", en: "Home" },
  { id: "عطور", icon: "✨", ar: "عطور", fr: "Parfums", en: "Perfumes" },
];

const SELLER_JOURNEY_STEPS = [
  {
    step: "1",
    icon: ClipboardList,
    title: "إدخال بيانات المنتج",
    desc: "اكتب اسم المنتج، المتجر، الثمن، المدينة، الفئة، ورقم واتساب (يتم حفظ المسودة تلقائياً).",
  },
  {
    step: "2",
    icon: Truck,
    title: "تحديد التوصيل",
    desc: "اختر توصيل مجاني أو توصيل بمقابل وحدد تكلفته بوضوح.",
  },
  {
    step: "3",
    icon: Video,
    title: "الصور والفيديو والبث",
    desc: "أضف عدداً مفتوحاً من الصور والفيديوهات للمنتج مع إمكانية إضافة رابط بث مباشر.",
  },
  {
    step: "4",
    icon: Send,
    title: "نشر العرض فوراً",
    desc: "اضغط نشر العرض الآن ليظهر المنتج مباشرة أمام الزبناء في الصفحة الرئيسية.",
  },
  {
    step: "5",
    icon: Users,
    title: "التواصل مع الزبناء",
    desc: "تستقبل طلبات الزبناء مباشرة على واتساب بتفاصيل المنتج والتوصيل لإتمام البيع.",
  },
];

const SAFE_GRADIENTS = [
  "linear-gradient(135deg, #B44328 0%, #7C2D12 50%, #2E5A44 100%)",
  "linear-gradient(135deg, #2E5A44 0%, #143D2B 55%, #B44328 100%)",
  "linear-gradient(135deg, #9A3412 0%, #B44328 55%, #D4A33C 100%)",
  "linear-gradient(135deg, #1E3A2F 0%, #2E5A44 50%, #92400E 100%)",
];

const ZELLIGE_BG_STYLE = {
  backgroundColor: "#F7F3EB",
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23B44328' stroke-width='1' stroke-opacity='0.09'%3E%3Cpolygon points='32,4 40,24 60,32 40,40 32,60 24,40 4,32 24,24'/%3E%3Crect x='16' y='16' width='32' height='32' transform='rotate(45 32 32)'/%3E%3Ccircle cx='32' cy='32' r='6' stroke='%232E5A44' stroke-opacity='0.12'/%3E%3C/g%3E%3C/svg%3E")`,
};

async function uploadMediaFile(file, folder) {
  if (!file) return { url: null, error: null };
  try {
    const ext = file.name.split(".").pop() || "bin";
    const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${STORAGE_BUCKET}/${filePath}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "true",
      },
      body: file,
    });
    if (!res.ok) {
      return { url: null, error: `فشل رفع ${file.name} (${res.status})` };
    }
    return {
      url: `${SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${filePath}`,
      error: null,
    };
  } catch {
    return { url: null, error: `تعذر الاتصال لتنزيل ${file.name}` };
  }
}

async function uploadMultipleMediaFiles(files, folder) {
  if (!Array.isArray(files) || files.length === 0) return { urls: [], errors: [] };
  const results = await Promise.all(files.map((f) => uploadMediaFile(f, folder)));
  const urls = results.map((r) => r.url).filter(Boolean);
  const errors = results.map((r) => r.error).filter(Boolean);
  return { urls, errors };
}

function getAllItemImages(item) {
  const list = [];
  if (Array.isArray(item?.extra_images)) {
    for (const u of item.extra_images) {
      if (u && !list.includes(u)) list.push(u);
    }
  }
  if (item?.image_url && !list.includes(item.image_url)) {
    list.unshift(item.image_url);
  }
  return list;
}

function getAllItemVideos(item) {
  const list = [];
  if (Array.isArray(item?.extra_videos)) {
    for (const u of item.extra_videos) {
      if (u && !list.includes(u)) list.push(u);
    }
  }
  if (item?.video_url && !list.includes(item.video_url)) {
    list.unshift(item.video_url);
  }
  return list;
}

function normalizeLiveUrl(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function getItemDeliveryFee(item) {
  const fee = Number(item?.delivery_fee ?? 0);
  return Number.isFinite(fee) && fee > 0 ? fee : 0;
}

function LiveSoukSoukPinLogo() {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="w-10 h-10 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] shadow-sm flex items-center justify-center shrink-0">
        <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
          <path d="M12 10H28V18H25V13.5C25 11.5 20 9.5 20 9.5C20 9.5 15 11.5 15 13.5V19H12V10Z" fill="#B44328" />
          <path d="M16.5 19V14.5C16.5 13.2 20 11.8 20 11.8C20 11.8 23.5 13.2 23.5 14.5V17" stroke="#D4A33C" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 21H15.5V35H23L25 38H12V21Z" fill="#B44328" />
          <path d="M27.5 19C22.8 19 19 22.8 19 27.5C19 33.2 27.5 39 27.5 39C27.5 39 36 33.2 36 27.5C36 22.8 32.2 19 27.5 19Z" fill="#2E5A44" />
          <circle cx="27.5" cy="27" r="4.5" fill="#FAF7F2" />
          <circle cx="27.5" cy="27" r="2.3" fill="#D4A33C" />
          <path d="M32 14.5C35.5 15.2 38 18 38.5 21.5" stroke="#D4A33C" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 11C37.5 12 41.5 16.2 42.2 21.8" stroke="#B44328" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <div>
        <span className="text-lg sm:text-xl font-black tracking-tight text-[#2C241E]">
          Live<span className="text-[#B44328]">Souk</span>
        </span>
        <p className="text-[10px] font-bold text-[#2E5A44] -mt-0.5">سوق مباشر • Live Shopping</p>
      </div>
    </div>
  );
}

const DEFAULT_FORM = {
  title: "",
  seller: "",
  city: "الدار البيضاء • Casablanca",
  category: "ملابس",
  price: "",
  whatsapp: "",
  live_url: "",
  free_delivery: true,
  delivery_fee: "",
};

export default function LiveSoukHome() {
  const [countryCode, setCountryCode] = useState("MA");
  const [streams, setStreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCity, setSelectedCity] = useState("ALL");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStream, setEditingStream] = useState(null);
  const [editFormData, setEditFormData] = useState(DEFAULT_FORM);
  const [editImageFiles, setEditImageFiles] = useState([]);
  const [editVideoFiles, setEditVideoFiles] = useState([]);
  const [showSellerGuide, setShowSellerGuide] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeStream, setActiveStream] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [cardImageIndexes, setCardImageIndexes] = useState({});
  const [toast, setToast] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [videoFiles, setVideoFiles] = useState([]);
  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [draftLoaded, setDraftLoaded] = useState(false);

  const country = COUNTRIES[countryCode];
  const isFr = country.secondLang === "fr";
  const bi = (ar, fr, en) => `${ar} • ${isFr ? fr : en}`;

  const getDeliveryBadgeText = (item) => {
    const fee = getItemDeliveryFee(item);
    if (fee <= 0) {
      return bi("توصيل مجاني", "Livraison gratuite", "Free Delivery");
    }
    return `${bi("توصيل", "Livraison", "Delivery")}: ${fee} ${country.currency}`;
  };

  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed && typeof parsed === "object") {
          setFormData((prev) => ({ ...prev, ...parsed }));
        }
      }
      if (localStorage.getItem(MODAL_OPEN_KEY) === "true") {
        setIsAddModalOpen(true);
      }
    } catch {}
    setDraftLoaded(true);
  }, []);

  useEffect(() => {
    if (!draftLoaded) return;
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch {}
  }, [formData, draftLoaded]);

  useEffect(() => {
    if (!draftLoaded) return;
    try {
      if (isAddModalOpen) {
        localStorage.setItem(MODAL_OPEN_KEY, "true");
      } else {
        localStorage.removeItem(MODAL_OPEN_KEY);
      }
    } catch {}
  }, [isAddModalOpen, draftLoaded]);

  const openAddModal = () => setIsAddModalOpen(true);
  const closeAddModal = () => setIsAddModalOpen(false);

  const openStreamModal = (item) => {
    setActiveSlideIndex(0);
    setActiveVideoIndex(0);
    setActiveStream(item);
  };

  const openEditModal = (item) => {
    const fee = getItemDeliveryFee(item);
    const matchedCategory = CATEGORIES.find((c) => c.id === item.category)?.id || "ملابس";
    setEditingStream(item);
    setEditImageFiles([]);
    setEditVideoFiles([]);
    setEditFormData({
      title: item.title || "",
      seller: item.seller || "",
      city: item.city || `${country.cities[0].ar} • ${country.cities[0].alt}`,
      category: matchedCategory,
      price: item.price !== undefined && item.price !== null ? String(item.price) : "",
      whatsapp: item.whatsapp || "",
      live_url: item.live_url || "",
      free_delivery: fee <= 0,
      delivery_fee: fee > 0 ? String(fee) : "",
    });
  };

  const closeEditModal = () => {
    setEditingStream(null);
    setEditImageFiles([]);
    setEditVideoFiles([]);
  };

  const clearDraft = () => {
    const firstCity = country.cities[0];
    const resetValues = {
      title: "",
      seller: "",
      city: `${firstCity.ar} • ${firstCity.alt}`,
      category: "ملابس",
      price: "",
      whatsapp: "",
      live_url: "",
      free_delivery: true,
      delivery_fee: "",
    };
    setFormData(resetValues);
    setImageFiles([]);
    setVideoFiles([]);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      localStorage.removeItem(MODAL_OPEN_KEY);
    } catch {}
  };

  const handleCountryChange = (newCode) => {
    setCountryCode(newCode);
    setSelectedCity("ALL");
    const firstCity = COUNTRIES[newCode].cities[0];
    setFormData((prev) => ({ ...prev, city: `${firstCity.ar} • ${firstCity.alt}` }));
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3800);
  };

  useEffect(() => {
    fetch(`${SUPABASE_URL}/rest/v1/streams?select=*&order=created_at.desc`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => { if (Array.isArray(data)) setStreams(data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleAddOffer = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.seller || !formData.price || !formData.whatsapp) return;
    const computedDeliveryFee = formData.free_delivery
      ? 0
      : Math.max(0, Number(formData.delivery_fee || 0));

    setSubmitting(true);
    try {
      const [imgUpload, vidUpload] = await Promise.all([
        uploadMultipleMediaFiles(imageFiles, "images"),
        uploadMultipleMediaFiles(videoFiles, "videos"),
      ]);

      const uploadedImages = imgUpload.urls;
      const uploadedVideos = vidUpload.urls;
      const uploadErrors = [...imgUpload.errors, ...vidUpload.errors];

      if (uploadErrors.length > 0 && uploadedImages.length === 0 && imageFiles.length > 0) {
        showToast(uploadErrors[0]);
        return;
      }

      const cleanWa = formData.whatsapp.replace(/[^0-9]/g, "").replace(/^0/, country.dial);
      const cleanLiveUrl = normalizeLiveUrl(formData.live_url);
      const deliveryText = computedDeliveryFee <= 0
        ? bi("توصيل مجاني", "Livraison gratuite", "Free Delivery")
        : `${bi("توصيل", "Livraison", "Delivery")}: ${computedDeliveryFee} ${country.currency}`;

      const payload = {
        title: formData.title.trim(),
        seller: formData.seller.trim(),
        city: formData.city,
        category: formData.category,
        price: Number(formData.price),
        delivery_fee: computedDeliveryFee,
        whatsapp: cleanWa,
        live_url: cleanLiveUrl || null,
        delivery: deliveryText,
        rating: 5.0,
        verified: true,
        viewers: Math.floor(Math.random() * 55) + 20,
        is_live: true,
        color: "terracotta-olive",
        image_url: uploadedImages[0] || null,
        video_url: uploadedVideos[0] || null,
        extra_images: uploadedImages,
        extra_videos: uploadedVideos,
      };

      const res = await fetch(`${SUPABASE_URL}/rest/v1/streams`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const rows = await res.json();
        const savedRow = {
          ...(rows?.[0] || { ...payload, id: Date.now() }),
          extra_images: uploadedImages,
          extra_videos: uploadedVideos,
        };
        setStreams((prev) => [savedRow, ...prev]);
        showToast(
          uploadErrors.length > 0
            ? bi("تم النشر مع تعذر رفع بعض الملفات", "Publié avec quelques erreurs fichiers", "Published with file warnings")
            : bi("تم النشر بنجاح", "Publié avec succès", "Published successfully")
        );
        clearDraft();
        setIsAddModalOpen(false);
      } else {
        showToast(bi("تعذر حفظ المنتج في قاعدة البيانات", "Erreur de sauvegarde", "Failed to save offer"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateOffer = async (e) => {
    e.preventDefault();
    if (!editingStream || !editFormData.title || !editFormData.seller || !editFormData.price || !editFormData.whatsapp) return;

    const computedDeliveryFee = editFormData.free_delivery
      ? 0
      : Math.max(0, Number(editFormData.delivery_fee || 0));

    setSubmitting(true);
    try {
      const [imgUpload, vidUpload] = await Promise.all([
        uploadMultipleMediaFiles(editImageFiles, "images"),
        uploadMultipleMediaFiles(editVideoFiles, "videos"),
      ]);

      const newlyUploadedImages = imgUpload.urls;
      const newlyUploadedVideos = vidUpload.urls;
      const uploadErrors = [...imgUpload.errors, ...vidUpload.errors];

      if (uploadErrors.length > 0 && newlyUploadedImages.length === 0 && editImageFiles.length > 0) {
        showToast(uploadErrors[0]);
        return;
      }

      const existingImages = getAllItemImages(editingStream);
      const existingVideos = getAllItemVideos(editingStream);

      const finalImages = newlyUploadedImages.length > 0
        ? [...existingImages, ...newlyUploadedImages]
        : existingImages;
      const finalVideos = newlyUploadedVideos.length > 0
        ? [...existingVideos, ...newlyUploadedVideos]
        : existingVideos;

      const cleanWa = editFormData.whatsapp.replace(/[^0-9]/g, "").replace(/^0/, country.dial);
      const cleanLiveUrl = normalizeLiveUrl(editFormData.live_url);
      const deliveryText = computedDeliveryFee <= 0
        ? bi("توصيل مجاني", "Livraison gratuite", "Free Delivery")
        : `${bi("توصيل", "Livraison", "Delivery")}: ${computedDeliveryFee} ${country.currency}`;

      const updatedPayload = {
        title: editFormData.title.trim(),
        seller: editFormData.seller.trim(),
        city: editFormData.city,
        category: editFormData.category,
        price: Number(editFormData.price),
        delivery_fee: computedDeliveryFee,
        whatsapp: cleanWa,
        live_url: cleanLiveUrl || null,
        delivery: deliveryText,
        image_url: finalImages[0] || null,
        video_url: finalVideos[0] || null,
        extra_images: finalImages,
        extra_videos: finalVideos,
      };

      const res = await fetch(`${SUPABASE_URL}/rest/v1/streams?id=eq.${encodeURIComponent(editingStream.id)}`, {
        method: "PATCH",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify(updatedPayload),
      });

      if (res.ok) {
        const rows = await res.json();
        const finalItem = {
          ...(rows?.[0] || { ...editingStream, ...updatedPayload }),
          extra_images: finalImages,
          extra_videos: finalVideos,
        };
        setStreams((prev) => prev.map((s) => (s.id === editingStream.id ? finalItem : s)));
        setCart((prev) => prev.map((c) => (c.id === editingStream.id ? { ...c, ...finalItem } : c)));
        if (activeStream?.id === editingStream.id) {
          setActiveStream(finalItem);
          setActiveSlideIndex(0);
          setActiveVideoIndex(0);
        }
        showToast(bi("تم تعديل المنتج بنجاح", "Offre modifiée avec succès", "Offer updated successfully"));
        closeEditModal();
      } else {
        showToast(bi("تعذر تعديل المنتج", "Échec de la modification", "Failed to update offer"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteOffer = async (item) => {
    if (!item?.id) return;
    const confirmed = window.confirm(`هل أنت متأكد من حذف المنتج "${item.title}"؟`);
    if (!confirmed) return;

    setDeletingId(item.id);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/streams?id=eq.${encodeURIComponent(item.id)}`, {
        method: "DELETE",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          Prefer: "return=minimal",
        },
      });

      if (res.ok) {
        setStreams((prev) => prev.filter((s) => s.id !== item.id));
        setCart((prev) => prev.filter((c) => c.id !== item.id));
        setFavorites((prev) => prev.filter((f) => f !== item.id));
        if (activeStream?.id === item.id) {
          setActiveStream(null);
        }
        if (editingStream?.id === item.id) {
          closeEditModal();
        }
        showToast(bi("تم حذف المنتج", "Offre supprimée", "Offer deleted"));
      } else {
        showToast(bi("تعذر حذف المنتج", "Échec de la suppression", "Failed to delete offer"));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleOpenStream = (item) => {
    const targetUrl = normalizeLiveUrl(item.live_url);
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      return;
    }
    openStreamModal(item);
  };

  const toggleFavorite = (id) => setFavorites((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const addToCart = (item) => {
    setCart((p) => [...p, item]);
    showToast(`${bi("أُضيف للسلة", "Ajouté au panier", "Added to cart")}: ${item.title.slice(0, 14)}`);
  };
  const removeFromCart = (idx) => setCart((p) => p.filter((_, i) => i !== idx));

  const formatPhone = (rawPhone) => {
    const raw = String(rawPhone || "").replace(/[^0-9]/g, "");
    if (!raw) return "";
    return raw.startsWith("0") ? country.dial + raw.slice(1) : raw;
  };

  const openWhatsApp = (item) => {
    const phone = formatPhone(item.whatsapp);
    if (!phone) return;
    const fee = getItemDeliveryFee(item);
    const totalWithDelivery = Number(item.price || 0) + fee;
    const deliveryLine = fee <= 0
      ? "التوصيل: مجاني"
      : `تكلفة التوصيل: ${fee} ${country.currency} | المجموع مع التوصيل: ${totalWithDelivery} ${country.currency}`;
    const text = encodeURIComponent(
      `LiveSouk (${country.name}): "${item.title}" - الثمن: ${item.price} ${country.currency} | ${deliveryLine}`
    );
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  const openCartWhatsApp = () => {
    if (cart.length === 0) return;
    const firstValidItem = cart.find((item) => formatPhone(item.whatsapp));
    const phone = formatPhone(firstValidItem?.whatsapp);
    if (!phone) return;

    const itemsSubtotal = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
    const deliveryTotal = cart.reduce((sum, item) => sum + getItemDeliveryFee(item), 0);
    const grandTotal = itemsSubtotal + deliveryTotal;

    const itemsLines = cart
      .map((item, idx) => {
        const fee = getItemDeliveryFee(item);
        const feeLabel = fee <= 0 ? "توصيل مجاني" : `توصيل ${fee} ${country.currency}`;
        return `${idx + 1}. ${item.title} (${item.seller || "Boutique"}) — ${item.price} ${country.currency} [${feeLabel}]`;
      })
      .join("\n");

    const message = [
      `LiveSouk (${country.name})`,
      `عدد المنتجات: ${cart.length}`,
      itemsLines,
      `مجموع المنتجات: ${itemsSubtotal} ${country.currency}`,
      `مجموع التوصيل: ${deliveryTotal === 0 ? "مجاني" : `${deliveryTotal} ${country.currency}`}`,
      `المجموع الكلي: ${grandTotal} ${country.currency}`,
    ].join("\n");

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const filteredStreams = streams.filter((item) => {
    if (activeTab === "favorites" && !favorites.includes(item.id)) return false;
    const matchCity = selectedCity === "ALL" || item.city?.includes(selectedCity);
    const matchCat = selectedCategory === "ALL" || item.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchQuery = !q || item.title?.toLowerCase().includes(q) || item.seller?.toLowerCase().includes(q) || item.city?.toLowerCase().includes(q);
    return matchCity && matchCat && matchQuery;
  });

  const cartItemsSubtotal = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const cartDeliveryTotal = cart.reduce((sum, item) => sum + getItemDeliveryFee(item), 0);
  const totalCartPrice = cartItemsSubtotal + cartDeliveryTotal;

  const activeImages = activeStream ? getAllItemImages(activeStream) : [];
  const activeVideos = activeStream ? getAllItemVideos(activeStream) : [];

  return (
    <div dir="rtl" style={ZELLIGE_BG_STYLE} className="min-h-screen text-[#2C241E] font-sans pb-28">
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#2C241E] text-[#FAF7F2] px-5 py-2 rounded-full shadow-xl border border-[#D4A33C]/40 flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-[#D4A33C]" /><span>{toast}</span>
        </div>
      )}

      <div style={{ backgroundColor: "#2E5A44" }} className="text-[#FAF7F2] text-[11px] font-extrabold py-1.5 px-3 text-center flex items-center justify-center gap-2">
        <Zap className="w-3.5 h-3.5 fill-[#D4A33C] text-[#D4A33C] shrink-0" />
        <span>{bi("الدفع عند الاستلام", "Paiement à la livraison", "Cash on Delivery")}</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-xl border-b border-[#E5DEC9]">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <LiveSoukSoukPinLogo />

          <div className="flex items-center gap-2">
            <select
              aria-label="اختيار الدولة • Country"
              value={countryCode}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="bg-[#F7F3EB] border border-[#E5DEC9] rounded-xl px-2.5 py-1.5 text-xs font-extrabold text-[#2C241E] outline-none focus:border-[#B44328] max-w-[175px] sm:max-w-none"
            >
              {Object.entries(COUNTRIES).map(([code, c]) => (
                <option key={code} value={code}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>

            <button type="button" onClick={() => setIsCartOpen(true)} className="relative p-2.5 rounded-xl bg-[#F7F3EB] border border-[#E5DEC9]">
              <ShoppingBag className="w-4 h-4 text-[#B44328]" />
              {cart.length > 0 && <span style={{ backgroundColor: "#B44328" }} className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-white text-[9px] font-black flex items-center justify-center">{cart.length}</span>}
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-4 pb-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#B44328] absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={bi("ابحث عن منتج، متجر، مدينة...", "Rechercher produit, boutique, ville...", "Search product, store, city...")}
              className="w-full pr-10 pl-4 py-2 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] text-xs text-[#2C241E] outline-none focus:border-[#B44328]"
            />
          </div>
        </div>
      </header>

      {streams.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 pt-3.5">
          <div className="flex items-center gap-3.5 overflow-x-auto pb-2 no-scrollbar">
            <button type="button" onClick={openAddModal} className="flex flex-col items-center gap-1 shrink-0">
              <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border-2 border-dashed border-[#B44328] flex items-center justify-center text-[#B44328]">
                <Plus className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-[#5C4E42]">{bi("بثك", "Direct", "Live")}</span>
            </button>
            {streams.slice(0, 10).map((story) => {
              const storyImages = getAllItemImages(story);
              return (
                <button type="button" key={`story-${story.id}`} onClick={() => handleOpenStream(story)} className="flex flex-col items-center gap-1 shrink-0">
                  <div style={{ background: "linear-gradient(45deg, #D4A33C, #B44328, #2E5A44)" }} className="relative p-[2.5px] rounded-full">
                    {storyImages[0] ? (
                      <img src={storyImages[0]} alt={story.seller} className="w-[52px] h-[52px] rounded-full object-cover border-2 border-[#FAF7F2]" />
                    ) : (
                      <div className="w-[52px] h-[52px] rounded-full bg-[#FAF7F2] flex items-center justify-center font-black text-base text-[#2C241E] border-2 border-[#FAF7F2]">
                        {story.seller?.charAt(0) || "S"}
                      </div>
                    )}
                    <span style={{ backgroundColor: "#B44328" }} className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-white text-[7px] font-black px-1.5 rounded-full">LIVE</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#5C4E42] max-w-[64px] truncate">{story.seller}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 pt-2.5 space-y-3">
        <div style={{ background: "linear-gradient(135deg, #B44328 0%, #8E301B 55%, #2E5A44 100%)" }} className="rounded-3xl text-[#FAF7F2] p-5 sm:p-7 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-[11px] font-extrabold text-[#FDE68A] mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{country.flag} {bi("سوق مباشر", "Shopping en direct", "Live Shopping")}</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-black leading-snug mb-1.5">
              {bi("عروض حية من قلب السوق", "Offres en direct du marché", "Live deals straight from the market")}
            </h1>
            <p className="text-[#FAF7F2]/90 text-xs sm:text-sm">
              {bi("اطلب مباشرة عبر واتساب", "Commandez directement sur WhatsApp", "Order directly via WhatsApp")}
            </p>
          </div>
          <button type="button" onClick={openAddModal} className="self-start sm:self-center bg-[#FAF7F2] text-[#B44328] px-4 py-3 rounded-2xl text-xs font-black flex items-center gap-2 shadow-md shrink-0">
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>{bi("أضف عرضك", "Publier", "Post Offer")}</span>
          </button>
        </div>

        {showSellerGuide && (
          <div className="bg-[#FAF7F2]/95 rounded-3xl border border-[#E5DEC9] p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span style={{ backgroundColor: "#2E5A44" }} className="w-7 h-7 rounded-xl text-white flex items-center justify-center shrink-0">
                  <Store className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-xs sm:text-sm font-black text-[#2C241E]">
                    كيف يضع البائع منتجه ويتواصل مع الزبناء؟ (5 مراحل)
                  </h2>
                  <p className="text-[10px] text-[#7A6B5D] font-bold">
                    من إضافة العرض مع التوصيل والوسائط إلى استقبال الطلبات مباشرة على واتساب
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSellerGuide(false)}
                className="p-1.5 rounded-xl bg-[#F7F3EB] border border-[#E5DEC9] text-[#7A6B5D] hover:text-[#2C241E]"
                aria-label="إخفاء الدليل"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {SELLER_JOURNEY_STEPS.map((s) => {
                const IconComp = s.icon;
                return (
                  <div key={s.step} className="bg-[#F7F3EB] rounded-2xl p-3 border border-[#E5DEC9] flex flex-col justify-between gap-1.5">
                    <div className="flex items-center justify-between">
                      <span style={{ backgroundColor: "#B44328" }} className="w-5 h-5 rounded-full text-white text-[10px] font-black flex items-center justify-center">
                        {s.step}
                      </span>
                      <IconComp className="w-4 h-4 text-[#2E5A44]" />
                    </div>
                    <p className="text-xs font-black text-[#2C241E]">{s.title}</p>
                    <p className="text-[10px] text-[#5C4E42] leading-relaxed">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-4 space-y-2.5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button type="button" onClick={() => setSelectedCategory("ALL")} style={selectedCategory === "ALL" ? { backgroundColor: "#2C241E", color: "#FDE68A" } : {}} className={`px-3.5 py-1.5 rounded-2xl text-xs font-extrabold shrink-0 ${selectedCategory !== "ALL" ? "bg-[#FAF7F2] text-[#5C4E42] border border-[#E5DEC9]" : ""}`}>
            🔥 {bi("الكل", "Tout", "All")}
          </button>
          {CATEGORIES.map((cat) => (
            <button type="button" key={cat.id} onClick={() => setSelectedCategory(cat.id)} style={selectedCategory === cat.id ? { backgroundColor: "#2C241E", color: "#FDE68A" } : {}} className={`px-3.5 py-1.5 rounded-2xl text-xs font-extrabold shrink-0 flex items-center gap-1.5 ${selectedCategory !== cat.id ? "bg-[#FAF7F2] text-[#5C4E42] border border-[#E5DEC9]" : ""}`}>
              <span>{cat.icon}</span><span>{bi(cat.ar, cat.fr, cat.en)}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:max-w-sm">
            <MapPin className="w-4 h-4 text-[#B44328] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="اختيار المدينة • Select City"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full pr-9 pl-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] text-xs font-extrabold text-[#2C241E] outline-none focus:border-[#B44328]"
            >
              <option value="ALL">{country.flag} {bi(`كل المدن (${country.cities.length})`, `Toutes les villes (${country.cities.length})`, `All Cities (${country.cities.length})`)}</option>
              {country.cities.map((c) => (
                <option key={c.ar} value={c.ar}>
                  {c.ar} • {c.alt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 pt-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm sm:text-base font-black text-[#2C241E] flex items-center gap-2 bg-[#FAF7F2]/90 px-3 py-1.5 rounded-2xl border border-[#E5DEC9]">
            <Flame className="w-5 h-5 text-[#B44328] fill-[#B44328]" />
            <span>
              {activeTab === "favorites"
                ? bi("المفضلة", "Favoris", "Favorites")
                : bi("العروض المباشرة", "Offres en direct", "Live Offers")}
            </span>
            <span className="text-xs font-bold text-[#7A6B5D]">({filteredStreams.length})</span>
          </h2>
          {loading && <Loader2 className="w-4 h-4 text-[#B44328] animate-spin" />}
        </div>

        {!loading && filteredStreams.length === 0 ? (
          <div className="bg-[#FAF7F2]/95 rounded-3xl border border-[#E5DEC9] p-10 text-center space-y-2">
            <Store className="w-10 h-10 text-[#B44328] mx-auto" />
            <p className="text-sm font-bold text-[#5C4E42]">
              {bi("لا توجد عروض حالياً", "Aucune offre disponible", "No offers available")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStreams.map((item, idx) => {
              const catObj = CATEGORIES.find((c) => c.id === item.category);
              const catLabel = catObj ? bi(catObj.ar, catObj.fr, catObj.en) : item.category;
              const cardBg = SAFE_GRADIENTS[idx % SAFE_GRADIENTS.length];
              const itemImages = getAllItemImages(item);
              const itemVideos = getAllItemVideos(item);
              const currentCardImgIdx = cardImageIndexes[item.id] || 0;
              const displayImage = itemImages[currentCardImgIdx % Math.max(itemImages.length, 1)] || null;

              return (
                <article key={item.id} className="bg-[#FAF7F2] rounded-[26px] border border-[#E5DEC9] overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col">
                  <div
                    onClick={() => handleOpenStream(item)}
                    style={{ background: cardBg }}
                    className="relative h-56 p-4 text-white flex flex-col justify-between cursor-pointer overflow-hidden"
                  >
                    {displayImage ? (
                      <>
                        <img
                          src={displayImage}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/45" />
                      </>
                    ) : (
                      <div
                        className="absolute inset-0 opacity-15 pointer-events-none"
                        style={{
                          backgroundImage: "radial-gradient(circle at 20% 25%, #FDE68A 2px, transparent 2px), radial-gradient(circle at 80% 75%, #FDE68A 2px, transparent 2px)",
                          backgroundSize: "24px 24px",
                        }}
                      />
                    )}

                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span style={{ backgroundColor: "#B44328" }} className="border border-white/30 text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                          {bi("DIRECT", "DIRECT", "LIVE")}
                        </span>
                        <span className="bg-black/40 backdrop-blur-md text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                          <Eye className="w-3 h-3" />{item.viewers || 43}
                        </span>
                        {itemImages.length > 1 && (
                          <span className="bg-black/55 backdrop-blur-md text-[10px] font-black px-2 py-1 rounded-full flex items-center gap-1">
                            <ImageIcon className="w-3 h-3 text-[#FDE68A]" /> {itemImages.length}
                          </span>
                        )}
                        {itemVideos.length > 0 && (
                          <span className="bg-[#2E5A44]/90 backdrop-blur-md text-[10px] font-black px-2 py-1 rounded-full flex items-center gap-1">
                            <Video className="w-3 h-3 text-[#FDE68A]" /> {itemVideos.length > 1 ? `${itemVideos.length} VIDEOS` : "VIDEO"}
                          </span>
                        )}
                      </div>
                      <button type="button" onClick={(e) => { e.stopPropagation(); navigator.share?.({ title: item.title, url: window.location.href }); }} className="p-2 rounded-full bg-black/35 hover:bg-black/50">
                        <Share2 className="w-3.5 h-3.5 text-white" />
                      </button>
                    </div>

                    {itemImages.length > 1 && (
                      <div className="relative z-10 flex items-center justify-between px-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCardImageIndexes((prev) => ({
                              ...prev,
                              [item.id]: (currentCardImgIdx + 1) % itemImages.length,
                            }));
                          }}
                          className="p-1.5 rounded-full bg-black/45 hover:bg-black/65 text-white"
                          aria-label="الصورة التالية"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCardImageIndexes((prev) => ({
                              ...prev,
                              [item.id]: (currentCardImgIdx - 1 + itemImages.length) % itemImages.length,
                            }));
                          }}
                          className="p-1.5 rounded-full bg-black/45 hover:bg-black/65 text-white"
                          aria-label="الصورة السابقة"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    <div className="relative z-10 flex flex-col items-center gap-2 my-auto">
                      {!displayImage && (
                        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg">
                          <span className="text-2xl">{catObj?.icon || "🛍️"}</span>
                        </div>
                      )}
                      <span className="bg-black/45 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold text-[#FDE68A] flex items-center gap-1.5 shadow">
                        {item.live_url ? <ExternalLink className="w-3 h-3 text-[#FDE68A]" /> : <Play className="w-3 h-3 fill-[#FDE68A]" />}
                        {item.live_url
                          ? bi("شاهد العرض المباشر", "Voir le direct", "Watch Live")
                          : itemVideos.length > 0
                            ? bi("شاهد فيديو المنتج", "Voir la vidéo", "Watch Video")
                            : bi("شاهد العرض المباشر", "Voir le direct", "Watch Live")}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center justify-between gap-1.5">
                      <span className="bg-[#FAF7F2] text-[#2C241E] px-2.5 py-1 rounded-xl text-[10px] font-black truncate shadow-sm">{catLabel}</span>
                      <span className="bg-black/45 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-[#FDE68A] shrink-0" />{item.city}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 onClick={() => openStreamModal(item)} className="font-black text-[#2C241E] text-base leading-snug cursor-pointer">{item.title}</h3>
                        <button type="button" onClick={() => toggleFavorite(item.id)} className="p-2 rounded-xl bg-[#F7F3EB] border border-[#E5DEC9] shrink-0">
                          <Heart className={`w-4 h-4 ${favorites.includes(item.id) ? "fill-[#B44328] text-[#B44328]" : "text-[#7A6B5D]"}`} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between text-xs mb-3 pb-3 border-b border-[#E5DEC9]">
                        <span className="font-bold text-[#5C4E42] flex items-center gap-1.5">
                          <span style={{ backgroundColor: "#2E5A44" }} className="w-5 h-5 rounded-full text-white font-black flex items-center justify-center text-[10px]">{item.seller?.charAt(0) || "S"}</span>
                          {item.seller} <ShieldCheck className="w-3.5 h-3.5 text-[#2E5A44]" />
                        </span>
                        <span className="flex items-center gap-1 text-[#B45309] font-extrabold">
                          <Star className="w-3.5 h-3.5 fill-[#D4A33C] text-[#D4A33C]" />{item.rating || "5.0"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="flex-1 py-1.5 px-2.5 rounded-xl bg-[#F7F3EB] hover:bg-[#EFE9DC] border border-[#E5DEC9] text-[#2C241E] text-[11px] font-extrabold flex items-center justify-center gap-1.5 transition"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[#2E5A44]" />
                          <span>{bi("تعديل", "Modifier", "Edit")}</span>
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === item.id}
                          onClick={() => handleDeleteOffer(item)}
                          className="flex-1 py-1.5 px-2.5 rounded-xl bg-[#FDF2F0] hover:bg-[#FBE4DF] border border-[#F3C6BC] text-[#B44328] text-[11px] font-extrabold flex items-center justify-center gap-1.5 transition disabled:opacity-60"
                        >
                          {deletingId === item.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                          <span>{bi("حذف", "Supprimer", "Delete")}</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-xl font-black text-[#B44328]">{item.price} <span className="text-[11px] font-bold text-[#5C4E42]">{country.currency}</span></span>
                          <span className="block text-[10px] text-[#2E5A44] font-bold flex items-center gap-1 mt-0.5">
                            <Truck className="w-3 h-3 shrink-0" />
                            <span>{getDeliveryBadgeText(item)}</span>
                          </span>
                        </div>
                        <button type="button" onClick={() => addToCart(item)} className="px-3 py-2 rounded-xl bg-[#F7F3EB] border border-[#E5DEC9] text-[#2C241E] text-[11px] font-extrabold shrink-0">
                          + {bi("السلة", "Panier", "Cart")}
                        </button>
                      </div>
                      <button type="button" onClick={() => openWhatsApp(item)} style={{ backgroundColor: "#2E5A44" }} className="w-full py-3 rounded-2xl text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm">
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>{bi("اطلب عبر واتساب", "Commander sur WhatsApp", "Order on WhatsApp")}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-lg bg-[#FAF7F2]/95 backdrop-blur-xl border border-[#E5DEC9] rounded-3xl px-2 py-2 shadow-xl flex items-center justify-around">
        <button type="button" onClick={() => { setActiveTab("home"); setSelectedCategory("ALL"); }} className={`flex flex-col items-center gap-0.5 py-1 px-1.5 ${activeTab === "home" ? "text-[#B44328]" : "text-[#7A6B5D]"}`}>
          <Home className="w-5 h-5" /><span className="text-[9px] font-extrabold">{bi("الرئيسية", "Accueil", "Home")}</span>
        </button>
        <button type="button" onClick={() => { setActiveTab("home"); window.scrollTo({ top: 240, behavior: "smooth" }); }} className="flex flex-col items-center gap-0.5 py-1 px-1.5 text-[#7A6B5D]">
          <Compass className="w-5 h-5" /><span className="text-[9px] font-extrabold">{bi("المدن", "Villes", "Cities")}</span>
        </button>
        <button type="button" onClick={openAddModal} style={{ backgroundColor: "#B44328" }} className="w-12 h-12 -mt-6 rounded-2xl text-white flex items-center justify-center shadow-lg border-4 border-[#F7F3EB] shrink-0">
          <Plus className="w-6 h-6 stroke-[3]" />
        </button>
        <button type="button" onClick={() => setActiveTab("favorites")} className={`flex flex-col items-center gap-0.5 py-1 px-1.5 ${activeTab === "favorites" ? "text-[#B44328]" : "text-[#7A6B5D]"}`}>
          <Heart className="w-5 h-5" /><span className="text-[9px] font-extrabold">{bi("المفضلة", "Favoris", "Favorites")}</span>
        </button>
        <button type="button" onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center gap-0.5 py-1 px-1.5 text-[#7A6B5D]">
          <ShoppingBag className="w-5 h-5" /><span className="text-[9px] font-extrabold">{bi("السلة", "Panier", "Cart")}</span>
          {cart.length > 0 && <span style={{ backgroundColor: "#B44328" }} className="absolute top-0.5 right-1 w-4 h-4 rounded-full text-white text-[9px] font-black flex items-center justify-center">{cart.length}</span>}
        </button>
      </nav>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-3xl max-w-md w-full p-6 border border-[#E5DEC9] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5DEC9]">
              <h3 className="text-sm font-black flex items-center gap-2"><Sparkles className="w-5 h-5 text-[#B44328]" /><span>{bi("نشر عرض مباشر", "Publier une offre", "Post Live Offer")}</span></h3>
              <div className="flex items-center gap-1.5">
                {(formData.title || formData.seller || formData.price || formData.whatsapp || formData.live_url || !formData.free_delivery || formData.delivery_fee || imageFiles.length > 0 || videoFiles.length > 0) && (
                  <button
                    type="button"
                    onClick={clearDraft}
                    className="px-2.5 py-1.5 rounded-xl bg-[#F7F3EB] border border-[#E5DEC9] text-[10px] font-extrabold text-[#B44328]"
                  >
                    {bi("مسح المسودة", "Effacer", "Clear")}
                  </button>
                )}
                <button type="button" onClick={closeAddModal} className="p-2 rounded-xl bg-[#F7F3EB]"><X className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="mb-3.5 bg-[#EEF3EF] border border-[#C7D8CC] rounded-2xl p-3 text-[11px] text-[#1E3A2F] space-y-1">
              <p className="font-black text-[#2E5A44]">مراحل نشر المنتج والتواصل مع الزبناء:</p>
              <p>1. اكتب بيانات المنتج والمدينة والفئة ورقم واتساب.</p>
              <p>2. حدد التوصيل (مجاني أو بتكلفة) وأضف عدداً مفتوحاً من الصور والفيديوهات أو رابط البث.</p>
              <p>3. اضغط «نشر العرض الآن» لتستقبل طلبات الزبناء مباشرة على واتساب.</p>
            </div>

            <form onSubmit={handleAddOffer} className="space-y-3 text-sm">
              <div>
                <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("اسم المنتج *", "Produit *", "Product *")}</label>
                <input required type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("المتجر *", "Boutique *", "Store *")}</label>
                  <input required type="text" value={formData.seller} onChange={(e) => setFormData({ ...formData, seller: e.target.value })} className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
                </div>
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("الثمن *", "Prix *", "Price *")}</label>
                  <input required type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
                </div>
              </div>

              <div className="bg-[#F7F3EB] p-3 rounded-2xl border border-[#E5DEC9] space-y-2.5">
                <label className="flex items-center gap-1.5 font-bold text-[#5C4E42] text-xs">
                  <Truck className="w-3.5 h-3.5 text-[#2E5A44]" />
                  <span>{bi("خيار التوصيل", "Option de livraison", "Delivery Option")}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, free_delivery: true, delivery_fee: "" })}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold border transition ${
                      formData.free_delivery
                        ? "bg-[#2E5A44] text-white border-[#2E5A44]"
                        : "bg-[#FAF7F2] text-[#5C4E42] border-[#E5DEC9]"
                    }`}
                  >
                    {bi("توصيل مجاني", "Livraison gratuite", "Free Delivery")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, free_delivery: false })}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold border transition ${
                      !formData.free_delivery
                        ? "bg-[#B44328] text-white border-[#B44328]"
                        : "bg-[#FAF7F2] text-[#5C4E42] border-[#E5DEC9]"
                    }`}
                  >
                    {bi("توصيل بمقابل", "Livraison payante", "Paid Delivery")}
                  </button>
                </div>

                {!formData.free_delivery && (
                  <div>
                    <label className="block font-bold text-[#5C4E42] mb-1 text-xs">
                      {bi(`تكلفة التوصيل (${country.currency}) *`, `Frais de livraison (${country.currency}) *`, `Delivery Fee (${country.currency}) *`)}
                    </label>
                    <input
                      required={!formData.free_delivery}
                      type="number"
                      min="1"
                      step="any"
                      value={formData.delivery_fee}
                      onChange={(e) => setFormData({ ...formData, delivery_fee: e.target.value })}
                      placeholder="مثال: 30"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] text-xs"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("المدينة", "Ville", "City")}</label>
                  <select value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] text-xs">
                    {country.cities.map((c) => <option key={c.ar} value={`${c.ar} • ${c.alt}`}>{c.ar} • {c.alt}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("الفئة", "Catégorie", "Category")}</label>
                  <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] text-xs">
                    {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{bi(c.ar, c.fr, c.en)}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("رقم واتساب *", "WhatsApp *", "WhatsApp *")}</label>
                <input required type="tel" value={formData.whatsapp} onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-bold text-[#5C4E42] mb-1 text-xs">
                  <Link2 className="w-3.5 h-3.5 text-[#B44328]" />
                  <span>{bi("رابط البث المباشر (اختياري)", "Lien du direct (optionnel)", "Live Stream Link (optional)")}</span>
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={formData.live_url}
                  onChange={(e) => setFormData({ ...formData, live_url: e.target.value })}
                  placeholder="https://tiktok.com/... أو instagram.com/... أو youtube.com/..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <label className="flex flex-col items-center justify-center gap-1 p-3 rounded-2xl bg-[#F7F3EB] border border-dashed border-[#B44328] cursor-pointer text-center">
                  <ImageIcon className="w-5 h-5 text-[#B44328]" />
                  <span className="text-[11px] font-extrabold text-[#2C241E]">
                    {imageFiles.length > 0 ? `${imageFiles.length} ${bi("صور مختارة", "photos", "photos")}` : bi("صور المنتج (متعددة)", "Photos produit", "Product Photos")}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setImageFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>

                <label className="flex flex-col items-center justify-center gap-1 p-3 rounded-2xl bg-[#F7F3EB] border border-dashed border-[#2E5A44] cursor-pointer text-center">
                  <Video className="w-5 h-5 text-[#2E5A44]" />
                  <span className="text-[11px] font-extrabold text-[#2C241E]">
                    {videoFiles.length > 0 ? `${videoFiles.length} ${bi("فيديوهات مختارة", "vidéos", "videos")}` : bi("فيديوهات المنتج (متعددة)", "Vidéos produit", "Product Videos")}
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    multiple
                    onChange={(e) => setVideoFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>
              </div>

              <button type="submit" disabled={submitting} style={{ backgroundColor: "#B44328" }} className="w-full py-3 rounded-2xl text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2">
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{bi("جاري الرفع والنشر...", "Envoi en cours...", "Uploading...")}</span>
                  </>
                ) : (
                  <span>{bi("نشر العرض الآن", "Publier maintenant", "Publish Now")}</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {editingStream && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-3xl max-w-md w-full p-6 border border-[#E5DEC9] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5DEC9]">
              <h3 className="text-sm font-black flex items-center gap-2">
                <Pencil className="w-4 h-4 text-[#2E5A44]" />
                <span>{bi("تعديل المنتج", "Modifier l'offre", "Edit Offer")}</span>
              </h3>
              <button type="button" onClick={closeEditModal} className="p-2 rounded-xl bg-[#F7F3EB]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateOffer} className="space-y-3 text-sm">
              <div>
                <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("اسم المنتج *", "Produit *", "Product *")}</label>
                <input required type="text" value={editFormData.title} onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("المتجر *", "Boutique *", "Store *")}</label>
                  <input required type="text" value={editFormData.seller} onChange={(e) => setEditFormData({ ...editFormData, seller: e.target.value })} className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
                </div>
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("الثمن *", "Prix *", "Price *")}</label>
                  <input required type="number" value={editFormData.price} onChange={(e) => setEditFormData({ ...editFormData, price: e.target.value })} className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
                </div>
              </div>

              <div className="bg-[#F7F3EB] p-3 rounded-2xl border border-[#E5DEC9] space-y-2.5">
                <label className="flex items-center gap-1.5 font-bold text-[#5C4E42] text-xs">
                  <Truck className="w-3.5 h-3.5 text-[#2E5A44]" />
                  <span>{bi("خيار التوصيل", "Option de livraison", "Delivery Option")}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditFormData({ ...editFormData, free_delivery: true, delivery_fee: "" })}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold border transition ${
                      editFormData.free_delivery
                        ? "bg-[#2E5A44] text-white border-[#2E5A44]"
                        : "bg-[#FAF7F2] text-[#5C4E42] border-[#E5DEC9]"
                    }`}
                  >
                    {bi("توصيل مجاني", "Livraison gratuite", "Free Delivery")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditFormData({ ...editFormData, free_delivery: false })}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold border transition ${
                      !editFormData.free_delivery
                        ? "bg-[#B44328] text-white border-[#B44328]"
                        : "bg-[#FAF7F2] text-[#5C4E42] border-[#E5DEC9]"
                    }`}
                  >
                    {bi("توصيل بمقابل", "Livraison payante", "Paid Delivery")}
                  </button>
                </div>

                {!editFormData.free_delivery && (
                  <div>
                    <label className="block font-bold text-[#5C4E42] mb-1 text-xs">
                      {bi(`تكلفة التوصيل (${country.currency}) *`, `Frais de livraison (${country.currency}) *`, `Delivery Fee (${country.currency}) *`)}
                    </label>
                    <input
                      required={!editFormData.free_delivery}
                      type="number"
                      min="1"
                      step="any"
                      value={editFormData.delivery_fee}
                      onChange={(e) => setEditFormData({ ...editFormData, delivery_fee: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] text-xs"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("المدينة", "Ville", "City")}</label>
                  <select value={editFormData.city} onChange={(e) => setEditFormData({ ...editFormData, city: e.target.value })} className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] text-xs">
                    {country.cities.map((c) => <option key={c.ar} value={`${c.ar} • ${c.alt}`}>{c.ar} • {c.alt}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("الفئة", "Catégorie", "Category")}</label>
                  <select value={editFormData.category} onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })} className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] text-xs">
                    {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{bi(c.ar, c.fr, c.en)}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#5C4E42] mb-1 text-xs">{bi("رقم واتساب *", "WhatsApp *", "WhatsApp *")}</label>
                <input required type="tel" value={editFormData.whatsapp} onChange={(e) => setEditFormData({ ...editFormData, whatsapp: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9]" />
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-bold text-[#5C4E42] mb-1 text-xs">
                  <Link2 className="w-3.5 h-3.5 text-[#B44328]" />
                  <span>{bi("رابط البث المباشر (اختياري)", "Lien du direct (optionnel)", "Live Stream Link (optional)")}</span>
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={editFormData.live_url}
                  onChange={(e) => setEditFormData({ ...editFormData, live_url: e.target.value })}
                  placeholder="https://tiktok.com/... أو instagram.com/... أو youtube.com/..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <label className="flex flex-col items-center justify-center gap-1 p-3 rounded-2xl bg-[#F7F3EB] border border-dashed border-[#B44328] cursor-pointer text-center">
                  <ImageIcon className="w-5 h-5 text-[#B44328]" />
                  <span className="text-[11px] font-extrabold text-[#2C241E]">
                    {editImageFiles.length > 0 ? `+${editImageFiles.length} ${bi("صور جديدة", "photos", "photos")}` : bi("إضافة صور", "Ajouter photos", "Add Photos")}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setEditImageFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>

                <label className="flex flex-col items-center justify-center gap-1 p-3 rounded-2xl bg-[#F7F3EB] border border-dashed border-[#2E5A44] cursor-pointer text-center">
                  <Video className="w-5 h-5 text-[#2E5A44]" />
                  <span className="text-[11px] font-extrabold text-[#2C241E]">
                    {editVideoFiles.length > 0 ? `+${editVideoFiles.length} ${bi("فيديوهات جديدة", "vidéos", "videos")}` : bi("إضافة فيديوهات", "Ajouter vidéos", "Add Videos")}
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    multiple
                    onChange={(e) => setEditVideoFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>
              </div>

              <button type="submit" disabled={submitting} style={{ backgroundColor: "#2E5A44" }} className="w-full py-3 rounded-2xl text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2">
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{bi("جاري حفظ التعديلات...", "Mise à jour...", "Saving...")}</span>
                  </>
                ) : (
                  <span>{bi("حفظ التعديلات", "Enregistrer", "Save Changes")}</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/60 backdrop-blur-sm flex justify-end">
          <div className="bg-[#FAF7F2] w-full max-w-md h-full p-6 flex flex-col justify-between border-r border-[#E5DEC9]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5DEC9]">
                <h3 className="text-sm font-black flex items-center gap-2"><ShoppingBag className="w-5 h-5 text-[#B44328]" /><span>{bi("السلة", "Panier", "Cart")} ({cart.length})</span></h3>
                <button type="button" onClick={() => setIsCartOpen(false)} className="p-2 rounded-xl bg-[#F7F3EB]"><X className="w-5 h-5" /></button>
              </div>
              {cart.length === 0 ? <p className="text-center text-[#7A6B5D] py-16 text-xs font-bold">{bi("السلة فارغة", "Panier vide", "Cart is empty")}</p> : (
                <div className="divide-y divide-[#E5DEC9] max-h-[60vh] overflow-y-auto mt-2">
                  {cart.map((item, idx) => (
                    <div key={idx} className="py-3.5 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-sm">{item.title}</p>
                        <p className="text-[11px] text-[#7A6B5D]">{item.seller}</p>
                        <p className="text-xs text-[#B44328] font-bold">{item.price} {country.currency}</p>
                        <p className="text-[10px] text-[#2E5A44] font-bold">{getDeliveryBadgeText(item)}</p>
                      </div>
                      <button type="button" onClick={() => removeFromCart(idx)} className="p-2 text-[#7A6B5D]"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="pt-4 border-t border-[#E5DEC9] space-y-2">
                <div className="flex justify-between text-xs font-bold text-[#5C4E42]">
                  <span>{bi("مجموع المنتجات", "Sous-total", "Subtotal")}:</span>
                  <span>{cartItemsSubtotal} {country.currency}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-[#2E5A44]">
                  <span>{bi("مجموع التوصيل", "Livraison", "Delivery")}:</span>
                  <span>{cartDeliveryTotal === 0 ? bi("مجاني", "Gratuit", "Free") : `${cartDeliveryTotal} ${country.currency}`}</span>
                </div>
                <div className="flex justify-between font-black text-sm pt-2 pb-2 border-t border-[#E5DEC9]">
                  <span>{bi("المجموع الكلي", "Total", "Total")}:</span>
                  <span className="text-[#B44328]">{totalCartPrice} {country.currency}</span>
                </div>
                <button type="button" onClick={openCartWhatsApp} style={{ backgroundColor: "#2E5A44" }} className="w-full py-3.5 rounded-2xl text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" /><span>{bi("إتمام الطلب عبر واتساب", "Commander sur WhatsApp", "Checkout on WhatsApp")}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {activeStream && (
        <div className="fixed inset-0 z-50 bg-[#2C241E]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-3xl max-w-lg w-full overflow-hidden border border-[#E5DEC9] shadow-2xl max-h-[90vh] overflow-y-auto">
            {activeVideos.length > 0 ? (
              <div className="relative bg-black">
                <video
                  key={activeVideos[activeVideoIndex % activeVideos.length]}
                  src={activeVideos[activeVideoIndex % activeVideos.length]}
                  poster={activeImages[0] || undefined}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-80 object-contain bg-black"
                />
                <button type="button" onClick={() => setActiveStream(null)} className="absolute top-3 left-3 bg-black/60 text-white p-2 rounded-full">
                  <X className="w-5 h-5" />
                </button>
                {activeVideos.length > 1 && (
                  <div className="flex items-center justify-center gap-2 p-2 bg-black/80 overflow-x-auto">
                    {activeVideos.map((_, vIdx) => (
                      <button
                        key={vIdx}
                        type="button"
                        onClick={() => setActiveVideoIndex(vIdx)}
                        className={`px-3 py-1 rounded-full text-[11px] font-black ${
                          activeVideoIndex === vIdx ? "bg-[#B44328] text-white" : "bg-white/15 text-white/80"
                        }`}
                      >
                        فيديو {vIdx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : activeImages.length > 0 ? (
              <div className="relative h-64 bg-black">
                <img src={activeImages[activeSlideIndex % activeImages.length]} alt={activeStream.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
                <div className="absolute top-4 inset-x-4 flex justify-between items-center text-white">
                  <span style={{ backgroundColor: "#B44328" }} className="px-3 py-1 rounded-full text-xs font-black">{bi("مباشر", "DIRECT", "LIVE")} • {activeStream.city}</span>
                  <button type="button" onClick={() => setActiveStream(null)} className="bg-black/45 p-2 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <h3 className="absolute bottom-4 inset-x-4 text-xl font-black text-white">{activeStream.title}</h3>
              </div>
            ) : (
              <div style={{ background: SAFE_GRADIENTS[0] }} className="h-52 p-6 text-white flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span style={{ backgroundColor: "#B44328" }} className="px-3 py-1 rounded-full text-xs font-black">{bi("مباشر", "DIRECT", "LIVE")} • {activeStream.city}</span>
                  <button type="button" onClick={() => setActiveStream(null)} className="bg-black/35 p-2 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <h3 className="text-xl font-black">{activeStream.title}</h3>
              </div>
            )}

            <div className="p-6 space-y-4">
              {activeImages.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {activeImages.map((imgUrl, iIdx) => (
                    <button
                      key={iIdx}
                      type="button"
                      onClick={() => setActiveSlideIndex(iIdx)}
                      className={`w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 ${
                        activeSlideIndex === iIdx ? "border-[#B44328]" : "border-transparent opacity-75"
                      }`}
                    >
                      <img src={imgUrl} alt={`${activeStream.title} ${iIdx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {activeVideos.length > 0 && <h3 className="text-lg font-black text-[#2C241E]">{activeStream.title}</h3>}
              <div className="flex items-center justify-between bg-[#F7F3EB] p-4 rounded-2xl border border-[#E5DEC9]">
                <div><p className="text-[11px] text-[#7A6B5D]">{bi("المتجر", "Boutique", "Store")}</p><p className="font-black text-base">{activeStream.seller}</p></div>
                <div>
                  <p className="text-[11px] text-[#7A6B5D]">{bi("الثمن", "Prix", "Price")}</p>
                  <p className="text-xl font-black text-[#B44328]">{activeStream.price} {country.currency}</p>
                  <p className="text-[10px] text-[#2E5A44] font-bold">{getDeliveryBadgeText(activeStream)}</p>
                </div>
              </div>
              <button type="button" onClick={() => openWhatsApp(activeStream)} style={{ backgroundColor: "#2E5A44" }} className="w-full py-3.5 rounded-2xl text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" /><span>{bi("اطلب عبر واتساب", "Commander sur WhatsApp", "Order on WhatsApp")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
