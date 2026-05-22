export interface Car {
  id: string;
  name: string;
  category: "Luxury" | "SUVs" | "4x4" | "Sedans" | "Vans";
  priceUSD: number;
  priceGHS: number;
  transmission: "Automatic" | "Manual";
  fuel: "Petrol" | "Diesel" | "Hybrid";
  seats: number;
  ac: boolean;
  engine: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  carRented?: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const FLEET_CARS: Car[] = [
  {
    id: "mercedes-s-class",
    name: "Mercedes-Benz S-Class",
    category: "Luxury",
    priceUSD: 350,
    priceGHS: 4900,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    ac: true,
    engine: "3.0L V6 Turbo",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800",
    features: ["Chauffeur Driven Option", "Ambient Lighting", "Burmester Surround Sound", "Panoramic Sunroof", "VIP Security Escort Available"]
  },
  {
    id: "toyota-land-cruiser-300",
    name: "Toyota Land Cruiser 300 (V8)",
    category: "4x4",
    priceUSD: 280,
    priceGHS: 3900,
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    ac: true,
    engine: "3.3L Twin Turbo V6",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800",
    features: ["4-Wheel Drive", "Terrain Select", "Wireless Charging", "Excellent Ground Clearance", "Ideal for Across Ghana Tours"]
  },
  {
    id: "range-rover-sport",
    name: "Range Rover Sport HSE",
    category: "Luxury",
    priceUSD: 320,
    priceGHS: 4480,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    ac: true,
    engine: "3.0L Supercharged",
    image: "https://images.unsplash.com/photo-1608508069893-ce15844490f8?auto=format&fit=crop&q=80&w=800",
    features: ["Luxury Leather Seating", "Meridian Sound", "Air Suspension", "Stealthy Executive Road Presence"]
  },
  {
    id: "toyota-prado-txl",
    name: "Toyota Land Cruiser Prado TXL",
    category: "SUVs",
    priceUSD: 180,
    priceGHS: 2500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 7,
    ac: true,
    engine: "2.7L L4",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800",
    features: ["Reliable SUV", "Dual Zone AC", "Robust Suspension", "Folds to Huge Luggage Space", "Highly Recommended for Expatriates"]
  },
  {
    id: "toyota-camry",
    name: "Toyota Camry Executive",
    category: "Sedans",
    priceUSD: 100,
    priceGHS: 1400,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    ac: true,
    engine: "2.5L 4-Cylinder",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800",
    features: ["Exceptional Fuel Economy", "Spacious Interior", "Smooth City Drive", "Ideal for Business Meetings in Accra"]
  },
  {
    id: "kia-sorento",
    name: "Kia Sorento AWD",
    category: "SUVs",
    priceUSD: 130,
    priceGHS: 1820,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 7,
    ac: true,
    engine: "2.5L Smartstream",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800",
    features: ["Apple CarPlay / Android Auto", "Rear View Camera", "Three-Row Versatility", "Great for Family Expeditions"]
  },
  {
    id: "toyota-alphard-vip",
    name: "Toyota Alphard Executive Lounge",
    category: "Vans",
    priceUSD: 250,
    priceGHS: 3500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 7,
    ac: true,
    engine: "3.5L V6",
    image: "https://images.unsplash.com/photo-1611245084988-f584e0380c44?auto=format&fit=crop&q=80&w=800",
    features: ["First-Class Reclining Seats", "Privacy Glass", "Dual Sliding Doors", "Perfect for Corporate Executive Transfer"]
  },
  {
    id: "hyundai-h1-wagon",
    name: "Hyundai H1 Royale Wagon",
    category: "Vans",
    priceUSD: 150,
    priceGHS: 2100,
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 9,
    ac: true,
    engine: "2.5L CRDi",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=800",
    features: ["Huge Passenger Capacity", "Multiple AC Blowers", "Comfortable Suspension", "Best for Group Airport Shuttles"]
  }
];

export const WHY_CHOOSE_US: Benefit[] = [
  {
    id: "best-rates",
    title: "Best Loyalty & Day Rates",
    description: "Unbeatable tailored rates for luxury and utility models. Save more with our long-term lease discounts.",
    iconName: "DollarSign"
  },
  {
    id: "fully-insured",
    title: "Comprehensive Insurance",
    description: "Drive with absolute peace of mind. All vehicles in our fleet hold active top-tier executive comprehensive insurance coverage.",
    iconName: "ShieldCheck"
  },
  {
    id: "free-delivery",
    title: "Free Airport & Accra Delivery",
    description: "We pick you up or drop off your vehicle free of charge at Kotoka International Airport or any central location in Accra.",
    iconName: "MapPin"
  },
  {
    id: "maintenance",
    title: "Pristine Vehicle Health",
    description: "Every car in our luxury garage goes through a thorough 40-point diagnostic check-up and sanitization before hand-off.",
    iconName: "Wrench"
  },
  {
    id: "support",
    title: "24/7 Roadside Assistance",
    description: "Immediate emergency support and vehicle swapping guarantees anywhere inside Ghana, any day, any time.",
    iconName: "PhoneCall"
  },
  {
    id: "no-hidden",
    title: "Transparent & Flexible Pay",
    description: "Absolutely no surprises. Simple checkout, local mobile money (MoMo) payments, bank wire, or credit card accepted.",
    iconName: "Info"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    name: "Kwame Boateng",
    role: "Tech CEO & Entrepreneur",
    location: "Accra, Ghana",
    rating: 5,
    comment: "Excellent high-status cars! I rented the Land Cruiser 300 for a business trip to Kumasi. The car was brand new and spotless. Jay's customer service sets a high benchmark for customer care in Accra.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    carRented: "Toyota Land Cruiser 300"
  },
  {
    id: "rev-2",
    name: "Evelyn Mensah",
    role: "International Consultant",
    location: "Geneva, Switzerland",
    rating: 5,
    comment: "I used the executive chauffeur service with the Mercedes S-Class for an 8-day VIP summit. Extremely professional driver, on time, knows Accra's shortcuts beautifully. Recommended for international business travelers.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
    carRented: "Mercedes-Benz S-Class"
  },
  {
    id: "rev-3",
    name: "Nadir Al-Hassan",
    role: "Diaspora Investor",
    location: "London, UK",
    rating: 5,
    comment: "Jay's Rentals made my December return to Ghana incredibly easy. Pickup at Kotoka Airport was seamless, even with my flight delay. They delivered a brilliant Toyota Prado TXL which handled our coastal tour beautifully.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    carRented: "Toyota Land Cruiser Prado"
  },
  {
    id: "rev-4",
    name: "Akosua Addo",
    role: "Production & Event Coordinator",
    location: "Tema, Ghana",
    rating: 5,
    comment: "We rented the Hyundai H1 Wagon for a film crew moving between Accra and Aburi. Reliable vehicle, massive interior space, super cold air conditioning. Booking via WhatsApp was done in under 5 minutes!",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    carRented: "Hyundai H1 Wagon"
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Browse & Select",
    description: "Explore our premium fleet of luxury sedans, rugged 4x4s, and spacious executive vans. Find your perfect ride."
  },
  {
    step: "02",
    title: "Customize & Reserve",
    description: "Input your pick-up times, desired features, or indicate if you need a professional English-speaking executive chauffeur."
  },
  {
    step: "03",
    title: "Confirm via WhatsApp",
    description: "Submit the booking code generator. It instantly formats a request directly to Jay's private desk at +233 54 699 5134."
  },
  {
    step: "04",
    title: "Enjoy The Experience",
    description: "Collect your detailed ride delivered directly to your doorstep, Kotoka Airport, or hotel, and hit the beautiful roads of Ghana in style."
  }
];
