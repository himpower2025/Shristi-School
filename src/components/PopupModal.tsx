import { useState, useEffect } from "react";
import { X, Calendar, MapPin, Sparkles, Download, FileText, ArrowRight, BellRing } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PopupNoticeConfig } from "../types";
import SchoolLogo from "./SchoolLogo";

interface PopupModalProps {
  config: PopupNoticeConfig;
  isOpen: boolean;
  onClose: () => void;
  onDontShowToday?: () => void;
  onActionClick?: (link: string) => void;
  isPreviewMode?: boolean;
}

export default function PopupModal({
  config,
  isOpen,
  onClose,
  onDontShowToday,
  onActionClick,
  isPreviewMode = false,
}: PopupModalProps) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleCloseClick = () => {
    if (dontShowAgain && onDontShowToday) {
      onDontShowToday();
    }
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseClick();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, dontShowAgain]);

  if (!isOpen) return null;

  const handleCtaAction = () => {
    if (dontShowAgain && onDontShowToday) {
      onDontShowToday();
    }
    onClose();
    if (config.ctaLink && onActionClick) {
      onActionClick(config.ctaLink);
    }
  };

  return (
    <AnimatePresence>
      <div
        onClick={handleCloseClick}
        role="dialog"
        aria-modal="true"
        aria-label={config.title || "School Announcement"}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-5 bg-slate-950/70 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 24 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[88dvh] sm:max-h-[90dvh] flex flex-col bg-white border border-indigo-100 rounded-[24px] sm:rounded-[32px] shadow-2xl overflow-hidden text-slate-900"
        >
          {/* Admin Preview Header Tag */}
          {isPreviewMode && (
            <div className="bg-amber-500 text-slate-950 text-center text-[11px] font-bold py-1.5 px-3 uppercase tracking-wider flex items-center justify-center space-x-1 shrink-0">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">LIVE ADMIN PREVIEW MODE • VISITOR VIEW</span>
            </div>
          )}

          {/* Top Decorative Accent Line */}
          <div className="h-1.5 sm:h-2 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 w-full shrink-0" />

          {/* Pinned Header Bar with Large Touch-Friendly Close Button */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:p-5 border-b border-indigo-50/80 bg-gradient-to-r from-indigo-50/40 via-white to-purple-50/30 shrink-0">
            <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
              <div className="p-1.5 sm:p-2 bg-indigo-100/80 rounded-xl sm:rounded-2xl text-indigo-700 border border-indigo-200/60 shadow-sm shrink-0">
                <SchoolLogo className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div className="min-w-0 text-left">
                <span className="text-[10px] font-bold uppercase text-indigo-600 tracking-wider block truncate">
                  Shristi Academy • Notice
                </span>
                <span className="inline-block bg-pink-100 text-pink-700 border border-pink-200/80 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide mt-0.5 truncate max-w-full">
                  {config.badge || "SPECIAL ANNOUNCEMENT"}
                </span>
              </div>
            </div>

            {/* Large Easy-Tap Close Button (>= 44px) */}
            <button
              type="button"
              onClick={handleCloseClick}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 active:scale-95 rounded-full transition-all cursor-pointer shrink-0"
              aria-label="Close popup and return to website"
              title="Close Popup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Modal Body */}
          <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-4 sm:space-y-5 text-left">
            {/* OPTION 1: Poster Image / PDF Document Display */}
            {config.type === "image" ? (
              <div className="space-y-4">
                {config.mediaUrl ? (
                  config.mediaType === "pdf" ? (
                    <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 sm:p-6 text-center space-y-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-700">
                        <FileText className="w-7 h-7 sm:w-8 sm:h-8" />
                      </div>
                      <div>
                        <h4 className="font-display font-black text-base sm:text-lg text-slate-900">
                          {config.title || "Official Document / PDF Announcement"}
                        </h4>
                        <p className="text-xs text-slate-500 font-medium mt-1 break-all">
                          {config.fileName || "Official_School_Document.pdf"}
                        </p>
                      </div>
                      <a
                        href={config.mediaUrl}
                        download={config.fileName || "Shristi_Academy_Document.pdf"}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-3 min-h-[44px] rounded-xl shadow-md transition-all w-full sm:w-auto"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download & View PDF Document</span>
                      </a>
                    </div>
                  ) : (
                    <div className="relative rounded-2xl overflow-hidden border border-indigo-100 bg-slate-900 shadow-inner">
                      <img
                        src={config.mediaUrl}
                        alt={config.title || "Official School Poster"}
                        className="w-full max-h-[38dvh] sm:max-h-[48vh] object-contain mx-auto rounded-xl"
                      />
                      <div className="p-2 sm:p-0 sm:absolute sm:bottom-3 sm:right-3 flex justify-end bg-slate-900/90 sm:bg-transparent">
                        <a
                          href={config.mediaUrl}
                          download="Shristi_Academy_Poster.jpg"
                          className="bg-slate-800/90 hover:bg-slate-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl backdrop-blur-md border border-white/20 flex items-center space-x-1.5 shadow-lg min-h-[36px]"
                        >
                          <Download className="w-3.5 h-3.5 text-pink-300" />
                          <span>Save Poster</span>
                        </a>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <p className="text-xs font-bold">No poster or PDF image uploaded yet by admin.</p>
                  </div>
                )}

                {config.title && (
                  <h3 className="font-display font-black text-lg sm:text-2xl text-slate-900 tracking-tight leading-snug">
                    {config.title}
                  </h3>
                )}
                {config.content && (
                  <p className="text-slate-700 text-sm font-medium leading-relaxed whitespace-pre-wrap">
                    {config.content}
                  </p>
                )}
              </div>
            ) : (
              /* OPTION 2: Structured Shristi Aesthetic Notice */
              <div className="space-y-4 sm:space-y-5">
                <div className="space-y-1.5">
                  <h3 className="font-display font-black text-xl sm:text-3xl text-slate-900 tracking-tight leading-tight">
                    {config.title || "Important School Event & Announcement"}
                  </h3>
                </div>

                {/* Event Time & Location Badges */}
                {(config.eventTime || config.eventLocation) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    {config.eventTime && (
                      <div className="flex items-start space-x-3 bg-indigo-50/70 border border-indigo-100 p-3 rounded-2xl">
                        <div className="p-2 bg-indigo-600 text-white rounded-xl shrink-0 mt-0.5">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block">
                            Date & Schedule
                          </span>
                          <span className="text-xs font-bold text-slate-800 leading-snug block mt-0.5 break-words">
                            {config.eventTime}
                          </span>
                        </div>
                      </div>
                    )}

                    {config.eventLocation && (
                      <div className="flex items-start space-x-3 bg-purple-50/70 border border-purple-100 p-3 rounded-2xl">
                        <div className="p-2 bg-purple-600 text-white rounded-xl shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">
                            Venue / Location
                          </span>
                          <span className="text-xs font-bold text-slate-800 leading-snug block mt-0.5 break-words">
                            {config.eventLocation}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Main Content Body */}
                <div className="bg-[#FAF9F6] border border-indigo-50 p-4 sm:p-5 rounded-2xl text-slate-700 text-sm font-semibold leading-relaxed whitespace-pre-wrap shadow-inner">
                  {config.content || "Please contact administration for complete event schedule details."}
                </div>

                {/* Call To Action Button if Link or Action specified */}
                {config.ctaText && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={handleCtaAction}
                      className="w-full min-h-[48px] flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-black text-sm py-3 px-5 rounded-2xl shadow-lg shadow-indigo-200 active:scale-[0.99] transition-all cursor-pointer"
                    >
                      <BellRing className="w-4 h-4 text-pink-200 shrink-0" />
                      <span>{config.ctaText}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sticky Modal Footer Controls — Always Reachable Without Scrolling */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 bg-slate-50 border-t border-slate-200 text-xs shrink-0">
            {/* Don't show again today option */}
            <label className="flex items-center space-x-2.5 text-slate-700 font-bold cursor-pointer select-none min-h-[36px]">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer shrink-0"
              />
              <span className="text-xs">Don't show again today</span>
            </label>

            {/* Unmistakable Thumb-Friendly Close Button */}
            <button
              type="button"
              onClick={handleCloseClick}
              className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 text-sm shadow-sm"
            >
              <X className="w-4 h-4" />
              <span>Close & View Website</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
