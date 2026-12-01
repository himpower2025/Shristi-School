import { useState, useEffect } from "react";
import { 
  Megaphone, Calendar, User, Search, Pin, 
  ExternalLink, Eye, Users, Sparkles, Filter, X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Notice, NoticeCategory } from "../types";

interface NoticeBoardProps {
  notices: Notice[];
  onOpenAdminMode: () => void;
  isAdminMode: boolean;
}

export default function NoticeBoard({ notices, onOpenAdminMode }: NoticeBoardProps) {
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [filterCategory, setFilterCategory] = useState<NoticeCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!selectedNotice) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedNotice(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedNotice]);

  const categories: (NoticeCategory | "All")[] = ["All", "Academic", "Event", "Exam", "Result", "Holiday"];

  // Filtering Notices based on constraints
  const filteredNotices = notices.filter((notice) => {
    const matchesCategory = filterCategory === "All" || notice.category === filterCategory;
    const matchesSearch = 
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.targetAudience.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Divide into Pinned & Unpinned. Pinned always goes first!
  const sortedNotices = [...filteredNotices].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    // Otherwise chronological descending
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getCategoryTheme = (category: NoticeCategory) => {
    switch (category) {
      case "Academic": return "bg-indigo-50 text-indigo-600 border-indigo-200/50";
      case "Event": return "bg-purple-50 text-purple-600 border-purple-200/50";
      case "Exam": return "bg-amber-50 text-amber-600 border-amber-200/50";
      case "Result": return "bg-pink-50 text-pink-600 border-pink-200/50";
      case "Holiday": return "bg-rose-50 text-rose-600 border-rose-200/50";
      default: return "bg-slate-50 text-slate-600 border-slate-200";
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 bg-transparent" id="notice-board">
      <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto space-y-8 sm:space-y-12">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 bg-white/75 backdrop-blur-xs p-5 sm:p-6 rounded-[24px] sm:rounded-3xl border border-indigo-100/70 shadow-xs">
          <div className="text-left space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full inline-block">
              Notice Board
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
              Announcements & Notices Center
            </h2>
            <p className="text-slate-600 font-medium text-xs sm:text-sm max-w-xl leading-normal">
              Browse public directives, terminal exam schedules, student results, and cultural calendars published directly by Shristi Academy school administration.
            </p>
          </div>
          
          {/* Quick CMS Access Widget banner */}
          <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-950 text-white p-4 sm:p-5 rounded-[20px] sm:rounded-[24px] shadow-lg border border-indigo-800/40 flex items-center space-x-3.5 sm:space-x-4 w-full md:w-auto md:max-w-sm shrink-0">
            <div className="p-2.5 bg-white/10 text-pink-300 rounded-2xl shadow-inner shrink-0">
              <Megaphone className="w-5 h-5 animate-pulse text-pink-300" />
            </div>
            <div className="text-left">
              <p className="text-xs font-black text-white leading-normal">CMS Staff Entry Point</p>
              <button 
                type="button"
                onClick={onOpenAdminMode}
                className="text-xs text-pink-300 font-bold flex items-center hover:underline cursor-pointer tracking-wider py-1"
              >
                <span>Access Creator Panel</span>
                <ExternalLink className="w-3 h-3 ml-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4 bg-[#FAF9F6] p-3.5 sm:p-4 rounded-[24px] sm:rounded-3xl border border-indigo-100/70 font-sans shadow-sm">
          
          {/* Search bar */}
          <div className="relative flex-1 lg:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search announcements, audience, titles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 sm:py-3 min-h-[44px] bg-white text-sm sm:text-xs text-slate-800 rounded-xl border border-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-bold shadow-inner"
            />
          </div>

          {/* Filtering buttons list */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 lg:flex-wrap">
            <div className="hidden md:flex items-center space-x-1.5 text-slate-400 mr-1.5 text-xs font-mono font-bold shrink-0">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span>Category:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCategory(cat)}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-bold cursor-pointer transition-all shrink-0 ${
                  filterCategory === cat
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-extrabold shadow-md shadow-indigo-100"
                    : "bg-white text-slate-600 hover:text-indigo-600 border border-indigo-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Grid of notice cards */}
        {sortedNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            <AnimatePresence mode="popLayout">
              {sortedNotices.map((notice, index) => {
                const categoryClass = getCategoryTheme(notice.category);
                return (
                  <motion.div
                    key={notice.id}
                    layoutId={`notice-card-${notice.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2, delay: index * 0.04 }}
                    onClick={() => setSelectedNotice(notice)}
                    className={`bg-white border rounded-[24px] sm:rounded-[32px] p-5 sm:p-6 flex flex-col justify-between shadow-xl shadow-indigo-100/10 cursor-pointer hover:shadow-2xl hover:border-indigo-200 transition-all group ${
                      notice.pinned 
                        ? "border-pink-200 bg-pink-50/10 ring-1 ring-pink-500/10" 
                        : "border-indigo-100/70"
                    }`}
                  >
                    <div className="space-y-3.5 sm:space-y-4">
                      {/* Meta information row */}
                      <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2.5 py-1 text-[10px] font-extrabold font-mono tracking-wider rounded-lg border uppercase ${categoryClass}`}>
                            {notice.category}
                          </span>
                          
                          <span className="flex items-center text-[10px] text-slate-500 font-mono font-bold">
                            <Users className="w-3.5 h-3.5 mr-1 text-slate-400 shrink-0" />
                            {notice.targetAudience}
                          </span>
                        </div>

                        {notice.pinned && (
                          <span className="flex items-center text-[11px] font-black text-pink-600 font-mono tracking-wide shrink-0">
                            <Pin className="w-3.5 h-3.5 text-pink-500 mr-1 rotate-45 fill-pink-500" />
                            PINNED
                          </span>
                        )}
                      </div>

                      {/* Main Title */}
                      <h3 className="font-display font-black text-base sm:text-lg text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors leading-[1.3]">
                        {notice.title}
                      </h3>

                      {/* Short snippet */}
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold line-clamp-3">
                        {notice.content}
                      </p>
                    </div>

                    {/* Bottom Metadata row */}
                    <div className="mt-5 pt-4 border-t border-indigo-100/60 flex items-center justify-between text-[11px] text-slate-400 font-mono font-semibold">
                      <div className="flex items-center space-x-1 text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{notice.date}</span>
                      </div>
                      
                      <span className="text-indigo-600 group-hover:text-indigo-500 flex items-center font-extrabold text-[11px]">
                        <Eye className="w-3.5 h-3.5 mr-1" />
                        <span>Read Notice</span>
                      </span>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-[#FAF9F6] border border-dashed border-indigo-100 text-center py-12 sm:py-16 px-4 rounded-3xl max-w-lg mx-auto shadow-sm">
            <Megaphone className="w-10 h-10 text-slate-300 mx-auto mb-4" />
            <h3 className="font-bold text-sm text-slate-700">No Announcements Found</h3>
            <p className="text-xs text-slate-400 mt-1">
              There are no notices matching your choice of category or search text criteria. Try broadening your keywords.
            </p>
          </div>
        )}

      </div>

      {/* Notice Detail MODAL Popup overlay */}
      <AnimatePresence>
        {selectedNotice && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4">
            
            {/* Backdrop layer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNotice(null)}
              className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
            />

            {/* Modal Body card */}
            <motion.div
              layoutId={`notice-card-${selectedNotice.id}`}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white text-left max-w-2xl w-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl border border-indigo-100 z-10 max-h-[88dvh] flex flex-col"
            >
              
              {/* Sticky Top Header */}
              <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3 sm:py-4 bg-slate-50 border-b border-indigo-100 shrink-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className={`px-2.5 py-1 text-[10px] font-extrabold font-mono tracking-wider rounded-lg border uppercase ${getCategoryTheme(selectedNotice.category)}`}>
                    {selectedNotice.category}
                  </span>
                  
                  <span className="flex items-center text-[10px] text-slate-500 font-mono bg-white px-2 py-1 rounded-md border border-slate-200 font-bold">
                    <Users className="w-3 h-3 mr-1 shrink-0" />
                    <span className="truncate max-w-[140px] sm:max-w-none">{selectedNotice.targetAudience}</span>
                  </span>

                  {selectedNotice.pinned && (
                    <span className="flex items-center text-[10px] font-black text-pink-600 font-mono bg-pink-50 px-2 py-1 rounded-md border border-pink-100">
                      <Pin className="w-3 h-3 text-pink-500 mr-1 fill-pink-500 rotate-45" />
                      PINNED
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  aria-label="Close announcement"
                  className="min-w-[44px] min-h-[44px] -mr-1 text-slate-600 hover:text-indigo-700 bg-white hover:bg-indigo-50 border border-slate-200 rounded-full flex items-center justify-center cursor-pointer transition-colors shrink-0 shadow-xs"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-4 sm:p-6 md:p-8 space-y-5 overflow-y-auto flex-1">
                {/* Title heading */}
                <div className="space-y-2">
                  <h3 className="font-display font-black text-lg sm:text-xl md:text-2xl text-slate-900 tracking-tight leading-tight">
                    {selectedNotice.title}
                  </h3>

                  {/* Author and Date metadata */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 font-mono font-bold">
                    <div className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>By: <strong className="text-slate-700">{selectedNotice.author}</strong></span>
                    </div>
                    <span className="hidden sm:inline">•</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>Date: <strong className="text-slate-700">{selectedNotice.date}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="h-[1px] bg-indigo-50" />

                {/* Core Notice Content text */}
                <div className="space-y-4">
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold whitespace-pre-wrap">
                    {selectedNotice.content}
                  </p>
                </div>

                {/* Stamp of Authentic Seal */}
                <div className="bg-indigo-50/40 p-3.5 sm:p-4 border border-indigo-100 rounded-2xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 font-sans">
                  <div className="space-y-1 text-left">
                    <h4 className="text-xs font-black text-indigo-800 flex items-center">
                      <Sparkles className="w-3.5 h-3.5 mr-1.5 text-indigo-600 fill-indigo-200" />
                      Certified Public Release
                    </h4>
                    <p className="text-[10px] text-slate-500 font-bold">
                      Mid-Baneshwor, Kathmandu Academic Affairs Stamp: 025/2083
                    </p>
                  </div>
                  <div className="shrink-0">
                    <div className="border border-dashed border-indigo-400 text-indigo-600 font-mono font-bold text-[9px] uppercase tracking-wider py-1 px-2.5 rounded transform sm:rotate-[-4deg]">
                      AUTHENTIC RELEASE
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky Thumb-Friendly Footer */}
              <div className="px-4 sm:px-6 py-3 sm:py-4 bg-slate-50 border-t border-indigo-100 flex items-center justify-between gap-3 shrink-0">
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  Tap outside or press ESC to return to website
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs font-sans cursor-pointer transition-colors shadow-md shadow-indigo-100"
                >
                  Close Announcement
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
