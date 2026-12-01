import { useState, useEffect } from "react";
import SchoolLogo from "./SchoolLogo";
import { 
  Menu, X, Shield, ShieldCheck, NotebookText, Bell, 
  MapPin, GraduationCap, Home, BookOpen, Layers,
  Phone, Mail, Calendar, ChevronRight, HelpCircle, FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
  isAdminMode: boolean;
  setIsAdminMode: (admin: boolean) => void;
  unreadCount: number;
  onOpenSchoolProfile?: () => void;
}

export default function Header({ 
  currentSection, 
  setCurrentSection, 
  isAdminMode, 
  setIsAdminMode,
  unreadCount,
  onOpenSchoolProfile
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  const menuItems = [
    { id: "home", label: "Home", sub: "Main Entrance", icon: Home },
    { id: "about", label: "About Our School", sub: "Category A Certified • Est. 2016", icon: Layers },
    { id: "academics", label: "Classes & Curriculum", sub: "Kindergarten to Grade 10 (SEE)", icon: BookOpen },
    { id: "notices", label: "Notices & News", sub: "School Circulars & Event Updates", icon: NotebookText, badge: unreadCount },
    { id: "suggestions", label: "Parents' Voice", sub: "Questions & Feedback Board", icon: HelpCircle },
    { id: "tools", label: "School Calendar", sub: "Term Dates & Holiday Schedule", icon: Calendar },
    { id: "school-profile", label: "School Profile (PDF)", sub: "Official Brochure & Prospectus", icon: FileText },
    { id: "admission", label: "Online Admission", sub: "Apply for 2083 BS Session", icon: GraduationCap, highlights: true },
  ];

  const handleNavigate = (id: string) => {
    if (id === "school-profile") {
      if (onOpenSchoolProfile) {
        onOpenSchoolProfile();
      } else {
        setCurrentSection("about");
      }
      setIsDrawerOpen(false);
      return;
    }
    setCurrentSection(id);
    setIsAdminMode(false);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Professional Utility Info Bar (Tablet/Desktop) */}
      <div className="relative z-40 bg-gradient-to-r from-indigo-700 via-indigo-800 to-pink-700 text-white text-[11px] py-2 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 shadow-sm hidden md:block">
        <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto flex justify-between items-center font-mono gap-4">
          <div className="flex items-center space-x-3 lg:space-x-4 min-w-0">
            <a 
              href="https://maps.app.goo.gl/VS93CdswsCWZXCC5A" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center text-white hover:text-pink-200 font-extrabold transition-colors group truncate"
              title="Open location on Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 mr-1 text-pink-300 group-hover:scale-110 transition-transform shrink-0" />
              Mid-Baneshwor, Kathmandu, Nepal
            </a>
            <span className="text-white/40 hidden lg:inline">|</span>
            <span className="text-pink-100 font-black uppercase tracking-widest hidden lg:inline">Shristi Academy (Est. 2016 AD)</span>
          </div>
          <div className="flex items-center space-x-4 shrink-0">
            <a href="tel:014596573" className="text-white hover:text-pink-200 font-black transition-colors">
              Call: <strong className="text-pink-200">01-4596573</strong>
            </a>
            <span>•</span>
            <a 
              href="mailto:info@shristiacademy.edu.np"
              className="text-white hover:text-pink-200 font-black transition-colors flex items-center gap-1 group"
              title="Send email to info@shristiacademy.edu.np"
            >
              <Mail className="w-3.5 h-3.5 text-pink-300 group-hover:scale-110 transition-transform" />
              info@shristiacademy.edu.np
            </a>
          </div>
        </div>
      </div>

      {/* Persistent Compact Header Container */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/98 backdrop-blur-md border-b-2 border-indigo-200 py-2.5 sm:py-3 shadow-lg" 
          : "bg-white border-b-2 border-indigo-100 py-3 sm:py-4 shadow-sm"
      }`}>
        <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex justify-between items-center gap-2 sm:gap-4">
          
          {/* Left: School Logo & Title */}
          <div 
            onClick={() => handleNavigate("home")}
            className="flex items-center space-x-2.5 sm:space-x-3.5 cursor-pointer group min-w-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white border-2 border-indigo-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md shadow-indigo-100 group-hover:scale-105 transition-all duration-300 overflow-hidden p-0.5 shrink-0">
              <SchoolLogo className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <span className="font-display font-black text-base sm:text-xl md:text-2xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-pink-600 to-indigo-800 tracking-tight leading-none block truncate">
                SHRISTI ACADEMY
              </span>
              <p className="text-[9px] sm:text-[10px] text-indigo-700 font-extrabold font-mono tracking-wider sm:tracking-widest leading-none mt-1 uppercase truncate">
                Primary & Secondary School
              </p>
            </div>
          </div>

          {/* Right Area: Call to Action & Hamburger Multi-Trigger */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {/* School Profile PDF Quick View Button (Desktop) */}
            <button
              type="button"
              onClick={() => handleNavigate("school-profile")}
              className="bg-indigo-50 hover:bg-indigo-100/80 text-indigo-900 font-extrabold text-xs px-3.5 py-2.5 rounded-xl transition-all duration-300 border border-indigo-200 hidden lg:flex items-center space-x-1.5 shadow-sm cursor-pointer min-h-[42px]"
              title="View Official School Profile PDF"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>School Profile PDF</span>
            </button>

            {/* Admissions Quick Apply Button */}
            <button
              type="button"
              onClick={() => handleNavigate("admission")}
              className="bg-pink-100 hover:bg-pink-200 text-pink-800 font-black text-xs px-4 py-2.5 rounded-xl transition-all duration-300 shadow-md border border-pink-200 hidden md:flex items-center cursor-pointer min-h-[42px]"
            >
              Apply Online
            </button>

            {/* Pinned Announcements Bell Quick-click (>= 44px touch target) */}
            <button
              type="button"
              onClick={() => handleNavigate("notices")}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-700 hover:text-indigo-600 relative bg-white border-2 border-slate-200 rounded-xl shadow-sm active:scale-95 transition-all cursor-pointer"
              aria-label="View school notices"
              title="Show Notices"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center shadow-md">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Unified Hamburger Menu Button (>= 44px height) */}
            <button
              type="button"
              id="hamburger-navigation-trigger"
              onClick={() => setIsDrawerOpen(true)}
              className="min-h-[44px] flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-xl shadow-md border border-indigo-500/30 transition-all duration-200 active:scale-95 cursor-pointer group"
              aria-label="Open Navigation Menu"
              title="Open Navigation Menu"
            >
              <Menu className="w-4 h-4 text-pink-300" />
              <span className="text-[11px] sm:text-xs font-mono font-black tracking-wider sm:tracking-widest uppercase">
                Menu
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Sliding Navigation Overlay Drawer (Right-Side Panel) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop Blur Lockout Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950 backdrop-blur-sm z-50 transition-opacity"
            />

            {/* Sidebar drawer body */}
            <motion.div
              id="main-navigation-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white border-l border-slate-100 shadow-2xl z-50 flex flex-col justify-between overflow-y-auto"
            >
              {/* Drawer Top Header Area */}
              <div className="px-5 py-4 sm:p-6 border-b border-slate-100 bg-[#FAF9F6] sticky top-0 z-10">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-9 h-9 bg-white border border-indigo-100 rounded-xl flex items-center justify-center p-0.5 shadow-sm">
                      <SchoolLogo className="w-full h-full" />
                    </div>
                    <div>
                      <span className="font-display font-black text-xs text-slate-800 tracking-wider block">
                        SHRISTI NAVIGATION
                      </span>
                      <p className="text-[9px] text-slate-400 font-mono tracking-widest uppercase leading-none mt-0.5">
                        Mid-Baneshwor, Kathmandu
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-all shadow-sm cursor-pointer"
                    aria-label="Close Menu"
                    title="Close Menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Content Body: Primary Menu Items */}
              <div className="px-5 py-6 sm:px-6 flex-grow space-y-5">
                <span className="text-[10px] font-mono font-bold text-slate-400 tracking-widest uppercase block">
                  School Menu
                </span>

                <div className="space-y-2.5">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentSection === item.id && !isAdminMode;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        id={`drawer-menu-item-${item.id}`}
                        onClick={() => handleNavigate(item.id)}
                        className={`w-full group p-3.5 sm:p-4 rounded-2xl border flex items-center text-left transition-all duration-200 cursor-pointer min-h-[56px] ${
                          item.highlights
                            ? "bg-gradient-to-r from-indigo-900 to-purple-900 text-white border-transparent shadow-lg shadow-indigo-100"
                            : isActive
                              ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                              : "bg-slate-50 border-slate-100 hover:bg-slate-100/80 text-slate-800"
                        }`}
                      >
                        <div className={`p-2 rounded-xl shrink-0 ${
                          item.highlights 
                            ? "bg-indigo-800 text-white" 
                            : isActive 
                              ? "bg-white text-indigo-600 shadow-sm" 
                              : "bg-white text-slate-500 shadow-sm"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="ml-3.5 flex-grow min-w-0">
                          <div className="flex items-center">
                            <span className="font-display font-bold text-sm truncate">
                              {item.label}
                            </span>
                            {item.badge !== undefined && item.badge > 0 && (
                              <span className="ml-2 bg-pink-500 text-white text-[9px] font-black rounded-full px-1.5 py-0.5 flex items-center justify-center shadow-sm shrink-0">
                                {item.badge} New
                              </span>
                            )}
                            <ChevronRight className={`w-4 h-4 ml-auto shrink-0 ${item.highlights ? "text-purple-200" : "text-slate-400"}`} />
                          </div>
                          <p className={`text-[11px] font-medium leading-normal mt-0.5 truncate ${
                            item.highlights 
                              ? "text-indigo-200" 
                              : isActive 
                                ? "text-indigo-500" 
                                : "text-slate-500"
                          }`}>
                            {item.sub}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Staff Toggle Divider and Trigger */}
                <div className="pt-5 border-t border-slate-100">
                  <div className="flex justify-between items-center gap-3">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400 tracking-widest uppercase block">
                        Administrative Desk
                      </span>
                      <p className="text-[11px] text-slate-500 font-medium">For teachers & school staff</p>
                    </div>
                    
                    <button
                      type="button"
                      id="drawer-admin-portal-trigger"
                      onClick={() => {
                        setIsAdminMode(!isAdminMode);
                        setIsDrawerOpen(false);
                      }}
                      className={`min-h-[44px] flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-bold border transition-all duration-300 cursor-pointer shrink-0 ${
                        isAdminMode 
                          ? "bg-pink-50 border-pink-200 text-pink-700 shadow-sm" 
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm"
                      }`}
                    >
                      {isAdminMode ? (
                        <>
                          <ShieldCheck className="w-4 h-4 text-pink-600 animate-pulse" />
                          <span>CMS Mode On</span>
                        </>
                      ) : (
                        <>
                          <Shield className="w-4 h-4 text-slate-500" />
                          <span>Staff Login</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Drawer Bottom Contact Panel (Clickable Phone & Email) */}
              <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-100 font-sans text-xs space-y-3">
                <a href="tel:014596573" className="flex items-center space-x-2.5 text-slate-700 hover:text-indigo-700 py-1">
                  <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="font-semibold font-mono text-xs">01-4596573 / +977-9851112787</span>
                </a>
                <a href="mailto:info@shristiacademy.edu.np" className="flex items-center space-x-2.5 text-slate-700 hover:text-indigo-700 py-1">
                  <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="font-semibold font-mono text-xs break-all">info@shristiacademy.edu.np</span>
                </a>
                <div className="pt-2.5 border-t border-slate-200/60 text-center">
                  <p className="text-[10px] text-slate-400 font-medium">© {new Date().getFullYear()} Shristi Academy Secondary School. All Rights Reserved.</p>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
