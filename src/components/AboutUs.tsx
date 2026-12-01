import React, { useState, useEffect } from "react";
import { Award, Target, Landmark, Quote, PhoneCall, Check, X, Maximize2, Eye, Sparkles, Image as ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SchoolProfileConfig, GalleryItem } from "../types";
import vaniImage from "../assets/images/vani_pradhan.png";
import shantiImage from "../assets/images/shanti_pradhan.png";

import montessoriImg from "../assets/images/montessori_learning_1782145030889.jpg";
import scienceLabImg from "../assets/images/science_lab_1782145047179.jpg";
import schoolActivitiesImg from "../assets/images/school_activities_1782145063241.jpg";

import outdoorExcursionImg from "../assets/images/outdoor_excursion_1785494441208.jpg";
import munAssemblyImg from "../assets/images/mun_assembly_1785494464389.jpg";
import sportsDayRelayImg from "../assets/images/sports_day_relay_1785494481636.jpg";
import taekwondoClassImg from "../assets/images/taekwondo_class_1785494497659.jpg";
import tableTennisTournamentImg from "../assets/images/table_tennis_tournament_1785494515181.jpg";

export const DEFAULT_GALLERY_ITEMS: (GalleryItem & { fallbackImage?: string })[] = [
  {
    id: "gal-1",
    image: outdoorExcursionImg,
    fallbackImage: montessoriImg,
    category: "Outdoor Excursion",
    title: "Nature & Bougainvillea Field Trip",
    description: "Young kindergarten students exploring nature and outdoors under the blooming Bougainvillea tree."
  },
  {
    id: "gal-2",
    image: munAssemblyImg,
    fallbackImage: scienceLabImg,
    category: "MUN & Global Leadership",
    title: "Model United Nations (MUN) Assembly",
    description: "Shristi Academy students engaging in Model United Nations (MUN) diplomatic debate and public speaking."
  },
  {
    id: "gal-3",
    image: sportsDayRelayImg,
    fallbackImage: schoolActivitiesImg,
    category: "Annual Sports Day",
    title: "Annual Sports Day Relay Race",
    description: "Primary school students competing in high-energy track events and baton relay races."
  },
  {
    id: "gal-4",
    image: taekwondoClassImg,
    fallbackImage: schoolActivitiesImg,
    category: "Taekwondo & Fitness",
    title: "Taekwondo Martial Arts Class",
    description: "Building physical endurance, coordination, and martial arts self-defense discipline."
  },
  {
    id: "gal-5",
    image: tableTennisTournamentImg,
    fallbackImage: scienceLabImg,
    category: "State Sports Achievement",
    title: "U-14 Table Tennis Champions 2025",
    description: "Proud student athletes receiving honors in the Bagmati Province Selection Match."
  }
];

interface AboutUsProps {
  onOpenSchoolProfile?: () => void;
  schoolProfileConfig?: SchoolProfileConfig;
  galleryItems?: GalleryItem[];
}

