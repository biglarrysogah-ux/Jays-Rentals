/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Car as LucideCar,
  MapPin,
  Calendar,
  Clock,
  Phone,
  Mail,
  User,
  ShieldCheck,
  DollarSign,
  Award,
  Compass,
  HelpCircle,
  Briefcase,
  Wrench,
  PhoneCall,
  Info,
  Sun,
  Moon,
  Send,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Check,
  CheckCircle,
  Smartphone,
  Menu,
  X,
  SlidersHorizontal,
  Eye,
  Percent,
  Compass as CompassIcon,
  ShieldAlert,
  Map,
  Sparkles,
  Users
} from "lucide-react";

import {
  FLEET_CARS,
  WHY_CHOOSE_US,
  TESTIMONIALS,
  HOW_IT_WORKS_STEPS,
  Car as CarType,
  Testimonial as TestimonialType
} from "./data";

export default function App() {
  // Theme state: dark / light (luxury gold and charcoal vs luxury white & champagne)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // General States
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  
  // Selected car for details modal or direct booking selection
  const [viewingCarDetail, setViewingCarDetail] = useState<CarType | null>(null);
  
  // Highlighting state for booking section
  const [highlightBooking, setHighlightBooking] = useState<boolean>(false);

  // Destination / Scenic routes guide interactive state
  const [selectedJourneyIndex, setSelectedJourneyIndex] = useState<number>(0);

  // Form Fields State
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  
  // Defaults for quick initial checkout experience inside the beautiful card
  const [pickupLocation, setPickupLocation] = useState<string>("Kotoka International Airport (ACC)");
  const [customPickup, setCustomPickup] = useState<string>("");
  const [returnLocation, setReturnLocation] = useState<string>("Kotoka International Airport (ACC)");
  const [customReturn, setCustomReturn] = useState<string>("");
  
  const [pickupDate, setPickupDate] = useState<string>("");
  const [pickupTime, setPickupTime] = useState<string>("10:00");
  const [returnDate, setReturnDate] = useState<string>("");
  const [returnTime, setReturnTime] = useState<string>("10:00");
  
  const [selectedCarId, setSelectedCarId] = useState<string>("mercedes-s-class");
  const [chauffeurService, setChauffeurService] = useState<boolean>(true);
  const [vipMeetAndGreet, setVipMeetAndGreet] = useState<boolean>(false);
  const [additionalNotes, setAdditionalNotes] = useState<string>("");

  // Auto switching hero slideshow backgrounds
  const [currentHeroBgIndex, setCurrentHeroBgIndex] = useState<number>(0);
  const heroBackgrounds = [
    {
      url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1600",
      caption: "Tailored Premium Cars for Supreme Comfort"
    },
    {
      url: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=1600",
      caption: "Rugged Luxury Built to Command Every Terrain"
    },
    {
      url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600",
      caption: "Unforgettable Journeys Across Golden Ghana landscapes"
    }
  ];

  // Ghana recommended scenic journeys dataset
  const SCENIC_JOURNEYS = [
    {
      title: "Aburi Wilderness & Botanical Ascent",
      route: "Accra ➔ Aburi Hills ➔ Botanical Gardens",
      duration: "1 Day Road Trip",
      recommendation: "Comfortable high ground clearance SUV with luxury cruise control recommended to negotiate mountain curves seamlessly.",
      suggestedCarId: "toyota-prado-txl",
      sceneryImg: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=800",
      features: ["Fog-resistant high illumination headlights", "Extra cargo space for picnic gears", "Premium suspension"]
    },
    {
      title: "Historical Gold & Heritage Coastline",
      route: "Accra ➔ Elmina & Cape Coast Castles ➔ Kakum Canopy Walk",
      duration: "2–3 Days Coastal Expedition",
      recommendation: "A powerful, highly economic modern sedan or robust 4x4 offering ultimate fuel efficiency and long distance VIP leather rest.",
      suggestedCarId: "toyota-land-cruiser-300",
      sceneryImg: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&q=80&w=800",
      features: ["All-terrain 4WD capability", "Large 7-seat family capacity", "Dual climate cooling for tropical humidity"]
    },
    {
      title: "Accra VIP Metropolitan Nightlife & Dinner",
      route: "Cantonments ➔ Osu Ring Road ➔ Labadi Beach Lounge",
      duration: "Evening Chauffeur Cruise",
      recommendation: "Our absolute flagship Mercedes S-Class. Chauffeur driven with fully integrated ambient lighting matching Accra's high energy.",
      suggestedCarId: "mercedes-s-class",
      sceneryImg: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800",
      features: ["Soundproof panoramic executive space", "Ultimate state status projection", "Burmester acoustic luxury"]
    }
  ];

  // Auto transition hero
  useEffect(() => {
    const bgTimer = setInterval(() => {
      setCurrentHeroBgIndex((prev) => (prev + 1) % heroBackgrounds.length);
    }, 6500);
    return () => clearInterval(bgTimer);
  }, []);

  // Monitor Scroll for Navbar transformation
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Set default initial dates (Today for pickup, Tomorrow for return)
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 2); // default 2 day trip

    const formatDate = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    setPickupDate(formatDate(today));
    setReturnDate(formatDate(tomorrow));
  }, []);

  // Select a car to reserve and trigger highlight of form
  const handleSelectCarForReservation = (carId: string) => {
    setSelectedCarId(carId);
    setViewingCarDetail(null); // Close modal if open
    
    // Smooth scroll down to #booking section
    const bookingElement = document.getElementById("booking");
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: "smooth" });
      
      // Flash/Highlight the booking container
      setHighlightBooking(true);
      setTimeout(() => setHighlightBooking(false), 2000);
    }
  };

  // Find currently selected car
  const activeCar = FLEET_CARS.find((c) => c.id === selectedCarId) || FLEET_CARS[0];

  // Calculate reservation details
  const calculateDays = () => {
    if (!pickupDate || !returnDate) return 1;
    const start = new Date(`${pickupDate}T${pickupTime}`);
    const end = new Date(`${returnDate}T${returnTime}`);
    
    // Calculate difference in milliseconds
    const diffTime = Math.max(0, end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const rentalDays = calculateDays();
  const carUnitPrice = activeCar ? activeCar.priceUSD : 100;
  const basePriceUSD = rentalDays * carUnitPrice;
  const chauffeurPremiumUSD = chauffeurService ? rentalDays * 30 : 0;
  const vipServiceUSD = vipMeetAndGreet ? 50 : 0;
  
  const totalPriceUSD = basePriceUSD + chauffeurPremiumUSD + vipServiceUSD;
  const exchangeRate = 14.0; // 1 USD = 14.0 GHS (consistent estimation)
  const totalPriceGHS = totalPriceUSD * exchangeRate;

  // Format currency
  const formatUSD = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(val);
  };

  const formatGHS = (val: number) => {
    return new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
      maximumFractionDigits: 0
    }).format(val);
  };

  // Compile booking message block and open WhatsApp
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert("Please provide at least your full name and Phone/WhatsApp contact to initiate booking.");
      return;
    }

    const actualPickup = pickupLocation === "Custom Location" ? customPickup : pickupLocation;
    const actualReturn = returnLocation === "Custom Location" ? customReturn : returnLocation;

    // Construct highly organized booking pitch message block
    const msg = `👑 *JAY’S RENTALS GHANA - BOOKING PROPOSAL* 👑
----------------------------------------
✨ *CUSTOMER DETAILS*
• *Name:* ${fullName}
• *Phone:* ${phone}
• *Email:* ${email || "Not Provided"}

🚗 *VEHICLE SELECTION*
• *Car:* ${activeCar.name} (${activeCar.category})
• *Engine:* ${activeCar.engine}
• *Transmission:* ${activeCar.transmission}

📆 *ITINERARY*
• *Pick-up:* ${actualPickup}
• *Date/Time:* ${pickupDate} @ ${pickupTime}
• *Return:* ${actualReturn}
• *Date/Time:* ${returnDate} @ ${returnTime}
• *Total Duration:* ${rentalDays} Day(s)

⭐ *ACCESSORIES & EXECUTIVE SERVICES*
• *Private Chauffeur Service:* ${chauffeurService ? "✅ YES (VIP Driver)" : "❌ Self-Drive"}
• *Kotoka Airport VIP Meet & Greet:* ${vipMeetAndGreet ? "✅ YES (Runway Reception)" : "❌ Standard Pick-up"}

💰 *ESTIMATED INVESTMENT SUMMARY*
• *Base Rate:* ${formatUSD(carUnitPrice)}/day
• *Total Estimated:* ${formatUSD(totalPriceUSD)} (~${formatGHS(totalPriceGHS)})
----------------------------------------
✍️ *CUSTOMER SPECIAL NOTE:*
"${additionalNotes || "No custom requirements added. Let's hit the road!"}"

👉 *Please confirm availability of this vehicle for my specified dates!*`;

    const encodedText = encodeURIComponent(msg);
    const waURL = `https://wa.me/233546995134?text=${encodedText}`;
    window.open(waURL, "_blank");
  };

  // Simple Testimonials loop
  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  // Filtering cars logic
  const filteredCars = selectedCategory === "All" 
    ? FLEET_CARS 
    : FLEET_CARS.filter(c => c.category === selectedCategory);

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-500 overflow-x-hidden ${isDarkMode ? "bg-[#0a0a0d] text-gray-200" : "bg-[#faf9f6] text-gray-800"}`}>
      
      {/* 1. TOP NAV / HEADER */}
      <nav id="navbar" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? (isDarkMode ? "bg-[#0d0d12]/95 backdrop-blur-md shadow-lg border-b border-yellow-500/10 py-3" : "bg-white/95 backdrop-blur-md shadow-md border-b border-gold-200/40 py-3") : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#hero" className="flex items-center space-x-2 group">
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-black font-serif font-bold text-center flex items-center justify-center shadow-lg shadow-gold-500/10">
              <span className="text-lg tracking-wide leading-none">JR</span>
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
                JAY’S RENTALS
              </span>
              <span className={`block text-[8.5px] font-mono tracking-[0.25em] uppercase -mt-1 ${isDarkMode ? "text-amber-400" : "text-amber-700"}`}>
                Premium Luxury • Ghana
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8 text-xs font-semibold uppercase tracking-wider">
            <a href="#hero" className={`hover:text-amber-400 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Home</a>
            <a href="#fleet" className={`hover:text-amber-400 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Our Fleet</a>
            <a href="#choose-us" className={`hover:text-amber-400 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Why Jay’s</a>
            <a href="#how-it-works" className={`hover:text-amber-400 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>How It Works</a>
            <a href="#ghana-explorer" className={`hover:text-amber-400 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Ghana Guide</a>
            <a href="#testimonials" className={`hover:text-amber-400 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Reviews</a>
            <a href="#about" className={`hover:text-amber-400 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>About Us</a>
          </div>

          {/* Navbar Mini Widget / Controls */}
          <div className="hidden sm:flex items-center space-x-4">
            {/* Quick Dark Toggle */}
            <button
              id="theme-toggle"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label="Toggle structural ambient theme"
              className={`p-2 rounded-full border transition-all ${isDarkMode ? "bg-[#16161c] border-zinc-800 text-amber-400 hover:border-amber-400/30" : "bg-white border-gray-200 text-gold-700 hover:border-gold-500/40 opacity-90 shadow-sm"}`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Premium phone link */}
            <a
              id="cta-navbar-phone"
              href="https://wa.me/233546995134"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1 text-xs font-mono font-bold tracking-tight px-3 py-1.5 rounded-md border border-amber-500/30 text-amber-400 bg-amber-500/5 hover:bg-amber-500/15"
            >
              <Phone className="w-3 h-3 text-amber-400" />
              <span>054 699 5134</span>
            </a>

            {/* Main conversion trigger */}
            <a
              id="cta-navbar-main"
              href="#booking"
              className="px-5 py-2 rounded-md bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs font-bold uppercase tracking-wider hover:opacity-90 shadow-md shadow-amber-500/10 transition-all font-sans"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Hamburg Trigger & Theme Toggle */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-1.5 rounded-full border ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-amber-400" : "bg-gray-100 border-gray-200 text-amber-700"}`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${isDarkMode ? "text-gray-200 bg-zinc-900 hover:bg-zinc-850" : "text-gray-800 bg-gray-100 hover:bg-gray-200"}`}
              aria-label="Mobile menu toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden border-t mt-3 sm:mt-0 ${isDarkMode ? "bg-[#0d0d12] border-zinc-800" : "bg-white border-gray-200"}`}
            >
              <div className="px-4 pt-4 pb-6 space-y-3 flex flex-col uppercase text-xs font-bold tracking-widest text-center">
                <a
                  href="#hero"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b ${isDarkMode ? "border-zinc-800/10 text-gray-300 hover:text-amber-400" : "border-gray-100 text-gray-700 hover:text-amber-500"}`}
                >
                  Home
                </a>
                <a
                  href="#fleet"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b ${isDarkMode ? "border-zinc-800/10 text-gray-300 hover:text-amber-400" : "border-gray-100 text-gray-700 hover:text-amber-500"}`}
                >
                  Our Fleet
                </a>
                <a
                  href="#choose-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b ${isDarkMode ? "border-zinc-800/10 text-gray-300 hover:text-amber-400" : "border-gray-100 text-gray-700 hover:text-amber-500"}`}
                >
                  Why Jay’s
                </a>
                <a
                  href="#how-it-works"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b ${isDarkMode ? "border-zinc-800/10 text-gray-300 hover:text-amber-400" : "border-gray-100 text-gray-700 hover:text-amber-500"}`}
                >
                  How It Works
                </a>
                <a
                  href="#ghana-explorer"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b ${isDarkMode ? "border-zinc-800/10 text-gray-300 hover:text-amber-400" : "border-gray-100 text-gray-700 hover:text-amber-500"}`}
                >
                  Ghana Guide
                </a>
                <a
                  href="#testimonials"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b ${isDarkMode ? "border-zinc-800/10 text-gray-300 hover:text-amber-400" : "border-gray-100 text-gray-700 hover:text-amber-500"}`}
                >
                  Reviews
                </a>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b ${isDarkMode ? "border-zinc-800/10 text-gray-300 hover:text-amber-400" : "border-gray-100 text-gray-700 hover:text-amber-500"}`}
                >
                  About Us
                </a>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="https://wa.me/233546995134"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 text-xs font-mono font-bold tracking-tight px-6 py-2.5 rounded-md border border-amber-500/40 text-amber-400 bg-amber-500/10 w-full justify-center"
                  >
                    <Phone className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span>054 699 5134</span>
                  </a>
                  <a
                    href="#booking"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-6 py-3 rounded-md bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs font-bold uppercase tracking-wider w-full text-center"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. HERO SECTION WITH IMAGE ROTATOR */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Hero Background Slideshow */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroBgIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${heroBackgrounds[currentHeroBgIndex].url}')`, filter: "brightness(0.32)" }}
            />
          </AnimatePresence>
          {/* Rich gradients to ensure extreme readability and ultra-luxury dark framing */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0d]/60 via-[#0a0a0d]/70 to-[#0a0a0d] z-0" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0a0a0d] to-transparent z-0" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 pb-24 md:pb-32 flex flex-col justify-between h-full">
          <div>
            {/* VIP Hand-off Signal Banner */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-[10px] md:text-xs font-mono font-medium tracking-widest uppercase mb-6 sm:mb-8"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              <span>Kotoka Airport VIP Hand-off • Free Delivery in Accra</span>
            </motion.div>

            {/* Giant Luxury Headlines */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white mb-6 leading-tight max-w-5xl mx-auto"
            >
              Premium Cars, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
                Unforgettable Journeys
              </span>
            </motion.h1>

            {/* Authentic subhead */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gray-300 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-sans font-light"
            >
              Welcome to <span className="text-amber-400 font-semibold font-serif">Jay's Rentals</span>, Ghana's elite automotive concierge. We craft smooth driving experiences for business executives, tourists, and homecoming families wanting outstanding luxury.
            </motion.p>

            {/* CTA Interaction Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16"
            >
              <a
                href="#fleet"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold uppercase tracking-widest text-xs rounded shadow-xl hover:shadow-amber-500/20 transition-all text-center"
              >
                Explore Fleet
              </a>
              <a
                href="#booking"
                className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-amber-400 text-white hover:text-amber-400 font-semibold uppercase tracking-widest text-xs rounded transition-all bg-black/30 backdrop-blur-sm text-center"
              >
                Secure Booking
              </a>
            </motion.div>
          </div>

          {/* Social Proof Badges Block */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-10 border-t border-white/10"
          >
            <div className="text-center">
              <span className="block text-2xl md:text-3xl font-serif font-bold text-amber-400">1,200+</span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider text-gray-400 mt-1">Happy Clients Served</span>
            </div>
            <div className="text-center border-l border-white/10">
              <span className="block text-2xl md:text-3xl font-serif font-bold text-amber-400">24/7</span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider text-gray-400 mt-1">Concierge Roadside Help</span>
            </div>
            <div className="text-center border-l border-white/10">
              <span className="block text-2xl md:text-3xl font-serif font-bold text-amber-400">100%</span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider text-gray-400 mt-1">Comprehensive Insurance</span>
            </div>
            <div className="text-center border-l border-white/10">
              <span className="block text-2xl md:text-3xl font-serif font-bold text-amber-400">0</span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider text-gray-400 mt-1">Hidden Charge Worries</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. QUICK SEARCH MINI WIDGET / NAV OVERLAY BAR */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 -mt-16 mb-20">
        <div className={`p-6 sm:p-8 rounded-xl shadow-2xl border ${isDarkMode ? "bg-[#101015]/95 border-zinc-800 text-white" : "bg-white border-gold-200 text-gray-800"} backdrop-blur-md`}>
          <div className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4 flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>Select Category Option To Check Rates instantly</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Vehicle Classification</label>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  const fleetElem = document.getElementById("fleet");
                  if (fleetElem) {
                    fleetElem.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`w-full p-3 text-xs bg-transparent border rounded focus:outline-none focus:border-amber-400 ${isDarkMode ? "border-zinc-850 text-white" : "border-gray-200 text-gray-800"}`}
              >
                <option value="All" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>All Categories</option>
                <option value="Luxury" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Luxury Sedans</option>
                <option value="SUVs" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>SUV Comfort</option>
                <option value="4x4" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>4x4 Rugged</option>
                <option value="Sedans" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Sedans</option>
                <option value="Vans" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Vans & Buses</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Pick-up Date</label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className={`w-full p-2.5 text-xs bg-transparent border rounded focus:outline-none focus:border-amber-400 ${isDarkMode ? "border-zinc-850 text-white" : "border-gray-200 text-gray-800"}`}
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Hand-off Location</label>
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className={`w-full p-3 text-xs bg-transparent border rounded focus:outline-none focus:border-amber-400 ${isDarkMode ? "border-zinc-850 text-white" : "border-gray-200 text-gray-800"}`}
              >
                <option value="Kotoka International Airport (ACC)" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Kotoka Airport (ACC)</option>
                <option value="East Legon, Accra" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>East Legon</option>
                <option value="Cantonments, Accra" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Cantonments</option>
                <option value="Labone, Accra" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Labone</option>
                <option value="Airport Residential Area, Accra" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Airport Residential</option>
                <option value="Aburi Hills / Aburi, Eastern Region" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Aburi</option>
                <option value="Custom Location" className={isDarkMode ? "bg-zinc-900" : "bg-white"}>Other (Specify Below)</option>
              </select>
            </div>

            <a
              href="#fleet"
              className="p-3 text-xs bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold uppercase tracking-widest text-center rounded hover:opacity-90 flex items-center justify-center gap-1.5 transition-all shadow"
            >
              <span>Explore Offers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 4. FLEET CATALOG SECTION */}
      <section id="fleet" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Exclusive Fleet</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold mt-2 mb-4">
            Curated Prestige In Motion
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-6" />
          <p className="max-w-xl mx-auto text-sm text-gray-400 font-light">
            Each vehicle inside Jay’s fleet is maintained and inspected extensively to guarantee absolute luxury, comfort, safety, and cold air-conditioning.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {["All", "Luxury", "SUVs", "4x4", "Sedans", "Vans"].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-amber-500 text-black shadow-lg shadow-amber-500/10 font-bold"
                  : isDarkMode
                  ? "bg-[#121216] text-gray-400 hover:text-white border border-zinc-800"
                  : "bg-white text-gray-650 hover:text-amber-600 border border-gray-200"
              }`}
            >
              {category === "All" ? "All Rides" : category}
            </button>
          ))}
        </div>

        {/* Dynamic Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={car.id}
                className={`group rounded-xl overflow-hidden border transition-all duration-300 hover:shadow-2xl flex flex-col justify-between ${
                  isDarkMode 
                    ? "bg-[#111115] border-zinc-800/80 hover:border-amber-500/30 text-white" 
                    : "bg-white border-gray-200/80 hover:border-amber-500/40 text-gray-800"
                }`}
              >
                {/* Car Thumbnail Container */}
                <div className="relative h-56 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 text-[9px] font-mono tracking-widest uppercase px-3 py-1 rounded-sm bg-black/80 backdrop-blur-md text-amber-400 border border-amber-500/20">
                    {car.category}
                  </span>

                  {/* Pricing Overlays */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-4 flex justify-between items-end">
                    <div>
                      <span className="block text-amber-400 font-mono text-xl font-bold leading-none">
                        {formatUSD(car.priceUSD)}
                      </span>
                      <span className="block text-[8px] uppercase tracking-widest text-gray-300 font-medium">
                        per day • {formatGHS(car.priceGHS)}
                      </span>
                    </div>
                    {/* Compact Specs Icon */}
                    <div className="flex gap-2 text-white items-center bg-black/60 px-2.5 py-1.5 rounded text-[10px] border border-white/5 backdrop-blur-sm font-semibold">
                      <span>{car.transmission === "Automatic" ? "Auto" : "Manual"}</span>
                      <span className="opacity-50">•</span>
                      <span>{car.seats} Seats</span>
                    </div>
                  </div>
                </div>

                {/* Card Description */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-amber-400 transition-colors">
                      {car.name}
                    </h3>
                    <p className="text-xs font-mono text-gray-400 mb-4">{car.engine} Engine</p>

                    {/* Specifications List */}
                    <div className="space-y-1.5 mb-6">
                      {car.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs text-gray-400">
                          <Check className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Actions */}
                  <div className="flex gap-2 pt-4 border-t border-zinc-800/10">
                    <button
                      onClick={() => setViewingCarDetail(car)}
                      aria-label={`View detailed specs for ${car.name}`}
                      className={`flex-1 py-2.5 px-3 rounded text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1 ${
                        isDarkMode
                          ? "bg-zinc-900 hover:bg-zinc-800 text-amber-400 border border-zinc-800"
                          : "bg-gray-150 hover:bg-gray-200 text-amber-700 border border-gray-200"
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={() => handleSelectCarForReservation(car.id)}
                      className="flex-1 py-2.5 px-3 rounded bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all text-center flex items-center justify-center gap-1.5"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 5. ROAD EXPERIENCE ASSISTANCE (GHANA DESTINATIONS GUIDE) */}
      <section id="ghana-explorer" className={`py-24 border-y ${isDarkMode ? "bg-[#0c0c11]/80 border-zinc-800" : "bg-[#f4f2eb]/70 border-gray-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Ultimate Journeys</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
              Unforgettable Roads in Ghana
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 mb-6" />
            <p className="max-w-xl mx-auto text-sm text-gray-500 font-light">
              Explore Ghana with absolute confidence. Select a classic itinerary below and choose our recommended premium vehicle.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Guide Side Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {SCENIC_JOURNEYS.map((journey, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedJourneyIndex(idx)}
                  className={`w-full text-left p-5 rounded-lg border transition-all relative ${
                    selectedJourneyIndex === idx
                      ? (isDarkMode ? "bg-zinc-900 border-amber-500 text-white shadow-lg" : "bg-white border-amber-600 text-gray-900 shadow-md")
                      : (isDarkMode ? "bg-transparent border-zinc-900 text-gray-400 hover:border-zinc-800" : "bg-transparent border-transparent text-gray-700 hover:bg-gray-100")
                  }`}
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs uppercase font-bold text-amber-500 font-mono tracking-wider">{journey.duration}</span>
                    <CompassIcon className={`w-4 "h-4" text-amber-500 ${selectedJourneyIndex === idx ? "animate-spin" : ""}`} />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-1">{journey.title}</h3>
                  <span className="text-xs font-mono block opacity-80">{journey.route}</span>
                </button>
              ))}
            </div>

            {/* Display Interactive Active Journey Card */}
            <div className="lg:col-span-7">
              <div className={`p-8 rounded-xl border relative overflow-hidden flex flex-col justify-between min-h-[460px] ${
                isDarkMode ? "bg-[#111116] border-zinc-800 text-white" : "bg-white border-gray-100 text-gray-800 shadow-lg"
              }`}>
                {/* Visual Header Grid background */}
                <div className="absolute top-0 right-0 h-40 w-40 bg-radial-gradient from-amber-500/5 to-transparent pointer-events-none" />

                <div>
                  <div className="relative h-60 w-full rounded-lg overflow-hidden mb-6 shadow-md">
                    <img 
                      src={SCENIC_JOURNEYS[selectedJourneyIndex].sceneryImg} 
                      alt={SCENIC_JOURNEYS[selectedJourneyIndex].title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[10px] font-mono uppercase bg-amber-500 text-black px-2 py-0.5 rounded font-bold">Suggested Companion</span>
                      <h4 className="text-white font-serif font-bold text-lg mt-1">
                        {FLEET_CARS.find(c => c.id === SCENIC_JOURNEYS[selectedJourneyIndex].suggestedCarId)?.name}
                      </h4>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-bold mb-2 text-amber-500">
                    {SCENIC_JOURNEYS[selectedJourneyIndex].title}
                  </h3>
                  <p className="text-xs font-mono font-medium max-w-lg mb-4 text-[#ba912a]">
                    🧭 {SCENIC_JOURNEYS[selectedJourneyIndex].route}
                  </p>
                  <p className="text-xs leading-relaxed text-gray-400 mb-6 font-light">
                    {SCENIC_JOURNEYS[selectedJourneyIndex].recommendation}
                  </p>
                  
                  {/* Journey Features list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6 border-t border-zinc-800/10 pt-4">
                    {SCENIC_JOURNEYS[selectedJourneyIndex].features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-1 text-xs text-gray-400">
                        <CheckCircle className="w-4 h-4 text-amber-500 mr-1" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instant select CTA */}
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between border-t border-zinc-800/10 pt-4">
                  <div className="text-center sm:text-left">
                    <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-500">Premium Companion rate</span>
                    <span className="block text-xl font-bold text-amber-500 font-mono">
                      {formatUSD(FLEET_CARS.find(c => c.id === SCENIC_JOURNEYS[selectedJourneyIndex].suggestedCarId)?.priceUSD || 150)}/day
                    </span>
                  </div>
                  <button
                    onClick={() => handleSelectCarForReservation(SCENIC_JOURNEYS[selectedJourneyIndex].suggestedCarId)}
                    className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold uppercase tracking-wider text-[11px] rounded"
                  >
                    Select Companion Car
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US BENEFITS */}
      <section id="choose-us" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Why Jay’s Rentals</span>
          <h2 className={`font-serif text-3xl sm:text-5xl font-bold mt-2 mb-4 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
            The Executive Gold Standard
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-6" />
          <p className="max-w-xl mx-auto text-sm text-gray-400 font-light">
            We operate transparently with high attention to detail. Our mission is delivering exceptional reliability for corporate visitors, tourist groups, and citizens alike.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((benefit) => (
            <div
              key={benefit.id}
              className={`p-8 rounded-xl border transition-all group duration-300 hover:-translate-y-1 ${
                isDarkMode 
                  ? "bg-gradient-to-b from-[#111115] to-[#0a0a0d] border-zinc-800/85 text-white hover:border-[#d9a435]/30 hover:shadow-2xl hover:shadow-amber-500/[0.02]" 
                  : "bg-white border-gray-150 text-gray-800 shadow hover:shadow-lg hover:border-amber-500/20"
              }`}
            >
              {/* Custom Icons Pairing based on Name */}
              <div className="mb-6 inline-block p-4 rounded-lg bg-gradient-to-tr from-amber-400/10 to-transparent border border-amber-500/20 text-amber-500">
                {benefit.iconName === "DollarSign" && <DollarSign className="w-6 h-6" />}
                {benefit.iconName === "ShieldCheck" && <ShieldCheck className="w-6 h-6" />}
                {benefit.iconName === "MapPin" && <MapPin className="w-6 h-6" />}
                {benefit.iconName === "Wrench" && <Wrench className="w-6 h-6" />}
                {benefit.iconName === "PhoneCall" && <PhoneCall className="w-6 h-6" />}
                {benefit.iconName === "Info" && <Info className="w-6 h-6" />}
              </div>

              <h3 className={`text-lg font-serif font-bold mb-3 transition-colors ${isDarkMode ? "group-hover:text-amber-400 text-white" : "group-hover:text-amber-600 text-gray-900"}`}>
                {benefit.title}
              </h3>
              <p className="text-xs leading-relaxed text-gray-400 font-light">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. HOW IT WORKS SECTION */}
      <section id="how-it-works" className={`py-24 border-t ${isDarkMode ? "bg-gradient-to-b from-[#0a0a0d] to-[#0e0e12] border-zinc-800/80" : "bg-[#faf9f6] border-gray-150"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Simple Process</span>
            <h2 className={`font-serif text-3xl sm:text-5xl font-bold mt-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
              How To Reserve in Ghana
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {HOW_IT_WORKS_STEPS.map((item, index) => (
              <div key={index} className="relative group text-center md:text-left">
                {/* Large visual step counters */}
                <div className="font-serif text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-transparent absolute -top-8 left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-4 z-0">
                  {item.step}
                </div>
                
                <div className="relative z-10 pt-8 px-4 md:px-0">
                  <h3 className={`font-serif font-bold text-lg mb-3 flex items-center justify-center md:justify-start gap-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                    <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-gray-400 font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CORE BOOKING STUDIO SECTION */}
      <section id="booking" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Secured Concierge Desk</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
            The Supreme Booking Studio
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4" />
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 p-1 rounded-2xl border transition-all duration-700 ${
          highlightBooking 
            ? "border-amber-400 scale-[1.01] shadow-2xl shadow-amber-500/15" 
            : (isDarkMode ? "bg-[#111116] border-zinc-800" : "bg-white border-yellow-600/15 shadow-lg")
        }`}>
          {/* Interactive Calculator Left Side */}
          <div className="lg:col-span-4 p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-semibold block mb-2">Live Estimated Quote</span>
              <h3 className={`font-serif text-3xl font-extrabold mb-4 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                Verify Your Ride Investment
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6 font-light">
                Fill out the reservation parameters. Watch our dynamic estimator convert values to both standard GHS MoMo rates and USD instantly.
              </p>

              {/* Dynamic summary item columns */}
              <div className={`space-y-4 pt-4 border-t ${isDarkMode ? "border-zinc-800/60" : "border-gray-200"}`}>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">Selected Prestige Car:</span>
                  <span className="font-semibold text-white bg-amber-500/10 px-2.5 py-1 rounded text-[10px] uppercase font-mono tracking-tight text-amber-400 border border-amber-500/10">
                    {activeCar.name}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">Daily Base Rate:</span>
                  <span className={`font-semibold font-mono ${isDarkMode ? "text-white" : "text-gray-900"}`}>{formatUSD(carUnitPrice)}/day</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">Days selected:</span>
                  <span className={`font-semibold font-mono ${isDarkMode ? "text-white" : "text-gray-950 font-bold"}`}>{rentalDays} Day(s)</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">Chauffeur Driven?</span>
                  <span className={`font-semibold ${chauffeurService ? "text-amber-500" : isDarkMode ? "text-gray-450" : "text-gray-500"}`}>
                    {chauffeurService ? `Yes (+ ${formatUSD(30)}/day)` : "No (Self-Drive)"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">Kotoka VIP Meet & Greet:</span>
                  <span className={`font-semibold ${vipMeetAndGreet ? "text-amber-500" : isDarkMode ? "text-gray-450" : "text-gray-500"}`}>
                    {vipMeetAndGreet ? "Yes (+ $50 flat)" : "No"}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Estimator Display Box */}
            <div className={`mt-8 p-6 rounded-lg text-center ${isDarkMode ? "bg-zinc-950/80 border border-zinc-850" : "bg-[#fefcf3] border border-gold-200/50"}`}>
              <span className="text-[10px] font-mono tracking-widest text-gray-400 block mb-1 uppercase">Estimated Total Investment</span>
              <span className="text-4xl font-serif font-black text-amber-400 block mb-1">
                {formatUSD(totalPriceUSD)}
              </span>
              <span className="text-xs font-mono text-gray-400 block pb-1 border-b border-zinc-800/15">
                ~ {formatGHS(totalPriceGHS)}
              </span>
              <p className="text-[10px] text-gray-400 mt-3 font-semibold font-sans italic opacity-95">
                Note: No deposit taken. Submit to WhatsApp to check physical availability.
              </p>
            </div>
          </div>

          {/* Form Controls Right Side */}
          <form onSubmit={handleBookingSubmit} className={`lg:col-span-8 p-8 border-t lg:border-t-0 lg:border-l ${isDarkMode ? "border-zinc-800/60" : "border-gray-200"} flex flex-col justify-between`}>
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Car Chosen selector */}
                <div className="md:col-span-2">
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Prestige Ride Preferred</label>
                  <select
                    value={selectedCarId}
                    onChange={(e) => setSelectedCarId(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  >
                    {FLEET_CARS.map((car) => (
                      <option key={car.id} value={car.id} className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>
                        {car.name} ({car.category}) — {formatUSD(car.priceUSD)}/day
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date Fields */}
                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Pick-up Date</label>
                  <input
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Pick-up Time</label>
                  <input
                    type="time"
                    required
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Return Date</label>
                  <input
                    type="date"
                    required
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Return Time</label>
                  <input
                    type="time"
                    required
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>

                {/* Hand-off location choice (if they choose Custom standard fields hide/show) */}
                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Pick-up Spot</label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  >
                    <option value="Kotoka International Airport (ACC)" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Kotoka International Airport (ACC)</option>
                    <option value="East Legon, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>East Legon, Accra</option>
                    <option value="Cantonments, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Cantonments, Accra</option>
                    <option value="Labone, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Labone, Accra</option>
                    <option value="Airport Residential Area, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Airport Residential</option>
                    <option value="Aburi Hills / Aburi, Eastern Region" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Aburi Hills / Aburi</option>
                    <option value="Custom Location" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Other Place in Ghana...</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Return Drop-off Spot</label>
                  <select
                    value={returnLocation}
                    onChange={(e) => setReturnLocation(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  >
                    <option value="Kotoka International Airport (ACC)" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Same as Pick-up</option>
                    <option value="East Legon, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>East Legon, Accra</option>
                    <option value="Cantonments, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Cantonments, Accra</option>
                    <option value="Labone, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Labone, Accra</option>
                    <option value="Airport Residential Area, Accra" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Airport Residential</option>
                    <option value="Aburi Hills / Aburi, Eastern Region" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Aburi Hills / Aburi</option>
                    <option value="Custom Location" className={isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900"}>Other Place in Ghana...</option>
                  </select>
                </div>

                {/* If pick-up dropdown is custom, show text area */}
                {pickupLocation === "Custom Location" && (
                  <div className="md:col-span-2">
                    <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Custom Pick-up Address / Directions</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kempinski Gold Coast Hotel / Labadi beach villa number..."
                      value={customPickup}
                      onChange={(e) => setCustomPickup(e.target.value)}
                      className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                        isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                      }`}
                    />
                  </div>
                )}

                {/* Toggles area */}
                <div className={`md:col-span-2 border-y py-5 my-2 flex flex-col md:flex-row gap-6 ${isDarkMode ? "border-zinc-800/60" : "border-gray-250/70"}`}>
                  <label className="flex items-center space-x-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={chauffeurService}
                      onChange={(e) => setChauffeurService(e.target.checked)}
                      className="rounded border-zinc-800 text-amber-500 focus:ring-amber-500 w-4 h-4 bg-zinc-950"
                    />
                    <div>
                      <span className={`block text-xs uppercase font-bold tracking-wider ${isDarkMode ? "text-white" : "text-gray-900"}`}>Chauffeur Driven</span>
                      <span className="block text-[10px] text-gray-400">Add English-speaking expert driver (+ $30/day)</span>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={vipMeetAndGreet}
                      onChange={(e) => setVipMeetAndGreet(e.target.checked)}
                      className="rounded border-zinc-800 text-amber-500 focus:ring-amber-500 w-4 h-4 bg-zinc-950"
                    />
                    <div>
                      <span className={`block text-xs uppercase font-bold tracking-wider ${isDarkMode ? "text-white" : "text-gray-900"}`}>Kotoka Runway VIP Meet & Greet</span>
                      <span className="block text-[10px] text-gray-400">Direct flight tarmac gate pickup reception (+ $50)</span>
                    </div>
                  </label>
                </div>

                {/* User Info Fields */}
                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Your WhatsApp Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +233 54 699 5134"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Your Email</label>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wide font-semibold text-gray-400 mb-2">Special Request Code Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. need infant child seats, security patrol escort, etc."
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className={`w-full p-3 bg-transparent border rounded text-xs focus:outline-none focus:border-amber-400 ${
                      isDarkMode ? "border-zinc-800 text-white" : "border-gray-200 text-gray-800"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Ultimate Submit Interaction Button */}
            <button
              type="submit"
              className="mt-6 w-full p-4 rounded bg-gradient-to-r from-amber-500 to-amber-600 text-black font-serif font-bold uppercase tracking-widest hover:opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 cursor-pointer"
            >
              <Send className="w-5 h-5" />
              <span>Initiate Free WhatsApp Reservation Desk (054 699 5134)</span>
            </button>
          </form>
        </div>
      </section>

      {/* 9. TESTIMONIALS CAROUSEL */}
      <section id="testimonials" className={`py-24 ${isDarkMode ? "bg-[#0b0b0e]" : "bg-[#f5f4ef]"}`}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Verified Patrons</span>
          <h2 className={`font-serif text-3xl sm:text-5xl font-bold mt-2 mb-12 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
            What Our Nobles Say
          </h2>

          <div className="relative min-h-[300px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Visual quote mark */}
                <div className="text-amber-500 font-serif text-6xl leading-none opacity-20 -mb-4">“</div>
                
                <p className={`font-serif text-lg md:text-2xl italic leading-relaxed max-w-2xl mx-auto ${isDarkMode ? "text-gray-200" : "text-gray-850"}`}>
                  {TESTIMONIALS[activeTestimonial].comment}
                </p>

                {/* Inter stars ratings */}
                <div className="flex justify-center text-amber-500 space-x-1">
                  {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 shrink-0 text-amber-500" />
                  ))}
                </div>

                {/* Review User info widget */}
                <div className="flex items-center justify-center space-x-3 pt-4">
                  <img
                    src={TESTIMONIALS[activeTestimonial].avatar}
                    alt={TESTIMONIALS[activeTestimonial].name}
                    className="w-12 h-12 rounded-full border border-amber-500/30 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left">
                    <span className={`block font-bold text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}>{TESTIMONIALS[activeTestimonial].name}</span>
                    <span className="block text-[10px] font-mono tracking-wider text-amber-500">{TESTIMONIALS[activeTestimonial].role} ({TESTIMONIALS[activeTestimonial].location})</span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className={`inline-block text-[9px] font-mono border py-1 px-2 rounded-sm ${isDarkMode ? "bg-black/60 border-zinc-800 text-gray-300" : "bg-white border-gray-200 text-gray-600"}`}>
                    🗝️ Experience: {TESTIMONIALS[activeTestimonial].carRented}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Testimonials Controls */}
            <div className="flex justify-center gap-3 mt-10">
              <button
                onClick={handlePrevTestimonial}
                className={`p-3 rounded-full border ${isDarkMode ? "bg-zinc-950 border-zinc-800 text-white hover:border-amber-500" : "bg-white border-gray-200 text-gray-800 hover:border-amber-600"} transition-all`}
                aria-label="Previous patron feedback"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextTestimonial}
                className={`p-3 rounded-full border ${isDarkMode ? "bg-zinc-950 border-zinc-800 text-white hover:border-amber-500" : "bg-white border-gray-200 text-gray-800 hover:border-amber-600"} transition-all`}
                aria-label="Next patron feedback"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. ABOUT US STORY & FAQ */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Aesthetic Founders Photo block left */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[480px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
                alt="Executive business travel story"
                className="w-full h-full object-cover grayscale opacity-90 filter"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/40 to-transparent" />
              
              {/* Overlay trust card inside image */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-lg bg-black/80 backdrop-blur-md border border-amber-500/10 text-white">
                <blockquote className="italic font-serif text-xs leading-relaxed text-gray-300">
                  "At Jay’s Rentals, we don't just lease luxury vehicles. We orchestrate absolute convenience, security, and prestige so your experience of Mother Ghana remains glorious from touchdown to departure."
                </blockquote>
                <span className="block font-bold text-[10px] tracking-widest text-amber-400 font-mono uppercase mt-3">
                  — Jay Sogah, Managing Partner
                </span>
              </div>
            </div>
          </div>

          {/* Core founders mission story text right */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Our Story</span>
            <h2 className={`font-serif text-3xl sm:text-5xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
              Crafting Five-Star Journeys Across Ghana
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600" />
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              Founded on the simple principle of executive hospitality, <span className={`font-semibold font-serif text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}>Jay's Rentals</span> bridges the gap between premium international automotive expectations and gorgeous local Ghanaian paths. 
            </p>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              We cater exclusively to corporate advisors visiting Accra, diaspora visitors coming back for holiday festivals, and local dignitaries wishing to project high-level executive status. With a private garage holding hand-picked premium SUVs, bulletproof levels, and sleek executive sedans, we ensure you ride comfortably with absolute safety.
            </p>

            {/* Quick value indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className={`text-xs font-semibold uppercase ${isDarkMode ? "text-gray-200" : "text-gray-800"}`}>256-Bit Secure MoMo/Wire Processing</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className={`text-xs font-semibold uppercase ${isDarkMode ? "text-gray-200" : "text-gray-800"}`}>Elite English-Speaking Security Drivers</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className={`text-xs font-semibold uppercase ${isDarkMode ? "text-gray-200" : "text-gray-800"}`}>Over 1,200+ VIPs Welcomed</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className={`text-xs font-semibold uppercase ${isDarkMode ? "text-gray-200" : "text-gray-800"}`}>Seamless Short & Long-Term Leases</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Dropdowns */}
      <section id="faq" className={`py-24 border-t ${isDarkMode ? "bg-gradient-to-b from-[#0a0a0d] to-[#07070a]/95 border-zinc-800" : "bg-[#fcfbf9] border-gray-150"}`}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-xs font-mono font-bold uppercase tracking-[0.25em]">Concierge Guide</span>
            <h2 className={`font-serif text-3xl sm:text-4xl font-bold mt-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
              Common Inquiries
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What credentials are required to rent a vehicle?",
                a: "For international visitors, we request a valid Passport copy and an active Driver’s license (from country of residence). For locals, simple Ghana Card and driver's license copies are sufficient. Security deposits are not charged on major bookings."
              },
              {
                q: "Do you offer airport transfer and runway greeting services?",
                a: "Yes! We specialize in tarmac VIP runway greets at Kotoka International Airport (ACC). If requested, we receive you as you descend the airplane staircase, assist with fast-track customs clearance, and escort you to your pristine chauffeur-driven SUV."
              },
              {
                q: "What is your fuel policy on collection?",
                a: "Our standard policy is 'Same-to-Same' – the vehicle will be hand-delivered with a decent or full fuel level, and you return it at a similar status. Pre-paid fuel options can be coordinated during checkout to save you time."
              },
              {
                q: "Can I drive outside of Accra?",
                a: "Absolutely! Our Land Cruiser V8, Toyota Prado, and rugged off-road vehicles are configured specifically to handle across-Ghana trips to Kumasi, Cape Coast, Akosombo, and beyond. Please specify your travel destination inside your notes for optimum checkups."
              }
            ].map((faq, idx) => (
              <details
                key={idx}
                className={`p-6 rounded-lg border group [&_summary::-webkit-details-marker]:hidden transition-all duration-300 ${
                  isDarkMode ? "bg-zinc-950/90 border-[#27272a] text-white" : "bg-white border-gray-250 shadow-sm text-gray-850"
                }`}
              >
                <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                  <h3 className={`font-serif font-bold text-sm sm:text-base transition-colors ${isDarkMode ? "group-hover:text-amber-400 text-white" : "group-hover:text-amber-600 text-gray-900"}`}>
                    {faq.q}
                  </h3>
                  <span className="ml-1.5 shrink-0 rounded-full bg-amber-500/10 p-1.5 text-amber-500">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                </summary>
                <p className={`mt-4 text-xs sm:text-sm leading-relaxed font-light border-t border-zinc-850/40 pt-4 ${isDarkMode ? "text-gray-450" : "text-gray-500"}`}>
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. GRAND LUXURY FOOTER */}
      <footer className={`border-t pt-20 pb-10 ${isDarkMode ? "bg-[#07070a]/95 border-zinc-800/60" : "bg-white border-zinc-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          {/* Footer Logo info columns */}
          <div className="md:col-span-4 space-y-4">
            <a href="#hero" className="flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-black font-serif font-bold text-center flex items-center justify-center">
                <span className="text-sm font-bold leading-none">JR</span>
              </div>
              <span className="font-serif text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
                JAY’S RENTALS
              </span>
            </a>
            <p className="text-xs leading-relaxed text-gray-400 font-light">
              Premium vehicle curation and executive airport transit services based at Kotoka District, Accra. We define local automotive excellence for premium corporate travelers.
            </p>
            {/* WhatsApp Contact badge */}
            <div className="pt-2">
              <span className="block text-[9px] uppercase font-mono tracking-widest text-gray-500 font-bold">24/7 Premium Hotline</span>
              <a
                href="https://wa.me/233546995134"
                target="_blank"
                rel="noreferrer"
                className="text-lg font-mono font-bold text-amber-400 hover:underline block"
              >
                +233 54 699 5134
              </a>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-serif font-bold text-xs uppercase tracking-widest text-amber-400">Quick Portal</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#hero" className="hover:text-amber-500">Return to Top</a></li>
              <li><a href="#fleet" className="hover:text-amber-500">The Fleet Catalog</a></li>
              <li><a href="#choose-us" className="hover:text-amber-500">Why Choose Us</a></li>
              <li><a href="#how-it-works" className="hover:text-amber-500">The Process</a></li>
              <li><a href="#ghana-explorer" className="hover:text-amber-500">Ghana Scenic Guide</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="font-serif font-bold text-xs uppercase tracking-widest text-amber-400">Support Desk</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#booking" className="hover:text-amber-500">Book Ride Now</a></li>
              <li><a href="#faq" className="hover:text-amber-500">Verify Credentials</a></li>
              <li><a href="#testimonials" className="hover:text-amber-500 font-serif">Patrons Speak</a></li>
              <li><a href="#about" className="hover:text-amber-500">Our Founder Story</a></li>
            </ul>
          </div>

          {/* Central Concierge info columns */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif font-bold text-xs uppercase tracking-widest text-amber-400 font-serif">Accra Headquarters</h4>
            <div className="space-y-2.5 text-xs text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Spintex Gold Avenue / Kotoka Intl. Airport Rd, Accra, Greater Ghana</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>reservations@jaysrentalsgh.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>Open: 24 Hours / 7 Days a week</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal copyrights disclaimers */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-zinc-800/10 text-center flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-light gap-4">
          <div>
            <span>© {new Date().getFullYear()} Jay’s Rentals Ghana. All Executive Rights Reserved.</span>
          </div>
          <div className="flex space-x-4">
            <a href="#faq" className="hover:underline">Legal Terms</a>
            <span>•</span>
            <a href="#booking" className="hover:underline">Privacy Charter</a>
            <span>•</span>
            <a href="https://wa.me/233546995134" target="_blank" rel="noreferrer" className="text-amber-500 font-semibold">Concierge Live Chat</a>
          </div>
        </div>
      </footer>

      {/* 12. FLOATING ASSETS CONTROLS */}
      
      {/* Dynamic Gold WhatsApp Contact Widget Bottom Right */}
      <a
        href="https://wa.me/233546995134"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-tr from-green-500 to-green-600 text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 md:bottom-8 md:right-8 flex items-center justify-center group"
        aria-label="Contact Jay's Rentals Desk directly on WhatsApp"
      >
        <span className="absolute right-full mr-3 text-[10px] bg-black/90 text-white font-mono tracking-widest px-2.5 py-1.5 rounded uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow border border-yellow-500/15">
          Chat Live Concierge
        </span>
        <Phone className="w-6 h-6 animate-pulse text-white" />
      </a>

      {/* Floating Theme Switcher Overlay Bottom Left */}
      <div className="fixed bottom-6 left-6 z-50 flex items-center gap-1.5 select-none bg-black/80 backdrop-blur-md py-1.5 px-3 rounded-full border border-zinc-800 text-white">
        <Sun className="w-3.5 h-3.5 text-amber-400" />
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-10 h-5 bg-zinc-850 rounded-full relative p-0.5 transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-yellow-500"
          aria-label="Toggle structural dark/light luxury layouts"
        >
          <div className={`w-4 h-4 rounded-full bg-amber-500 transition-all duration-300 absolute ${isDarkMode ? "right-0.5" : "left-0.5"}`} />
        </button>
        <Moon className="w-3.5 h-3.5 text-amber-400" />
      </div>


      {/* 13. VEHICLE SPECIFICATIONS DETAIL MODAL */}
      <AnimatePresence>
        {viewingCarDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewingCarDetail(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className={`relative max-w-2xl w-full rounded-2xl overflow-hidden border z-15 p-6 md:p-8 flex flex-col gap-6 ${
                isDarkMode ? "bg-[#111116] border-zinc-800 text-white" : "bg-white border-gray-200 text-gray-800 shadow-2xl"
              }`}
            >
              {/* Close Button overlay */}
              <button
                onClick={() => setViewingCarDetail(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-black/40 text-white hover:text-amber-400 border border-white/10 z-20"
                aria-label="Close detailed specification modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-68 w-full rounded-lg overflow-hidden bg-zinc-900 shadow-md">
                <img
                  src={viewingCarDetail.image}
                  alt={viewingCarDetail.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                  <h3 className={`font-serif text-2xl md:text-3xl font-black ${isDarkMode ? "text-white" : "text-gray-900"}`}>{viewingCarDetail.name}</h3>
                  <div className="text-right">
                    <span className="block text-xl font-bold font-mono text-amber-500 leading-none">
                      {formatUSD(viewingCarDetail.priceUSD)}
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                      per day • {formatGHS(viewingCarDetail.priceGHS)}
                    </span>
                  </div>
                </div>
                
                <span className="inline-block text-[10px] font-mono tracking-widest uppercase bg-amber-500/15 text-amber-400 px-3 py-1 rounded-sm border border-amber-500/10 mb-4">
                  {viewingCarDetail.category} Class Vehicle
                </span>

                <p className="text-xs text-gray-400 leading-relaxed font-light mb-6">
                  Experience immaculate luxury travel within Accra and other scenic states of Ghana. Fully serviced, holding executive comprehensive insurance coverages, and detailed before delivery.
                </p>

                {/* Grid layout parameter details */}
                <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y mb-6 ${isDarkMode ? "border-zinc-800/60" : "border-gray-200"}`}>
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-gray-400 mb-0.5">Engine Type</span>
                    <span className="block text-xs font-mono font-bold text-amber-400">{viewingCarDetail.engine}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-gray-400 mb-0.5">Transmission</span>
                    <span className={`block text-xs font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>{viewingCarDetail.transmission}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-gray-400 mb-0.5">Passenger Capacity</span>
                    <span className={`block text-xs font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>{viewingCarDetail.seats} Comfort Seats</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-gray-400 mb-0.5">Fuel Classification</span>
                    <span className={`block text-xs font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>{viewingCarDetail.fuel}</span>
                  </div>
                </div>

                {/* Additional Features List */}
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-2 font-serif ${isDarkMode ? "text-white" : "text-gray-900"}`}>Luxury Packages Included:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
                  {viewingCarDetail.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Free Car Handoff & Sanitary Kit</span>
                  </div>
                </div>

                {/* Modal reservation CTA button */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewingCarDetail(null)}
                    className="flex-1 py-3 text-xs uppercase font-bold text-gray-400 hover:text-amber-500 transition-colors"
                  >
                    Go Back
                  </button>
                  <button
                    onClick={() => handleSelectCarForReservation(viewingCarDetail.id)}
                    className="flex-2 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold text-xs font-bold uppercase tracking-widest text-center rounded hover:opacity-95"
                  >
                    Select & Start reservation
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
