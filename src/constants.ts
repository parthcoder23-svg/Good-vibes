import { ServiceCategory, BeautyPackage } from './types';

export const SERVICES: ServiceCategory[] = [
  {
    title: "Facial Treatments",
    description: "Premium skin rejuvenation and glow treatments.",
    items: [
      { name: "VLCC Facial", price: "₹4000+" },
      { name: "Shahnaz Facial", price: "₹4000+" },
      { name: "Lotus Facial", price: "₹4000+" },
      { name: "O3+ Facial", price: "₹4500+" },
      { name: "Radiant Facial", price: "₹4000+" },
      { name: "Raaga Facial", price: "₹4000+" },
      { name: "Aroma Magic Facial", price: "₹4000+" },
      { name: "Hydra Facial", price: "₹6000+" }
    ]
  },
  {
    title: "Threading Services",
    items: [
      { name: "Eyebrow", price: "₹50" },
      { name: "Upper Lips", price: "₹30" },
      { name: "Chin", price: "₹30" },
      { name: "Sides", price: "₹40" },
      { name: "Forehead", price: "₹30" },
      { name: "Full Face", price: "₹250" }
    ]
  },
  {
    title: "Waxing Services",
    description: "Smooth and gentle hair removal for all body areas.",
    items: [
      { name: "Honey Wax (Full Body)", price: "₹1200+" },
      { name: "Chocolate Wax (Full Body)", price: "₹1800+" },
      { name: "Rica Wax (Full Body)", price: "₹2500+" },
      { name: "Brazilian Wax", price: "₹1500+" },
      { name: "Roll-on Wax", price: "₹2000+" }
    ]
  },
  {
    title: "Manicure & Pedicure",
    items: [
      { name: "Basic Mani/Pedi", price: "₹800" },
      { name: "Deluxe Mani/Pedi", price: "₹1200" },
      { name: "Spa Mani/Pedi", price: "₹1500" },
      { name: "Paraffin Wax Mani/Pedi", price: "₹1800" },
      { name: "Rose Mani/Pedi", price: "₹1600" },
      { name: "De-Tan Mani/Pedi", price: "₹1400" },
      { name: "Raaga Mani/Pedi", price: "₹1500" },
      { name: "O3 Bubblegum Pedicure", price: "₹2000" },
      { name: "Ice Cream Pedicure", price: "₹2200" }
    ]
  },
  {
    title: "Haircuts",
    items: [
      { name: "Straight Cut", price: "₹300" },
      { name: "Fringes", price: "₹150" },
      { name: "U-Cut / V-Cut", price: "₹500" },
      { name: "Advanced Trimming", price: "₹450" },
      { name: "Butterfly Haircut", price: "₹700" },
      { name: "Layer Cut", price: "₹600" },
      { name: "Step Cut", price: "₹650" },
      { name: "Creative Haircut", price: "₹800" },
      { name: "Baby Haircut", price: "₹250" },
      { name: "Mushroom Cut", price: "₹400" }
    ]
  },
  {
    title: "Hair Styling",
    items: [
      { name: "Blow Dry", price: "₹450" },
      { name: "Blow Dry with Wash", price: "₹650" },
      { name: "Temporary Straightening", price: "₹600+" },
      { name: "Temporary Curl", price: "₹700+" }
    ]
  },
  {
    title: "Hair Colouring",
    items: [
      { name: "Root Touch Up", price: "₹1000" },
      { name: "Full Length Colour", price: "₹1700+" },
      { name: "Highlight (per streak)", price: "₹250" },
      { name: "Global Highlight", price: "₹3500" },
      { name: "Crown Highlight", price: "₹2500" }
    ]
  },
  {
    title: "Hair Spa Treatments",
    items: [
      { name: "Smooth Hair Spa", price: "₹750" },
      { name: "Deep Nourishing", price: "₹850" },
      { name: "Anti-Dandruff", price: "₹1000" },
      { name: "Anti Hairfall", price: "₹1100" },
      { name: "Mythic Oil L’Oreal", price: "₹900" },
      { name: "Keratin Spa", price: "₹1500" }
    ]
  },
  {
    title: "Advanced Hair Treatments",
    items: [
      { name: "Hair Smoothing", price: "₹4500+" },
      { name: "Hair Rebonding", price: "₹5000+" },
      { name: "Keratin Treatment", price: "₹5000+" },
      { name: "Nano Plastia", price: "₹6000+" }
    ]
  }
];

export const MAKEUP_SERVICES: ServiceCategory = {
  title: "Makeup Services",
  items: [
    { name: "Bridal Makeup", price: "₹16000+" },
    { name: "Party Makeup", price: "₹3500+" },
    { name: "Hair Styling", price: "₹650+" },
    { name: "Saree Draping", price: "₹500" }
  ]
};

export const BEAUTY_PACKAGES: BeautyPackage[] = [
  {
    name: "Essential Glow",
    price: "₹999",
    includes: ["Basic Facial", "Threading (Eyebrows & Upper Lip)", "Half Arms Waxing", "De-Tan Pack"]
  },
  {
    name: "Radiant Revive",
    price: "₹1799",
    includes: ["Fruit Facial", "Full Arms Waxing", "Half Legs Waxing", "Basic Pedicure", "Threading"]
  },
  {
    name: "Luxury Spa Retreat",
    price: "₹2250",
    includes: ["O3+ Facial", "Full Body Waxing (Honey)", "Spa Pedicure", "Hair Spa"]
  },
  {
    name: "Ultimate Transformation",
    price: "₹2800",
    includes: ["Hydra Facial", "Rica Waxing (Arms & Legs)", "Deluxe Mani-Pedi", "Blow Dry", "Full Face Threading"]
  }
];

export const GALLERY_IMAGES = [
  "https://picsum.photos/seed/salon-interior-1/800/600",
  "https://picsum.photos/seed/spa-room-1/800/600",
  "https://picsum.photos/seed/beauty-equipment-1/800/600",
  "https://picsum.photos/seed/hair-station-1/800/600",
  "https://picsum.photos/seed/nail-bar-1/800/600",
  "https://picsum.photos/seed/makeup-studio-1/800/600",
  "https://picsum.photos/seed/salon-mirror-1/800/600",
  "https://picsum.photos/seed/spa-products-1/800/600"
];