export default function AboutUs({ onOpenSchoolProfile, schoolProfileConfig, galleryItems }: AboutUsProps) {
  const activeGallery = galleryItems !== undefined ? galleryItems : DEFAULT_GALLERY_ITEMS;
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(activeGallery.map(item => item.category).filter(Boolean)))];
  const filteredGallery = activeGallery.filter(
    item => galleryCategoryFilter === "All" || item.category === galleryCategoryFilter
  );

  const currentLightboxIndex = selectedImage ? filteredGallery.findIndex(i => i.id === selectedImage.id) : -1;
  const handleNextPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentLightboxIndex >= 0 && currentLightboxIndex < filteredGallery.length - 1) {
      setSelectedImage(filteredGallery[currentLightboxIndex + 1]);
    }
  };
  const handlePrevPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentLightboxIndex > 0) {
      setSelectedImage(filteredGallery[currentLightboxIndex - 1]);
    }
  };

  useEffect(() => {
    if (!selectedImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      } else if (e.key === "ArrowRight") {
        if (currentLightboxIndex >= 0 && currentLightboxIndex < filteredGallery.length - 1) {
          setSelectedImage(filteredGallery[currentLightboxIndex + 1]);
        }
      } else if (e.key === "ArrowLeft") {
        if (currentLightboxIndex > 0) {
          setSelectedImage(filteredGallery[currentLightboxIndex - 1]);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, currentLightboxIndex, filteredGallery]);

  const values = [
    { 
      title: "Strong Academics", 
      description: "Focus on core subjects with clear teaching, regular practice, and helpful feedback.",
      icon: Award, 
      color: "bg-indigo-50 text-indigo-600 border-indigo-100" 
    },
    { 
      title: "Good Values & Character", 
      description: "Teaching respect, honesty, kindness, and good habits for everyday life.",
      icon: Target, 
      color: "bg-purple-50 text-purple-600 border-purple-100" 
    },
    { 
      title: "Friendly Community", 
      description: "A welcoming, family-like school where students support each other.",
      icon: Landmark, 
      color: "bg-pink-50 text-pink-600 border-pink-100" 
    },
  ];

  const featuresList = [
    "Modern Science & Chemistry Labs",
    "Smart Classrooms with Audio-Visual Tools",
    "Computer Lab with High-Speed Internet",
    "School Library with Books & Study Guides",
    "Safe & Reliable School Bus Service",
    "Indoor & Outdoor Sports Facilities",
    "Affordable Fees & Scholarship Support",
    "Friendly Guidance for Higher Studies"
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 bg-transparent border-y border-indigo-100/45" id="about-us">
      <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto space-y-12 sm:space-y-16 lg:space-y-20">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 bg-white/95 backdrop-blur-md p-5 sm:p-7 rounded-[24px] sm:rounded-3xl border border-indigo-100 shadow-sm">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3.5 sm:px-4 py-1.5 rounded-full shadow-md text-[11px] sm:text-xs font-mono font-black tracking-wider sm:tracking-widest uppercase">
            <Award className="w-4 h-4 text-amber-200 shrink-0" />
            <span>Government Certified Category 'A' School</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
            Helping Every Child Learn, Grow, and Succeed
          </h2>
          <p className="text-slate-600 font-bold text-sm sm:text-base lg:text-lg leading-relaxed">
            Shristi Academy offers quality education from Kindergarten to Class 10 (SEE). Officially recognized as a <strong className="text-indigo-900 underline decoration-amber-400 decoration-4">Category A</strong> school by government education standards, we combine top-quality facilities with a safe, warm, and welcoming school environment.
          </p>
        </div>

        {/* OFFICIAL SCHOOL PROFILE SHOWCASE BANNER */}
        <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 md:p-10 shadow-xl border border-indigo-700/50 relative overflow-hidden text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-pink-300 text-[11px] sm:text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>OFFICIAL SCHOOL BROCHURE</span>
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl lg:text-3xl text-white tracking-tight">
              Shristi Academy School Profile & PDF Guide
            </h3>
            <p className="text-indigo-100 text-xs sm:text-sm font-medium leading-relaxed">
              Read our official school guide to learn about our campus, facilities, expert teachers, and SEE exam achievements. View the full PDF directly in your browser anytime!
            </p>
            {schoolProfileConfig?.fileName && (
              <p className="text-[11px] font-mono text-indigo-300/80 break-all">
                Current File: {schoolProfileConfig.fileName} {schoolProfileConfig.fileSize ? `(${schoolProfileConfig.fileSize})` : ""}
              </p>
            )}
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={onOpenSchoolProfile}
              className="w-full md:w-auto min-h-[46px] px-6 py-3.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600 text-white rounded-2xl text-xs font-mono font-black tracking-wider shadow-lg shadow-pink-500/20 flex items-center justify-center space-x-2 transition-all cursor-pointer lg:hover:scale-105"
            >
              <Eye className="w-4 h-4 text-white shrink-0" />
              <span>VIEW SCHOOL PROFILE (PDF)</span>
            </button>
          </div>
        </div>

        {/* Content Row: Story & Principal's Message */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Main Story Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-8">
            <div className="space-y-5 sm:space-y-6 text-left">
              <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-950">
                About Shristi Academy
              </h3>
              
              <p className="text-indigo-950 text-sm sm:text-base lg:text-lg leading-relaxed font-black border-l-4 border-indigo-600 pl-4 py-2 bg-indigo-50/30 rounded-r-2xl pr-4 shadow-sm">
                Founded in 2016 AD, Shristi Academy was created to give children in Kathmandu a strong education and a safe place to learn and grow.
              </p>
              
              <ul className="space-y-3 text-slate-700 text-sm sm:text-base font-bold pt-1 sm:pt-2">
                <li className="flex items-start">
                  <span className="text-amber-500 mr-2.5 font-black text-lg">•</span>
                  <span><strong>Certified Category 'A' School:</strong> Top-rated by government education standards for excellent classrooms, qualified teachers, and strong exam results.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 mr-2.5 font-black text-lg">•</span>
                  <span><strong>Easy-to-Follow Curriculum:</strong> National curriculum taught with hands-on activities and interactive lessons.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 mr-2.5 font-black text-lg">•</span>
                  <span><strong>Healthy Meals & Activities:</strong> Freshly prepared school lunches and daily sports for healthy growth.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 mr-2.5 font-black text-lg">•</span>
                  <span><strong>Caring Teachers:</strong> Kind, experienced teachers who give personal attention to every child.</span>
                </li>
              </ul>
            </div>

            {/* Category A Institutional School Accreditation Showcase Card */}
            <div className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-indigo-50/50 p-5 sm:p-7 rounded-[24px] sm:rounded-[28px] border-2 border-amber-300/80 shadow-md space-y-4 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-amber-500 text-white rounded-xl shadow-md shrink-0">
                    <Award className="w-5 h-5 text-amber-100" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-black text-amber-700 tracking-wider uppercase block">Government Accreditation</span>
                    <h4 className="font-display font-black text-base sm:text-lg text-slate-900">Certified Category 'A' School</h4>
                  </div>
                </div>
                <span className="px-3 py-1 bg-amber-500 text-white text-xs font-mono font-black rounded-full shadow-sm shrink-0">Grade A</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 font-bold leading-relaxed">
                Shristi Academy is officially certified as a <strong>Category A</strong> school by government education authorities. Category 'A' is the highest rating given to schools that meet strict standards for good classrooms, qualified teachers, student safety, cleanliness, and top SEE exam scores.
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-1 text-center">
                <div className="bg-white/80 p-2 sm:p-2.5 rounded-xl border border-amber-200">
                  <span className="block text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 uppercase">Facilities</span>
                  <span className="text-[11px] sm:text-xs font-black text-amber-900">Category A</span>
                </div>
                <div className="bg-white/80 p-2 sm:p-2.5 rounded-xl border border-amber-200">
                  <span className="block text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 uppercase">Teaching</span>
                  <span className="text-[11px] sm:text-xs font-black text-amber-900">Category A</span>
                </div>
                <div className="bg-white/80 p-2 sm:p-2.5 rounded-xl border border-amber-200">
                  <span className="block text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 uppercase">Clean & Safe</span>
                  <span className="text-[11px] sm:text-xs font-black text-amber-900">Category A</span>
                </div>
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-2">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className="border border-indigo-100 p-4 sm:p-5 rounded-2xl bg-slate-50/80 space-y-2.5 sm:space-y-3 shadow-sm hover:shadow-md transition-all">
                    <div className={`p-2.5 w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center ${v.color} shadow-sm`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-black text-sm text-slate-950">{v.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">{v.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Principal & Administrator dual message cards Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 sm:gap-8 relative">
            
            {/* Card 1: Principal Vani Pradhan */}
            <div className="bg-gradient-to-br from-indigo-50/70 via-indigo-50/20 to-white text-slate-800 rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 shadow-md relative overflow-hidden border border-indigo-100 flex flex-col justify-between group hover:border-indigo-300 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-pink-600 font-mono text-xs font-bold">
                  <span className="bg-pink-100 text-pink-800 px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-black">
                     Principal Message
                  </span>
                  <div className="flex items-center space-x-1.5 bg-indigo-50 px-3 py-1.5 rounded-full text-[10px] text-indigo-700 font-bold">
                    <Quote className="w-3.5 text-pink-500 shrink-0" />
                    <span>" I Care, So I Teach "</span>
                  </div>
                </div>
                
                <p className="italic text-slate-900 text-sm sm:text-base md:text-lg leading-relaxed font-black">
                  "Our ultimate goal is to provide a safe, happy environment for your child, where they are fully able to express themselves, thrive, and acquire the fundamental academic building blocks to achieve their absolute best in life."
                </p>
              </div>

              <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-indigo-100 flex items-center justify-between">
                <div className="flex items-center space-x-3.5 sm:space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-pink-400 shrink-0 bg-white shadow-md">
                    <img 
                      src={vaniImage} 
                      alt="Vani Pradhan" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-slate-950">Vani Pradhan</h4>
                    <p className="text-xs text-indigo-600 font-bold">Principal, Shristi Academy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Administrator Shanti K. Pradhan */}
            <div className="bg-gradient-to-br from-emerald-50/60 via-emerald-50/10 to-white text-slate-800 rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 shadow-md relative overflow-hidden border border-emerald-100 flex flex-col justify-between group hover:border-emerald-300 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-emerald-700 font-mono text-xs font-bold">
                  <span className="bg-emerald-100 text-emerald-900 px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-black">
                     Administration Message
                  </span>
                  <div className="flex items-center space-x-1.5 bg-emerald-50 px-3 py-1.5 rounded-full text-[10px] text-emerald-700 font-bold">
                    <Quote className="w-3.5 text-emerald-600 shrink-0" />
                    <span>" Family-like Nurture "</span>
                  </div>
                </div>

                <p className="italic text-slate-900 text-sm sm:text-base md:text-lg leading-relaxed font-black">
                  "Shristi Academy is a place where learning feels like home. We meticulously blend intense academic focus with heartfelt holistic care, helping students grow smart, physically strong, and resilient."
                </p>
              </div>

              <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-emerald-100 flex items-center justify-between">
                <div className="flex items-center space-x-3.5 sm:space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-400 shrink-0 bg-white shadow-md">
                    <img 
                      src={shantiImage} 
                      alt="Shanti K. Pradhan" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-slate-950">Shanti K. Pradhan</h4>
                    <p className="text-xs text-emerald-700 font-bold">Administrator, Shristi Academy</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Campus Gallery Section */}
        <div className="space-y-6 sm:space-y-8 pt-10 sm:pt-16 border-t border-slate-100">
          <div className="text-left space-y-2.5 sm:space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full inline-block">
              School Life In Action
            </span>
            <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
              Moments of Joy, Discovery, & Academic Progress
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm md:text-base font-bold">
              Take an interactive look inside Shristi Academy. <strong>Tap any photo to open full-screen view</strong> to see our campus activities, sports events, science laboratories, and classroom playgroups.
            </p>

            {/* Category Filter Pills */}
            {categories.length > 2 && (
              <div className="flex items-center gap-2 pt-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0 hidden sm:inline">
                  Filter by Activity:
                </span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryCategoryFilter(cat)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      galleryCategoryFilter === cat
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "bg-slate-100 hover:bg-slate-200/80 text-slate-700"
                    }`}
                  >
                    {cat} {cat === "All" ? `(${activeGallery.length})` : `(${activeGallery.filter(i => i.category === cat).length})`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredGallery.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8">
              {filteredGallery.slice(0, 60).map((item) => (
                <motion.div
                  key={item.id || item.title}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelectedImage(item)}
                  className="bg-white rounded-[24px] sm:rounded-[32px] overflow-hidden border border-slate-200 p-3.5 sm:p-5 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  {/* Image Wrap */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 shadow-inner">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover lg:group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = (item as any).fallbackImage || montessoriImg;
                      }}
                    />
                    {/* Floating category */}
                    <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#1e1b4b]/95 backdrop-blur-sm text-white text-[10px] font-mono font-black uppercase px-2.5 sm:px-3 py-1 rounded-xl shadow-md">
                      {item.category}
                    </div>
                    {/* Mobile tap badge / desktop hover overlay */}
                    <div className="sm:hidden absolute bottom-2.5 right-2.5 bg-white/95 text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow">
                      <Maximize2 className="w-3 h-3 text-indigo-600" />
                      <span>Tap</span>
                    </div>
                    <div className="hidden sm:flex absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300 items-center justify-center">
                      <div className="bg-white/95 text-slate-900 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-lg">
                        <Maximize2 className="w-4 h-4 text-indigo-600" />
                        <span>View Full Photo</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-2 pt-3.5 pb-1 sm:p-4 text-left space-y-1">
                    <h4 className="font-black text-base sm:text-lg text-slate-950 group-hover:text-indigo-600 transition-colors leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 font-bold leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-8 sm:p-12 text-center text-slate-400 space-y-2">
              <ImageIcon className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-bold text-sm text-slate-600">No Photos In This Category</p>
              <p className="text-xs text-slate-400">Select "All" to view all school campus and event photos.</p>
            </div>
          )}
        </div>

        {/* Facilities Section Showcase */}
        <div className="bg-gradient-to-br from-indigo-50/75 via-white to-pink-50/50 rounded-[24px] sm:rounded-[36px] p-5 sm:p-8 md:p-12 border-2 border-indigo-200 shadow-xl shadow-indigo-100/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center font-sans text-left">
            
            {/* Title Block */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <span className="text-xs font-mono text-indigo-600 font-black uppercase tracking-wider block">
                Modern Campus Amenities
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-950 leading-tight">
                Academic Facilities Equipped for Tomorrow
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-bold">
                We maintain state-of-the-art facilities to support deep scientific inquiry, computing studies, comfortable local transit routes, and co-curricular physical play.
              </p>
              
              <div className="p-4 sm:p-5 bg-white rounded-2xl border border-indigo-100 space-y-2.5 sm:space-y-3 shadow-sm">
                <h4 className="text-sm font-black text-indigo-700 flex items-center">
                  <PhoneCall className="w-4 h-4 mr-1.5 text-pink-500 shrink-0" />
                  Need a Physical Campus Tour?
                </h4>
                <p className="text-xs text-slate-600 font-bold leading-relaxed">
                  Our premises in Mid-Baneshwor, Kathmandu are open for walk-ins from Monday to Friday, 9:00 AM to 4:00 PM. Call us at{" "}
                  <a href="tel:014596573" className="text-indigo-700 font-black underline decoration-indigo-300">01-4596573</a> to schedule.
                </p>
              </div>
            </div>

            {/* List Showcase Block */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {featuresList.map((feature, idx) => (
                <div 
                  key={idx}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 flex items-center space-x-3 lg:hover:translate-x-1 hover:border-indigo-300 transition-all shadow-sm"
                >
                  <div className="bg-indigo-50 text-indigo-600 p-1.5 rounded-lg shrink-0 border border-indigo-100">
                    <Check className="w-4 h-4 text-indigo-700 font-black" />
                  </div>
                  <span className="text-xs sm:text-sm font-black text-slate-800">{feature}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      {/* LIGHTBOX VIEWING PORTAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-end sm:items-center justify-center p-2 sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-white/15 rounded-[24px] sm:rounded-3xl overflow-hidden max-w-4xl w-full max-h-[92dvh] flex flex-col text-slate-100 shadow-2xl relative"
            >
              {/* Top Close Bar */}
              <div className="flex items-center justify-between gap-2 px-3.5 sm:px-5 py-2.5 bg-slate-950/90 border-b border-white/10 shrink-0">
                <div className="flex items-center space-x-2 min-w-0">
                  <span className="bg-indigo-600 text-white text-[10px] sm:text-xs font-mono font-bold uppercase py-1 px-2.5 rounded-lg shadow truncate">
                    {selectedImage.category}
                  </span>
                  {filteredGallery.length > 1 && currentLightboxIndex >= 0 && (
                    <span className="bg-white/10 text-slate-200 text-[10px] sm:text-xs font-mono font-bold py-1 px-2 rounded-lg shrink-0">
                      {currentLightboxIndex + 1} / {filteredGallery.length}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer shrink-0"
                  aria-label="Close image"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Big Image Section */}
              <div className="relative bg-black select-none flex items-center justify-center min-h-[220px] sm:min-h-[340px] max-h-[52dvh] sm:max-h-[58vh] overflow-hidden shrink-0">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full max-h-[52dvh] sm:max-h-[58vh] object-contain"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = (selectedImage as any).fallbackImage || montessoriImg;
                  }}
                />

                {/* Prev / Next Navigation Arrows */}
                {filteredGallery.length > 1 && (
                  <>
                    {currentLightboxIndex > 0 && (
                      <button
                        type="button"
                        onClick={handlePrevPhoto}
                        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer shadow-lg"
                        aria-label="Previous Photo"
                        title="Previous Photo"
                      >
                        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                      </button>
                    )}

                    {currentLightboxIndex < filteredGallery.length - 1 && (
                      <button
                        type="button"
                        onClick={handleNextPhoto}
                        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer shadow-lg"
                        aria-label="Next Photo"
                        title="Next Photo"
                      >
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Image Description Block */}
              <div className="p-4 sm:p-6 md:p-7 bg-slate-900 border-t border-white/10 text-left space-y-2 overflow-y-auto flex-1">
                <h3 className="font-display font-extrabold text-base sm:text-lg md:text-xl text-white">
                  {selectedImage.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed">
                  {selectedImage.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-slate-400 font-mono">
                  <span>🏫 Shristi Academy Secondary School</span>
                  <span>•</span>
                  <span>Mid-Baneshwor, Kathmandu</span>
                </div>
              </div>

              {/* Sticky Thumb-friendly Bottom Dismiss Bar */}
              <div className="px-4 py-3 bg-slate-950 border-t border-white/10 flex items-center justify-between gap-3 shrink-0">
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  Press ESC or tap outside to close
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-white text-slate-950 hover:bg-slate-200 font-black rounded-xl text-xs cursor-pointer transition-colors"
                >
                  Close Photo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
