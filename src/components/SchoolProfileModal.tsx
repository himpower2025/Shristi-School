import { useState, useEffect } from "react";
import { 
  X, Download, FileText, ZoomIn, ZoomOut, Maximize2, Minimize2, 
  Sparkles, CheckCircle2, Shield, Calendar, Award, BookOpen, MapPin, Phone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SchoolProfileConfig } from "../types";
import SchoolLogo from "./SchoolLogo";

interface SchoolProfileModalProps {
  config: SchoolProfileConfig;
  isOpen: boolean;
  onClose: () => void;
  isAdminPreview?: boolean;
}

export default function SchoolProfileModal({
  config,
  isOpen,
  onClose,
  isAdminPreview = false,
}: SchoolProfileModalProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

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

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 20, 180));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 20, 60));
  const handleResetZoom = () => setZoomLevel(100);

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={config.title || "School Profile"}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full bg-white border border-indigo-100 rounded-[24px] sm:rounded-[32px] shadow-2xl overflow-hidden flex flex-col text-slate-900 transition-all duration-300 ${
            isFullscreen ? "h-[96dvh] max-w-[98vw]" : "h-[90dvh] max-w-5xl"
          }`}
        >
          {/* Admin Preview Header Tag */}
          {isAdminPreview && (
            <div className="bg-amber-500 text-slate-950 text-center text-[11px] font-bold py-1.5 px-3 uppercase tracking-wider flex items-center justify-center space-x-1 shrink-0">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">ADMIN PREVIEW MODE • OFFICIAL SCHOOL PROFILE</span>
            </div>
          )}

          {/* Top Gradient Accent Line */}
          <div className="h-1.5 sm:h-2 bg-gradient-to-r from-indigo-600 via-pink-500 to-purple-600 w-full shrink-0" />

          {/* Modal Toolbar Header */}
          <div className="px-4 py-3 sm:p-4 sm:px-6 bg-gradient-to-r from-indigo-50/50 via-white to-purple-50/40 border-b border-indigo-100 flex items-center justify-between gap-2.5 shrink-0">
            {/* Title & File Meta */}
            <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
              <div className="p-2 sm:p-2.5 bg-indigo-600 text-white rounded-xl sm:rounded-2xl shadow-md shadow-indigo-100 shrink-0">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-left min-w-0">
                <div className="flex items-center space-x-2">
                  <h3 className="font-display font-black text-sm sm:text-lg text-slate-900 leading-tight truncate">
                    {config.title || "Shristi Academy • School Profile"}
                  </h3>
                  <span className="hidden sm:inline-block bg-indigo-100 text-indigo-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-200 uppercase tracking-wider shrink-0">
                    OFFICIAL PDF
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 truncate">
                  📄 {config.fileName || "Shristi_Academy_School_Profile_2083.pdf"}
                  {config.fileSize ? ` • ${config.fileSize}` : ""}
                </p>
              </div>
            </div>

            {/* Controls: Zoom, Fullscreen, Download, Close */}
            <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
              {/* Zoom Controls (Desktop) */}
              <div className="hidden md:flex items-center bg-slate-100/80 rounded-xl p-1 border border-slate-200/80 text-xs font-semibold">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-1.5 hover:bg-white text-slate-700 rounded-lg transition-all cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="px-2 py-1 hover:bg-white text-indigo-700 rounded-lg transition-all cursor-pointer font-bold"
                  title="Reset Zoom"
                >
                  {zoomLevel}%
                </button>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-1.5 hover:bg-white text-slate-700 rounded-lg transition-all cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              {/* Toggle Fullscreen */}
              <button
                type="button"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden sm:flex min-w-[40px] min-h-[40px] items-center justify-center text-slate-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-xl border border-slate-200/80 transition-all cursor-pointer"
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Preview"}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Download Copy Button */}
              {config.pdfUrl && (
                <a
                  href={config.pdfUrl}
                  download={config.fileName || "Shristi_Academy_School_Profile.pdf"}
                  className="min-h-[44px] px-3 sm:px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 shadow-sm transition-all"
                  title="Download PDF Copy"
                >
                  <Download className="w-4 h-4 text-pink-300 shrink-0" />
                  <span className="hidden sm:inline">Download</span>
                </a>
              )}

              {/* Close Modal (>= 44px touch target) */}
              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full transition-all cursor-pointer"
                aria-label="Close school profile preview"
                title="Close Window"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Content / In-Browser PDF Preview Viewer */}
          <div className="flex-1 bg-slate-900/95 overflow-auto p-2.5 sm:p-4 relative flex flex-col items-center">
            {config.pdfUrl ? (
              <div className="w-full flex-1 flex flex-col gap-3">
                {/* Mobile quick-download banner because mobile browsers often don't render inline PDF embeds smoothly */}
                <div className="sm:hidden bg-white rounded-2xl p-4 text-center space-y-2.5 shadow-md">
                  <p className="text-xs font-bold text-slate-700">
                    Viewing on a mobile phone? Download or open the PDF directly for the clearest view.
                  </p>
                  <a
                    href={config.pdfUrl}
                    download={config.fileName || "Shristi_Academy_School_Profile.pdf"}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow"
                  >
                    <Download className="w-4 h-4" />
                    <span>Open / Download PDF ({config.fileSize || "PDF"})</span>
                  </a>
                </div>

                <div
                  className="w-full flex-1 min-h-[55dvh] bg-white rounded-2xl overflow-hidden shadow-2xl transition-all duration-200"
                  style={zoomLevel !== 100 ? { transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" } : undefined}
                >
                  <object
                    data={config.pdfUrl}
                    type="application/pdf"
                    className="w-full h-full min-h-[60dvh] sm:min-h-[72vh]"
                  >
                    <iframe
                      src={config.pdfUrl}
                      title="School Profile PDF Preview"
                      className="w-full h-full min-h-[60dvh] sm:min-h-[72vh] border-0"
                    >
                      <div className="p-6 text-center text-slate-700 space-y-4">
                        <p className="text-sm font-medium">Your browser does not support direct PDF embed.</p>
                        <a
                          href={config.pdfUrl}
                          download={config.fileName}
                          className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-xl font-bold text-xs"
                        >
                          Download School Profile PDF
                        </a>
                      </div>
                    </iframe>
                  </object>
                </div>
              </div>
            ) : (
              /* ELEGANT BUILT-IN DIGITAL PROSPECTUS PREVIEW */
              <div
                className="w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 text-left space-y-6 sm:space-y-8 shadow-2xl my-auto transition-all duration-200"
                style={zoomLevel !== 100 ? { transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" } : undefined}
              >
                {/* Document Letterhead */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-indigo-600 pb-5 gap-4">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-indigo-50 border-2 border-indigo-500 rounded-2xl flex items-center justify-center p-1 shrink-0">
                      <SchoolLogo className="w-full h-full" />
                    </div>
                    <div>
                      <h1 className="font-display font-black text-xl sm:text-3xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-pink-600">
                        SHRISTI ACADEMY
                      </h1>
                      <p className="text-[11px] sm:text-xs font-mono font-bold text-indigo-800 uppercase tracking-wider">
                        Institutional Profile & Prospectus 2083/2084 BS
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right font-mono text-xs text-slate-500 space-y-1">
                    <p className="font-extrabold text-indigo-700">Government Approved (CDC)</p>
                    <p>Est. 2016 AD • Mid-Baneshwor, Ktm</p>
                    <span className="text-[10px] bg-indigo-50 text-indigo-800 font-bold px-2.5 py-0.5 rounded-full inline-block">
                      Official Document
                    </span>
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="space-y-3">
                  <h2 className="font-display font-black text-lg sm:text-xl text-slate-900 border-l-4 border-pink-500 pl-3">
                    1. Executive Overview & Mission
                  </h2>
                  <p className="text-slate-700 text-sm leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    Shristi Academy is a premier educational institution committed to delivering academic rigor, practical science-technology exposure, and moral character building for students from Kindergarten to Class 10 (SEE Board). Located in Mid-Baneshwor, Kathmandu, our campus features modern computer facilities, dedicated science labs, and a warm, safe learning environment.
                  </p>
                </div>

                {/* Core Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-2">
                    <div className="p-2 bg-indigo-600 text-white rounded-xl w-fit">
                      <Award className="w-4 h-4" />
                    </div>
                    <h3 className="font-black text-xs text-indigo-950 uppercase">Academic Excellence</h3>
                    <p className="text-xs text-slate-600 font-medium">100% SEE Board success rate with exemplary GPA achievements.</p>
                  </div>

                  <div className="p-4 bg-purple-50/60 border border-purple-100 rounded-2xl space-y-2">
                    <div className="p-2 bg-purple-600 text-white rounded-xl w-fit">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <h3 className="font-black text-xs text-purple-950 uppercase">Modern Curriculum</h3>
                    <p className="text-xs text-slate-600 font-medium">CDC aligned syllabus integrated with coding, computers, & audiovisual learning.</p>
                  </div>

                  <div className="p-4 bg-pink-50/60 border border-pink-100 rounded-2xl space-y-2">
                    <div className="p-2 bg-pink-600 text-white rounded-xl w-fit">
                      <Shield className="w-4 h-4" />
                    </div>
                    <h3 className="font-black text-xs text-pink-950 uppercase">Safe Campus & Care</h3>
                    <p className="text-xs text-slate-600 font-medium">CCTV monitored premises, healthy lunch menu, and dedicated transport network.</p>
                  </div>
                </div>

                {/* Key Facilities & Admission Criteria */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div className="space-y-3">
                    <h2 className="font-display font-black text-base text-slate-900 border-l-4 border-indigo-500 pl-3">
                      2. Key Institutional Facilities
                    </h2>
                    <ul className="space-y-2 text-xs font-semibold text-slate-700">
                      <li className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>State-of-the-art Computer & Science Laboratories</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Interactive Smart Classrooms with Projectors</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Comprehensive Reference Library & Study Hall</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Indoor & Outdoor Sports Infrastructure</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display font-black text-base text-slate-900 border-l-4 border-purple-500 pl-3">
                      3. Admission & Contact Info
                    </h2>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs space-y-2.5 text-slate-700 font-medium">
                      <p className="flex items-start space-x-2">
                        <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>Mid-Baneshwor, Kathmandu, Nepal</span>
                      </p>
                      <p className="flex items-start space-x-2">
                        <Phone className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>Tel: 01-4596573 • Mobile: +977-9851112787</span>
                      </p>
                      <p className="flex items-start space-x-2">
                        <Calendar className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>Admissions Open for Session 2083 BS (Kindergarten to Grade 10)</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Note */}
                <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-400 font-mono">
                  <p>* Administrators can replace this prospectus with an uploaded PDF anytime in Admin Portal.</p>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Modal Footer Bar */}
          <div className="px-4 py-3 sm:p-4 sm:px-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 text-xs shrink-0">
            <div className="hidden sm:flex items-center space-x-2 text-slate-500 font-medium">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Use controls above to zoom or download the document.</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 text-sm"
            >
              <X className="w-4 h-4" />
              <span>Close & Back to Website</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
