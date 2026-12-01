import React, { useState, useEffect } from "react";
import { ArrowRight, GraduationCap, Users, AlertCircle, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GalleryItem } from "../types";

import learningImg from "../assets/images/montessori_learning_1782145030889.jpg";
import labImg from "../assets/images/science_lab_1782145047179.jpg";
import playImg from "../assets/images/school_activities_1782145063241.jpg";

import outdoorExcursionImg from "../assets/images/outdoor_excursion_1785494441208.jpg";
import munAssemblyImg from "../assets/images/mun_assembly_1785494464389.jpg";
import sportsDayRelayImg from "../assets/images/sports_day_relay_1785494481636.jpg";
import taekwondoClassImg from "../assets/images/taekwondo_class_1785494497659.jpg";
import tableTennisTournamentImg from "../assets/images/table_tennis_tournament_1785494515181.jpg";

interface HeroProps {
  onExplorePrograms: () => void;
  onApplyNow: () => void;
  onViewNotices: () => void;
  lastNoticeTitle: string;
  galleryItems?: GalleryItem[];
}

const DEFAULT_CAMPUS_MOMENTS = [
  {
    image: outdoorExcursionImg,
    fallback: learningImg,
    title: "Nature Excursion & Field Trips",
    description: "Joyful outdoor experiential learning and nature exploration under the vibrant Bougainvillea tree.",
    tag: "Excursion & Nature"
  },
  {
    image: munAssemblyImg,
    fallback: labImg,
    title: "Model United Nations (MUN) Assembly",
    description: "Students participating in Model United Nations (MUN) leadership, diplomacy, and global debate assembly.",
    tag: "MUN & Leadership"
  },
  {
    image: sportsDayRelayImg,
    fallback: playImg,
    title: "Annual Sports Day Relay Race",
    description: "Building athleticism, team coordination, and competitive spirit in annual sports track events.",
    tag: "Sports Day"
  },
  {
    image: taekwondoClassImg,
    fallback: playImg,
    title: "Taekwondo & Physical Martial Arts",
    description: "Fostering physical discipline, self-defense skills, and mental focus through Taekwondo training.",
    tag: "Taekwondo & Fitness"
  },
  {
    image: tableTennisTournamentImg,
    fallback: labImg,
    title: "U-14 Table Tennis Champions 2025",
    description: "Proud achievements in the Bagmati Province Selection Match for U-14 School Games Table Tennis.",
    tag: "Sports Achievement"
  }
];

