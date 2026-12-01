import React, { useState, useEffect } from "react";
import { 
  Calendar, Clock, MapPin, X, ExternalLink, 
  FileText, CheckCircle2, ChevronRight, Download
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SchoolEvent } from "../types";

interface CalendarPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: SchoolEvent[];
  calendarPoster: string | null;
  onOpenLiveWebsite?: () => void;
}

export default function CalendarPreviewModal({
  isOpen,
  onClose,
  events,
  calendarPoster,
  onOpenLiveWebsite,
}: CalendarPreviewModalProps) {
  const [activeTab, setActiveTab] = useState<"events" | "poster">("events");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = ["All", "Academic", "Sports", "Excursion", "Ceremony"];
  const filteredEvents = events.filter(
    (evt) => categoryFilter === "All" || evt.type === categoryFilter
  );

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Live Calendar Website Preview"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-5 bg-slate-950/75 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-4xl max-h-[90dvh] rounded-[24px] sm:rounded-[32px] shadow-2xl border border-indigo-100 flex flex-col overflow-hidden text-left"
        >
          {/* Header */}
          <div className="px-4 py-3.5 sm:px-6 sm:py-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between gap-3 shrink-0 border-b border-indigo-900/50">
            <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-indigo-600/40 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
                <Calendar className="w-5 h-5 text-indigo-300" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display font-black text-base sm:text-lg text-white truncate">
                    Live Calendar Preview
                  </h3>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold rounded-full shrink-0">
                    ● Live
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium truncate">
                  Exact view shown to parents and students on the website.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              {onOpenLiveWebsite && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLiveWebsite();
                  }}
                  className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-sm cursor-pointer min-h-[40px]"
                  title="View full interactive calendar on website"
                >
                  <span>Open Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5 text-indigo-200" />
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
                aria-label="Close calendar preview"
                title="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Subheader Navigation / Tabs */}
          <div className="px-4 py-3 sm:px-6 bg-slate-50 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
            <div className="flex items-center space-x-1.5 bg-slate-200/70 p-1 rounded-xl w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setActiveTab("events")}
                className={`flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "events"
                    ? "bg-white text-indigo-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                📅 Events ({events.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("poster")}
                className={`flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "poster"
                    ? "bg-white text-indigo-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                📄 Poster {calendarPoster ? "✓" : ""}
              </button>
            </div>

            {activeTab === "events" && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                <span className="text-[11px] font-mono font-bold text-slate-400 mr-1 uppercase shrink-0">Filter:</span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer shrink-0 ${
                      categoryFilter === cat
                        ? "bg-indigo-600 text-white shadow-2xs"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
            {activeTab === "events" ? (
              <div>
                {filteredEvents.length === 0 ? (
                  <div className="p-8 sm:p-12 text-center bg-slate-50 border border-dashed border-slate-200 rounded-3xl space-y-2">
                    <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
                    <p className="font-bold text-sm text-slate-700">No scheduled events found</p>
                    <p className="text-xs text-slate-400">
                      {categoryFilter !== "All"
                        ? `No events currently match the "${categoryFilter}" filter.`
                        : "You can add new exams, vacations, and sports events in the Academic Calendar tab."}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    {filteredEvents.map((evt) => (
                      <div
                        key={evt.id}
                        className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all space-y-3 group"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-black uppercase tracking-wider ${
                              evt.type === "Sports"
                                ? "bg-amber-100 text-amber-800 border border-amber-200"
                                : evt.type === "Excursion"
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                                : evt.type === "Ceremony"
                                ? "bg-purple-100 text-purple-800 border border-purple-200"
                                : "bg-indigo-100 text-indigo-800 border border-indigo-200"
                            }`}
                          >
                            {evt.type}
                          </span>

                          <div className="text-right">
                            <span className="text-xs font-mono font-black text-slate-800 block">
                              {evt.endDate ? `${evt.date} ~ ${evt.endDate}` : evt.date}
                            </span>
                            {evt.endDate && (
                              <span className="text-[9px] font-mono font-bold text-amber-600 block">
                                Multi-day Vacation / Exam
                              </span>
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {evt.title}
                          </h4>
                          {evt.description && (
                            <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed line-clamp-2">
                              {evt.description}
                            </p>
                          )}
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-medium">
                          {evt.time && (
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                              <span>{evt.time}</span>
                            </span>
                          )}
                          {evt.location && (
                            <span className="flex items-center space-x-1">
                              <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              <span>{evt.location}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {calendarPoster ? (
                  <div className="space-y-3">
                    <div className="bg-slate-900/5 p-3 rounded-2xl border border-slate-200 flex items-center justify-center">
                      <img
                        src={calendarPoster}
                        alt="Official Printed School Calendar Poster"
                        className="max-h-[50dvh] object-contain rounded-xl shadow-lg border border-slate-300"
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <div className="flex items-center space-x-2 text-xs text-emerald-800 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>This official poster is currently published on the school website.</span>
                      </div>
                      <a
                        href={calendarPoster}
                        download="Shristi_Academy_Academic_Calendar_2083.jpg"
                        className="min-h-[40px] px-4 py-2 bg-white text-slate-800 border border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-2xs shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Poster</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 sm:p-12 text-center bg-slate-50 border border-dashed border-slate-200 rounded-3xl space-y-2">
                    <FileText className="w-10 h-10 text-slate-300 mx-auto" />
                    <p className="font-bold text-sm text-slate-700">No Calendar Poster Uploaded</p>
                    <p className="text-xs text-slate-400">
                      Upload your official school calendar poster image or PDF in the Academic Calendar tab.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sticky Footer Bar */}
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-slate-50 border-t border-slate-200/80 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5 shrink-0">
            <p className="hidden md:flex text-xs text-slate-500 font-medium items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Updates in the Admin Portal synchronize immediately.</span>
            </p>

            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto sm:ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-slate-900 sm:bg-white hover:bg-slate-800 sm:hover:bg-slate-100 border border-slate-900 sm:border-slate-200 text-white sm:text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Close Preview
              </button>

              {onOpenLiveWebsite && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLiveWebsite();
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-sm"
                >
                  <span>Go to Live Website Calendar</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
