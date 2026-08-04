const products = [
  // Wheelchairs
  {
    id: 1,
    title: "Premium Manual Wheelchair",
    price: 349.99,
    rating: 4.8,
    category: "Wheelchairs",
    categorySlug: "wheelchairs",
    image: "https://ik.imagekit.io/StringStackPrasanna/manualwheel.webp",
    images: [
      "https://ik.imagekit.io/StringStackPrasanna/manualwheel.webp",
      "https://ik.imagekit.io/StringStackPrasanna/manualwheel.webp"
    ],
    description: "Lightweight and durable manual wheelchair with ergonomic design for maximum comfort and easy maneuverability. Perfect for both indoor and outdoor use.",
    features: ["Lightweight aluminum frame", "Foldable design", "Adjustable footrests", "Padded armrests", "Anti-tip wheels"],
    specifications: { "Weight Capacity": "120 kg", "Frame Material": "Aluminum", "Seat Width": "18 inches", "Weight": "14 kg", "Folded Width": "11 inches" },
    isNew: false,
    isTrending: true,
    stock: 25,
    brand: "MobilityPro"
  },
  {
    id: 2,
    title: "Royal Mobility Collection",
    price: 1299.99,
    rating: 4.9,
    category: "Wheelchairs",
    categorySlug: "wheelchairs",
    image: "https://ik.imagekit.io/StringStackPrasanna/home_image.png?updatedAt=1785776495523",
    images: [
      "https://ik.imagekit.io/StringStackPrasanna/sportswheel.jpeg",
      "https://ik.imagekit.io/StringStackPrasanna/foldabletravel.jpeg"
    ],
    description: "Handcrafted wheelchairs & mobility aids for modern care",
    features: ["Joystick control", "25km range battery", "Adjustable speed", "USB charging port", "LED headlights"],
    specifications: { "Weight Capacity": "150 kg", "Battery Life": "25 km", "Max Speed": "8 km/h", "Charging Time": "6 hours", "Motor": "Dual 250W" },
    isNew: true,
    isTrending: true,
    stock: 12,
    brand: "ElectraMove"
  },
  {
    id: 3,
    title: "Foldable Travel Wheelchair",
    price: 499.99,
    rating: 4.7,
    category: "Wheelchairs",
    categorySlug: "wheelchairs",
    image: "https://ik.imagekit.io/StringStackPrasanna/foldabletravel.jpeg",
    images: [
      "https://ik.imagekit.io/StringStackPrasanna/foldabletravel.jpeg",
      "https://ik.imagekit.io/StringStackPrasanna/foldabletravel.jpeg"
    ],
    description: "Ultra-lightweight foldable wheelchair perfect for travel and transport. Fits in most car trunks and airplane overhead compartments.",
    features: ["Ultra-lightweight 8kg", "Compact fold", "Travel bag included", "Quick-release wheels", "Airline approved"],
    specifications: { "Weight Capacity": "100 kg", "Frame Material": "Carbon fiber blend", "Seat Width": "17 inches", "Weight": "8 kg", "Folded Size": "24x14x10 inches" },
    isNew: true,
    isTrending: false,
    stock: 18,
    brand: "TravelEase"
  },
  {
    id: 4,
    title: "Sports Active Wheelchair",
    price: 899.99,
    rating: 4.6,
    category: "Wheelchairs",
    categorySlug: "wheelchairs",
    image: "https://ik.imagekit.io/StringStackPrasanna/sportswheel.jpeg",
    images: [
      "https://ik.imagekit.io/StringStackPrasanna/sportswheel.jpeg",
      "https://ik.imagekit.io/StringStackPrasanna/sportswheel.jpeg"
    ],
    description: "High-performance sports wheelchair designed for active individuals. Engineered for agility, speed, and competitive use.",
    features: ["Cambered wheels", "Rigid frame", "Anti-tip casters", "Quick-release axles", "Adjustable backrest"],
    specifications: { "Weight Capacity": "100 kg", "Frame Material": "Titanium alloy", "Seat Width": "16 inches", "Weight": "7.5 kg", "Wheel Size": "26 inches" },
    isNew: false,
    isTrending: true,
    stock: 8,
    brand: "ActiveSport"
  },

  // Walking Sticks
  {
    id: 5,
    title: "Ergonomic Walking Stick",
    price: 39.99,
    rating: 4.5,
    category: "Walking Sticks",
    categorySlug: "walking-sticks",
    image: "https://images.unsplash.com/photo-1581579438747-1dc8d1e058c6?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1581579438747-1dc8d1e058c6?w=600&q=80",
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80"
    ],
    description: "Adjustable height walking stick with ergonomic soft-grip handle and non-slip rubber tip. Ideal for daily walks and balance support.",
    features: ["Adjustable height", "Ergonomic grip", "Non-slip tip", "Lightweight aluminum", "Wrist strap"],
    specifications: { "Height Range": "30-39 inches", "Material": "Aluminum", "Handle": "Soft foam", "Weight": "340g", "Max Load": "100 kg" },
    isNew: false,
    isTrending: false,
    stock: 45,
    brand: "StepSure"
  },
  {
    id: 6,
    title: "Quad Cane with LED Light",
    price: 54.99,
    rating: 4.7,
    category: "Walking Sticks",
    categorySlug: "walking-sticks",
    image: "https://images.unsplash.com/photo-1581579438747-1dc8d1e058c6?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1581579438747-1dc8d1e058c6?w=600&q=80",
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80"
    ],
    description: "Four-point base quad cane with built-in LED light for enhanced stability and nighttime visibility. Provides superior balance support.",
    features: ["4-point base", "Built-in LED light", "Adjustable height", "360° pivot", "Ergonomic handle"],
    specifications: { "Base Type": "Quad (4 prong)", "Height Range": "28-37 inches", "Material": "Steel", "Weight": "600g", "Battery": "AAA x 2" },
    isNew: true,
    isTrending: true,
    stock: 30,
    brand: "StepSure"
  },

  // Crutches
  {
    id: 7,
    title: "Forearm Crutches (Pair)",
    price: 69.99,
    rating: 4.6,
    category: "Crutches",
    categorySlug: "crutches",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80",
      "https://images.unsplash.com/photo-1581579438747-1dc8d1e058c6?w=600&q=80"
    ],
    description: "Premium forearm crutches with adjustable height and ergonomic hand grips. Designed for long-term comfort and reliable support during recovery.",
    features: ["Ergonomic grips", "Adjustable cuff", "Shock-absorbing tips", "Height adjustable", "Lightweight"],
    specifications: { "Height Range": "4'6\" - 6'6\"", "Material": "Aircraft-grade aluminum", "Grip": "Anatomical", "Weight per crutch": "500g", "Max Load": "130 kg" },
    isNew: false,
    isTrending: false,
    stock: 35,
    brand: "CrutchCare"
  },
  {
    id: 8,
    title: "Underarm Crutches (Pair)",
    price: 44.99,
    rating: 4.4,
    category: "Crutches",
    categorySlug: "crutches",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80"
    ],
    description: "Classic underarm crutches with padded tops and hand grips for comfortable temporary use during injury recovery.",
    features: ["Padded underarm cushion", "Adjustable height", "Non-skid tips", "Push-button adjustment", "Comfortable grips"],
    specifications: { "User Height": "5'2\" - 5'10\"", "Material": "Aluminum", "Padding": "Foam cushion", "Weight per crutch": "620g", "Max Load": "136 kg" },
    isNew: false,
    isTrending: false,
    stock: 40,
    brand: "CrutchCare"
  },

  // Walkers & Rollators
  {
    id: 9,
    title: "Premium Rollator Walker",
    price: 189.99,
    rating: 4.8,
    category: "Walkers & Rollators",
    categorySlug: "walkers-rollators",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80"
    ],
    description: "Feature-rich rollator with padded seat, storage basket, and ergonomic brakes. Perfect for indoor and outdoor mobility with style and comfort.",
    features: ["Built-in padded seat", "Storage basket", "Ergonomic brakes", "8\" all-terrain wheels", "Foldable design"],
    specifications: { "Weight Capacity": "136 kg", "Seat Height": "22 inches", "Width": "24 inches", "Weight": "7.7 kg", "Wheel Size": "8 inches" },
    isNew: false,
    isTrending: true,
    stock: 20,
    brand: "WalkEasy"
  },
  {
    id: 10,
    title: "Folding Walker Frame",
    price: 79.99,
    rating: 4.5,
    category: "Walkers & Rollators",
    categorySlug: "walkers-rollators",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80"
    ],
    description: "Sturdy folding walker with height adjustment and front wheels for easy gliding. Compact and travel-friendly design for daily use.",
    features: ["Folding mechanism", "Front swivel wheels", "Height adjustable", "Rubber grips", "Lightweight frame"],
    specifications: { "Weight Capacity": "127 kg", "Height Range": "32-39 inches", "Width": "22 inches", "Weight": "3.2 kg", "Material": "Aluminum" },
    isNew: false,
    isTrending: false,
    stock: 28,
    brand: "WalkEasy"
  },

  // Mobility Aids
  {
    id: 11,
    title: "Knee Scooter",
    price: 229.99,
    rating: 4.7,
    category: "Mobility Aids",
    categorySlug: "mobility-aids",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80"
    ],
    description: "Comfortable knee scooter for hands-free mobility during foot or ankle recovery. Features steerable design and dual brakes.",
    features: ["Steerable design", "Dual handbrakes", "Padded knee platform", "Height adjustable", "Storage basket"],
    specifications: { "Weight Capacity": "136 kg", "Wheel Size": "10 inches", "Platform Height": "18-22 inches", "Weight": "10 kg", "Turning Radius": "42 inches" },
    isNew: true,
    isTrending: false,
    stock: 15,
    brand: "MobilityPro"
  },
  {
    id: 12,
    title: "Transfer Board",
    price: 49.99,
    rating: 4.3,
    category: "Mobility Aids",
    categorySlug: "mobility-aids",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"
    ],
    description: "Smooth glide transfer board for safe and easy transfers between wheelchair, bed, and car. Polished surface with tapered ends.",
    features: ["Polished surface", "Tapered ends", "Lightweight", "High weight capacity", "Carry handle"],
    specifications: { "Length": "30 inches", "Width": "8 inches", "Material": "Birch plywood", "Weight Capacity": "180 kg", "Weight": "1.4 kg" },
    isNew: false,
    isTrending: false,
    stock: 22,
    brand: "SafeTransfer"
  },

  // Orthopedic Supports
  {
    id: 14,
    title: "Knee Support Brace",
    price: 34.99,
    rating: 4.5,
    category: "Orthopedic Supports",
    categorySlug: "orthopedic-supports",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"
    ],
    description: "Adjustable knee support brace with stabilizers for pain relief and injury prevention. Breathable fabric for all-day wear comfort.",
    features: ["Dual stabilizers", "Adjustable straps", "Breathable fabric", "Anti-slip design", "Open patella"],
    specifications: { "Sizes": "S, M, L, XL", "Material": "Neoprene blend", "Closure": "Velcro straps", "Support Level": "Moderate", "Washable": "Yes" },
    isNew: false,
    isTrending: true,
    stock: 50,
    brand: "OrthoFlex"
  },
  {
    id: 15,
    title: "Lumbar Back Brace",
    price: 49.99,
    rating: 4.6,
    category: "Orthopedic Supports",
    categorySlug: "orthopedic-supports",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"
    ],
    description: "Medical-grade lumbar back brace with dual adjustment straps for targeted lower back support. Reduces pain and improves posture.",
    features: ["Dual adjustment", "Removable lumbar pad", "Breathable mesh", "Stays in place", "Unisex design"],
    specifications: { "Waist Range": "28-44 inches", "Height": "9 inches", "Material": "Elastic mesh", "Support Stays": "4 spring stays", "Washable": "Hand wash" },
    isNew: false,
    isTrending: false,
    stock: 38,
    brand: "OrthoFlex"
  },

  // Wheelchair Cushions
  {
    id: 19,
    title: "Memory Foam Wheelchair Cushion",
    price: 79.99,
    rating: 4.8,
    category: "Wheelchair Cushions",
    categorySlug: "wheelchair-cushions",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"
    ],
    description: "Premium memory foam wheelchair cushion with gel layer for pressure relief. Removable, washable cover with non-slip bottom.",
    features: ["Memory foam + gel", "Pressure relief", "Non-slip bottom", "Washable cover", "Contoured design"],
    specifications: { "Size": "18 x 16 x 3 inches", "Material": "Memory foam + cooling gel", "Cover": "Breathable mesh", "Weight": "1.2 kg", "Max Load": "120 kg" },
    isNew: false,
    isTrending: true,
    stock: 30,
    brand: "ComfortPlus"
  },

  // Bathroom Safety
  {
    id: 22,
    title: "Adjustable Shower Chair",
    price: 89.99,
    rating: 4.7,
    category: "Bathroom Safety",
    categorySlug: "bathroom-safety",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"
    ],
    description: "Height-adjustable shower chair with backrest and non-slip rubber feet. Aluminum frame for rust-free durability in wet environments.",
    features: ["Height adjustable", "Non-slip rubber feet", "Drainage holes", "Back support", "Tool-free assembly"],
    specifications: { "Weight Capacity": "150 kg", "Seat Height": "16-21 inches", "Seat Width": "19 inches", "Material": "Aluminum + PE", "Weight": "2.7 kg" },
    isNew: false,
    isTrending: false,
    stock: 22,
    brand: "BathSafe"
  },

  // Daily Living Aids
  {
    id: 26,
    title: "Reacher Grabber Tool",
    price: 19.99,
    rating: 4.4,
    category: "Daily Living Aids",
    categorySlug: "daily-living-aids",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=600&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"
    ],
    description: "Foldable long-reach grabber tool for picking up items without bending or stretching. Magnetic tip and jaw grip for versatile use.",
    features: ["32-inch reach", "Foldable design", "Magnetic tip", "Rotating jaw", "Lightweight"],
    specifications: { "Length": "32 inches", "Grip Force": "3 lbs", "Material": "Aluminum + ABS", "Weight": "200g", "Folded Length": "17 inches" },
    isNew: false,
    isTrending: false,
    stock: 65,
    brand: "EasyReach"
  },

  // Smart Assistive Devices
  {
    id: 30,
    title: "Smart Walking Stick",
    price: 149.99,
    rating: 4.8,
    category: "Smart Assistive Devices",
    categorySlug: "smart-assistive-devices",
    image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&q=80",
      "https://images.unsplash.com/photo-1581579438747-1dc8d1e058c6?w=600&q=80"
    ],
    description: "AI-powered smart walking stick with fall detection, GPS tracking, SOS alert button, and LED flashlight. Connects to smartphone app.",
    features: ["Fall detection", "GPS tracking", "SOS button", "LED flashlight", "Phone app connectivity"],
    specifications: { "Battery Life": "7 days", "Connectivity": "Bluetooth 5.0 + 4G", "Charging": "USB-C", "Weight": "420g", "Water Rating": "IPX5" },
    isNew: true,
    isTrending: true,
    stock: 20,
    brand: "SmartAid"
  },

  // Therapy & Rehabilitation
  {
    id: 34,
    title: "Resistance Therapy Bands Set",
    price: 29.99,
    rating: 4.6,
    category: "Therapy & Rehabilitation",
    categorySlug: "therapy-rehabilitation",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"
    ],
    description: "Set of 5 color-coded resistance therapy bands for physical therapy and rehabilitation exercises. Progressive resistance levels.",
    features: ["5 resistance levels", "Color coded", "Latex-free", "Carrying pouch", "Exercise guide included"],
    specifications: { "Set": "5 bands", "Lengths": "5 feet each", "Material": "TPE (latex-free)", "Levels": "Extra light to extra heavy", "Includes": "Door anchor + guide" },
    isNew: false,
    isTrending: false,
    stock: 45,
    brand: "RehabPro"
  },

  // Medical Monitoring Devices
  {
    id: 38,
    title: "Digital Blood Pressure Monitor",
    price: 49.99,
    rating: 4.7,
    category: "Medical Monitoring Devices",
    categorySlug: "medical-monitoring-devices",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
      "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&q=80"
    ],
    description: "Clinically validated digital blood pressure monitor with large LCD display, irregular heartbeat detection, and memory for 120 readings.",
    features: ["Large LCD display", "Irregular heartbeat detection", "120 memory storage", "Dual user mode", "WHO indicator"],
    specifications: { "Measurement": "Oscillometric", "Range": "0-299 mmHg", "Accuracy": "±3 mmHg", "Cuff Size": "22-42 cm", "Power": "4 x AA batteries" },
    isNew: false,
    isTrending: true,
    stock: 40,
    brand: "HealthCheck"
  }
];

export default products;