export default function Hero({ onExplorePrograms, onApplyNow, onViewNotices, lastNoticeTitle, galleryItems }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // If user uploaded real photos in AdminPortal, prioritize them in the slideshow
  const activeMoments = (galleryItems && galleryItems.length > 0)
    ? galleryItems.map(item => ({
        image: item.image,
        fallback: learningImg,
        title: item.title,
        description: item.description,
        tag: item.category || "Campus Moment"
      }))
    : DEFAULT_CAMPUS_MOMENTS;

  // Auto-play the gallery slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeMoments.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [activeMoments.length]);

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % activeMoments.length);
  };

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + activeMoments.length) % activeMoments.length);
  };

  return (
    <section className="relative overflow-hidden bg-transparent text-slate-800 lg:min-h-[88vh] flex flex-col justify-center py-8 sm:py-14 lg:py-20 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
      {/* Background Ambience Glares */}
      <div className="absolute top-[-10%] left-[-10%] w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full bg-indigo-200/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full bg-pink-200/20 blur-[130px] pointer-events-none" />

      <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 xl:gap-20 2xl:gap-24 items-center">
        
        {/* Text Messaging Column with High-Contrast Container for 100% Readability */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left bg-white/95 backdrop-blur-md p-5 sm:p-8 md:p-10 rounded-[24px] sm:rounded-[32px] border border-indigo-100 shadow-xl shadow-indigo-950/5">
          
          {/* Announcement Alert Capsule */}
          {lastNoticeTitle && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={onViewNotices}
              className="flex sm:inline-flex items-center space-x-2 bg-white hover:bg-indigo-50/50 border border-indigo-100 p-1.5 pr-3 sm:p-2 sm:pr-5 rounded-full text-xs cursor-pointer shadow-sm transition-all w-full sm:w-auto max-w-full"
            >
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black px-2.5 sm:px-3 py-1 rounded-full text-[10px] uppercase tracking-wider shrink-0">
                Latest Notice
              </span>
              <span className="text-slate-600 font-semibold truncate flex-1 min-w-0 sm:max-w-md">
                {lastNoticeTitle}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            </motion.div>
          )}

          {/* Heading */}
          <div className="space-y-3.5 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] sm:text-xs font-mono font-extrabold uppercase tracking-wider sm:tracking-widest text-indigo-600 bg-indigo-50 px-2.5 sm:px-3 py-1.5 rounded-lg inline-block border border-indigo-100">
                🏫 Shristi Academy Secondary School
              </span>
              <span className="text-[11px] sm:text-xs font-mono font-extrabold uppercase tracking-wider sm:tracking-widest text-amber-800 bg-amber-100 px-2.5 sm:px-3 py-1.5 rounded-lg inline-flex items-center gap-1 border border-amber-300 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                Category 'A' Certified
              </span>
            </div>
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight leading-[1.1] sm:leading-[1.06] text-slate-900">
              Where Young Minds{" "}
              <br className="hidden sm:inline" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
                Thrive & Excel.
              </span>
            </h1>
            <p className="text-indigo-700 text-base sm:text-lg lg:text-xl font-black italic border-l-4 border-pink-500 pl-3.5 sm:pl-4 py-1 bg-pink-50/30 rounded-r-lg max-w-lg">
              "I Care, So I Teach" — Our School Motto
            </p>
            <p className="text-slate-700 text-base sm:text-lg lg:text-xl font-bold leading-relaxed max-w-2xl">
              Welcoming students in Mid-Baneshwor, Kathmandu from Kindergarten to Class 10 (SEE). We offer a safe, caring, and friendly school environment with quality education and supportive teachers.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
            <button
              type="button"
              onClick={onApplyNow}
              className="w-full sm:w-auto min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-pink-400 via-pink-300 to-pink-500 hover:from-pink-500 hover:to-pink-600 active:scale-95 text-slate-950 font-black rounded-2xl shadow-xl shadow-pink-200/60 flex items-center justify-center space-x-2.5 cursor-pointer transition-all duration-200 border-b-4 border-pink-600"
            >
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-slate-950 shrink-0" />
              <span className="text-sm sm:text-base tracking-tight">Apply for Admission</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onExplorePrograms}
              className="w-full sm:w-auto min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 bg-white hover:bg-indigo-50 active:scale-95 text-indigo-700 font-black rounded-2xl border-2 border-indigo-500 flex items-center justify-center space-x-2 cursor-pointer shadow-md transition-all duration-200"
            >
              <span className="text-sm sm:text-base">Explore Our Classes</span>
            </button>
          </div>

          {/* Location & Grade Badges */}
          <div className="pt-2 sm:pt-4 flex flex-wrap gap-2 items-center text-slate-600 text-xs sm:text-sm font-mono font-black">
            <span className="flex items-center text-indigo-700 bg-indigo-100/65 px-3 py-1.5 rounded-full border border-indigo-200 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500 mr-2 animate-ping shrink-0" />
              Admissions Open for Batch 2083 BS
            </span>
            <span className="text-slate-700 font-bold bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
              Kindergarten to Class 10 (SEE)
            </span>
          </div>

        </div>

        {/* Visual Right Showcase Column */}
        <div className="lg:col-span-6 relative">
          <div className="relative mx-auto max-w-[540px] lg:max-w-none">
            
            {/* Visual Backframe Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-400/25 via-purple-400/20 to-pink-400/25 rounded-[36px] blur-3xl transform rotate-3 pointer-events-none" />

            {/* Floating Outer Badges (Desktop only — avoids covering slideshow on mobile) */}
            <div className="hidden xl:flex absolute -left-8 top-16 bg-white/95 border-2 border-indigo-500 p-3 rounded-2xl shadow-xl z-20 items-center space-x-2 animate-bounce select-none" style={{ animationDuration: "3s" }}>
              <span className="text-xl">📚</span>
              <div className="text-left leading-none">
                <span className="text-[10px] text-slate-500 font-mono font-black block">CURRICULUM</span>
                <span className="text-xs font-black text-indigo-950">Govt. Approved</span>
              </div>
            </div>

            <div className="hidden xl:flex absolute -right-6 top-1/3 bg-white/95 border-2 border-pink-500 p-3 rounded-2xl shadow-xl z-20 items-center space-x-2 animate-pulse select-none" style={{ animationDuration: "2.5s" }}>
              <span className="text-xl">🚌</span>
              <div className="text-left leading-none">
                <span className="text-[10px] text-slate-500 font-mono font-black block">SCHOOL BUS</span>
                <span className="text-xs font-black text-pink-950">Safe Transport</span>
              </div>
            </div>

            <div className="hidden xl:flex absolute -left-6 bottom-32 bg-white/95 border-2 border-purple-500 p-3 rounded-2xl shadow-xl z-20 items-center space-x-2 animate-bounce select-none" style={{ animationDuration: "4.5s" }}>
              <span className="text-xl">🍲</span>
              <div className="text-left leading-none">
                <span className="text-[10px] text-slate-500 font-mono font-black block">NUTRITION</span>
                <span className="text-xs font-black text-purple-950">Healthy Lunch</span>
              </div>
            </div>

            {/* Premium Card Container */}
            <div className="relative bg-white/92 backdrop-blur-md border-2 border-indigo-100 p-4 sm:p-6 md:p-8 rounded-[24px] sm:rounded-[32px] shadow-2xl shadow-indigo-100/80">
              
              <div className="flex justify-between items-center mb-4 sm:mb-5 gap-2">
                <div className="flex space-x-1.5 sm:space-x-2 items-center">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-pink-500" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-indigo-500" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-purple-500" />
                </div>
                <div className="flex items-center space-x-1.5 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-xl text-[10px] font-mono font-black uppercase tracking-wider border border-indigo-100">
                  <Sparkles className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                  <span>Campus Life In Action</span>
                </div>
              </div>

              {/* Dynamic Slideshow Showcase Card */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border-2 border-indigo-200 shadow-inner group/gallery mb-4 sm:mb-6">
                
                {/* Active Image with transition */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeMoments[currentSlide % activeMoments.length].image}
                      alt={activeMoments[currentSlide % activeMoments.length].title}
                      className="w-full h-full object-cover select-none"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = activeMoments[currentSlide % activeMoments.length].fallback;
                      }}
                    />
                    
                    {/* Shadow overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Floating Tag */}
                <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-white/95 backdrop-blur-sm shadow-md text-indigo-700 font-mono text-[10px] font-black uppercase tracking-wider py-1 px-2.5 sm:py-1.5 sm:px-3 rounded-xl select-none border border-indigo-100 max-w-[75%] truncate">
                  {activeMoments[currentSlide % activeMoments.length].tag}
                </div>

                {/* Touch-Accessible Navigation Controls (Always visible on mobile/tablet, hover on large screens) */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="absolute left-2 sm:left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white shadow-md text-slate-800 flex items-center justify-center opacity-90 lg:opacity-0 lg:group-hover/gallery:opacity-100 transition-opacity focus:outline-none cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white shadow-md text-slate-800 flex items-center justify-center opacity-90 lg:opacity-0 lg:group-hover/gallery:opacity-100 transition-opacity focus:outline-none cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Bottom Overlay Info Text */}
                <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 pr-16 text-left pointer-events-none select-none">
                  <h4 className="text-white font-extrabold text-xs sm:text-sm font-display tracking-tight leading-tight truncate">
                    {activeMoments[currentSlide % activeMoments.length].title}
                  </h4>
                  <p className="text-slate-200 text-[10px] sm:text-[11px] font-medium opacity-90 truncate mt-0.5">
                    {activeMoments[currentSlide % activeMoments.length].description}
                  </p>
                </div>

                {/* Image Indicator Dots */}
                <div className="absolute right-3 bottom-3.5 flex items-center space-x-1 z-10">
                  {activeMoments.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentSlide(idx);
                      }}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        currentSlide === idx ? "w-4 bg-pink-500" : "w-1.5 bg-white/60 hover:bg-white"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

              </div>

              {/* Compact Facility Chips on Mobile/Tablet (Replaces floating badges cleanly on < xl) */}
              <div className="grid grid-cols-3 gap-2 mb-4 xl:hidden">
                <div className="bg-indigo-50/80 border border-indigo-100 p-2 rounded-xl text-center">
                  <span className="text-base block leading-none">📚</span>
                  <span className="text-[10px] font-black text-indigo-950 block mt-1 leading-tight">Govt. Approved</span>
                </div>
                <div className="bg-pink-50/80 border border-pink-100 p-2 rounded-xl text-center">
                  <span className="text-base block leading-none">🚌</span>
                  <span className="text-[10px] font-black text-pink-950 block mt-1 leading-tight">Safe School Bus</span>
                </div>
                <div className="bg-purple-50/80 border border-purple-100 p-2 rounded-xl text-center">
                  <span className="text-base block leading-none">🍲</span>
                  <span className="text-[10px] font-black text-purple-950 block mt-1 leading-tight">Healthy Lunch</span>
                </div>
              </div>

              {/* Showcase School Highlights */}
              <div className="space-y-3 sm:space-y-4">
                
                <div className="bg-indigo-50/60 p-3.5 sm:p-4 border border-indigo-100 rounded-2xl flex items-center space-x-3 shadow-sm">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 text-indigo-700 bg-white border border-indigo-200 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="text-left min-w-0">
                    <h3 className="font-black text-sm text-indigo-950">Kindergarten to Grade 10</h3>
                    <p className="text-xs text-slate-600 font-bold">Complete care and quality education for all ages</p>
                  </div>
                </div>

                <div className="bg-purple-50/60 p-3.5 sm:p-4 border border-purple-100 rounded-2xl flex items-center space-x-3 shadow-sm">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 text-purple-700 bg-white border border-purple-200 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="text-left min-w-0">
                    <h3 className="font-black text-sm text-purple-950">Modern Classrooms & Tech Labs</h3>
                    <p className="text-xs text-slate-600 font-bold">Smart boards, computers, and science labs</p>
                  </div>
                </div>

                {/* Academic certified progress bar */}
                <div className="pt-1">
                  <div className="flex justify-between text-[11px] text-slate-600 mb-1.5 font-mono font-black">
                    <span>Academic Quality Rating</span>
                    <span className="text-indigo-700 font-black">Top Grade A Standard</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 sm:h-3 rounded-full overflow-hidden border border-slate-200/50">
                    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full w-[96%]" />
                  </div>
                </div>

                {/* Government accreditation badge */}
                <div className="p-3.5 sm:p-4 bg-pink-50 border border-pink-100 rounded-xl flex items-start space-x-2.5 text-left shadow-sm">
                  <AlertCircle className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-700 leading-relaxed font-bold">
                    Official Category 'A' School approved by Nepal's National Examinations Board (NEB), recognized for academic excellence and student success.
                  </p>
                </div>

              </div>
              
            </div>

            {/* Decorative tag positioned cleanly without colliding on mobile */}
            <div className="mt-3 flex justify-center sm:block sm:mt-0 sm:absolute sm:-bottom-4 sm:right-4">
              <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-mono text-[10px] font-black uppercase tracking-widest py-2 px-5 rounded-full shadow-lg inline-block">
                #QualityEducationNepal
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
