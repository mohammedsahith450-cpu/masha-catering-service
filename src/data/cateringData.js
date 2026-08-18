// Centralized Business Data for Masha Catering Service
// Client Reference Notes:
// Modify the placeholders ([Phone Number], [WhatsApp Number], [Location]) below
// to update your real contact info across the entire website instantly.

import heroBiryaniImg from '../assets/images/hero_biryani.png';
import muttonBiryaniImg from '../assets/images/mutton_biryani.png';
import neiSoruImg from '../assets/images/nei_soru.png';
import breadHalwaImg from '../assets/images/bread_halwa.png';
import cateringBuffetImg from '../assets/images/catering_buffet.png';

export const BUSINESS_INFO = {
  name: "Masha Catering Service",
  tagline: "Traditional Flavours, Made for Every Occasion",
  subtitle: "Delicious biryani and traditional dishes prepared for weddings, functions, celebrations and bulk orders.",
  
  // Placeholders as strictly requested - replace these with your actual details
  phonePlaceholder: "[Phone Number]",
  whatsappPlaceholder: "[WhatsApp Number]",
  locationPlaceholder: "[Location]",
  emailPlaceholder: "[Email Address]",

  // Clean raw values used for link building when client inserts real numbers
  rawWhatsapp: "[WHATSAPP_NUMBER]",
  rawPhone: "[PHONE_NUMBER]",

  heroImage: heroBiryaniImg,
  
  occasions: [
    "Weddings",
    "Marriage Functions",
    "Family Functions",
    "Ceremonies",
    "Parties",
    "Other Events"
  ]
};

export const SERVICES = [
  {
    id: "wedding-catering",
    title: "Wedding Catering",
    description: "Traditional food prepared for weddings and marriage functions with authentic flavour and bulk serving expertise.",
    iconName: "HeartHandshake"
  },
  {
    id: "function-catering",
    title: "Function Catering",
    description: "Specialized food service for family functions, housewarmings, naming ceremonies, and milestone celebrations.",
    iconName: "PartyPopper"
  },
  {
    id: "bulk-orders",
    title: "Bulk Food Orders",
    description: "Large quantity food preparation crafted with precision, consistency, and hot packaging for all event sizes.",
    iconName: "UtensilsCrossed"
  },
  {
    id: "custom-event-catering",
    title: "Custom Event Catering",
    description: "Flexible catering solutions tailored to your unique event requirements, guest counts, and meal schedules.",
    iconName: "Sparkles"
  }
];

export const SPECIALITIES = [
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    category: "Biryani",
    description: "Aromatic basmati rice cooked with succulent chicken pieces, traditional spices, and authentic flavours.",
    badge: "Available for Bulk Orders",
    image: heroBiryaniImg,
    fallbackUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "mutton-biryani",
    name: "Mutton Biryani",
    category: "Biryani",
    description: "Rich, tender mutton chunks slow-cooked with fragrant spices and long-grain biryani rice.",
    badge: "Enquire for Bulk Order",
    image: muttonBiryaniImg,
    fallbackUrl: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "nei-soru",
    name: "Nei Soru",
    category: "Traditional Dishes",
    description: "Authentic South Indian Ghee Rice cooked with pure ghee, whole aromatics, fried cashews, and raisins.",
    badge: "Available for Bulk Orders",
    image: neiSoruImg,
    fallbackUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "thalcha",
    name: "Thalcha",
    category: "Traditional Dishes",
    description: "Traditional brinjal and lentil Dalcha gravy, the classic accompaniment served alongside biryani and ghee rice.",
    badge: "Enquire for Bulk Order",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1000&auto=format&fit=crop",
    fallbackUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "bread-halwa",
    name: "Bread Halwa",
    category: "Desserts",
    description: "Rich, traditional sweet delicacy prepared with ghee, fried bread, cashews, and golden raisins.",
    badge: "Available for Bulk Orders",
    image: breadHalwaImg,
    fallbackUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "onion",
    name: "Onion",
    category: "Accompaniments",
    description: "Freshly prepared traditional Onion Raitha / Pacchadi, crafted with thick curd and fresh herbs.",
    badge: "Available for Bulk Orders",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=1000&auto=format&fit=crop",
    fallbackUrl: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=1000&auto=format&fit=crop"
  }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Signature Chicken Biryani Feast",
    category: "Biryani",
    image: heroBiryaniImg,
    caption: "Prepared in traditional style for large event orders."
  },
  {
    id: 2,
    title: "Special Mutton Biryani Pot",
    category: "Biryani",
    image: muttonBiryaniImg,
    caption: "Aromatic mutton biryani cooked to perfection."
  },
  {
    id: 3,
    title: "Traditional South Indian Ghee Rice (Nei Soru)",
    category: "Traditional Dishes",
    image: neiSoruImg,
    caption: "Fragrant Nei Soru cooked with pure ghee and cashews."
  },
  {
    id: 4,
    title: "Ghee Rich Bread Halwa Dessert",
    category: "Traditional Dishes",
    image: breadHalwaImg,
    caption: "Classic wedding meal sweet accompaniment."
  },
  {
    id: 5,
    title: "Marriage Function Buffet Setup",
    category: "Events",
    image: cateringBuffetImg,
    caption: "Full event catering setup for wedding celebrations."
  },
  {
    id: 6,
    title: "Traditional Feast Presentation",
    category: "Buffet",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=1000&auto=format&fit=crop",
    caption: "Clean, hygienic, and elegant food service setup."
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: "Traditional Food",
    description: "Prepared using time-tested recipes and authentic traditional spice blends for rich flavour.",
    iconName: "Flame"
  },
  {
    id: 2,
    title: "Bulk Orders",
    description: "Equipped to handle large quantity food preparation efficiently for any guest count.",
    iconName: "Users"
  },
  {
    id: 3,
    title: "Event Catering",
    description: "End-to-end food service solutions for seamless management at your special occasion.",
    iconName: "CalendarCheck"
  },
  {
    id: 4,
    title: "Wedding & Function Catering",
    description: "Specialized in marriage celebrations, ceremonies, and family functions with care.",
    iconName: "Award"
  }
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 1,
    placeholderText: "Customer testimonial will be added here.",
    eventTag: "Wedding Catering Client"
  },
  {
    id: 2,
    placeholderText: "Customer testimonial will be added here.",
    eventTag: "Family Function Client"
  },
  {
    id: 3,
    placeholderText: "Customer testimonial will be added here.",
    eventTag: "Bulk Order Client"
  }
];

// Helper to generate WhatsApp URL with pre-filled enquiry text
export const getWhatsAppLink = (dishName = "", customMessage = "") => {
  const number = BUSINESS_INFO.rawWhatsapp;
  let text = "Hi Masha Catering Service, I would like to enquire about catering services for an upcoming event.";
  if (dishName) {
    text = `Hi Masha Catering Service, I am interested in bulk order enquiry for ${dishName}. Please share details.`;
  } else if (customMessage) {
    text = customMessage;
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
};
