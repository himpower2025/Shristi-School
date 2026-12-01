import { MapPin, Phone, Mail, GraduationCap, Award, ExternalLink, Globe, Layers, BookOpen, Clock, Facebook, Youtube, Instagram } from "lucide-react";
import SchoolLogo from "./SchoolLogo";

interface FooterProps {
  onNavigate: (section: string) => void;
  onOpenAdmin: () => void;
}

export default function Footer({ onNavigate, onOpenAdmin }: FooterProps) {
  
  const academicMenus = [
    { label: "Kindergarten Classes", section: "academics" },
    { label: "Primary School (Class 1-5)", section: "academics" },
    { label: "Lower Secondary (Class 6-8)", section: "academics" },
    { label: "Secondary SEE Prep (Class 9-10)", section: "academics" },
  ];

  const servicesMenus = [
    { label: "Online Admission Form", section: "admission" },
    { label: "School Calendar & Events", section: "tools" },
    { label: "School Profile & Prospectus", section: "about" },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#18154D] via-[#110E36] to-[#0A0824] text-slate-100 font-sans text-sm border-t border-indigo-900/60 pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-12 relative z-10 overflow-hidden">
      {/* Premium glowing ambient backdrops */}
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-gradient-to-br from-indigo-500/20 to-purple-500/25 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-10 w-[250px] h-[250px] bg-pink-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-16 2xl:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 text-left relative z-10">
        
        {/* COLUMN 1: CORPORATE MARK BRAND */}
        <div className="space-y-5">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white border border-indigo-200 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-950/40 overflow-hidden p-0.5 shrink-0">
              <SchoolLogo className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <span className="font-display font-black text-lg sm:text-xl text-white tracking-tight leading-none block truncate">
                SHRISTI ACADEMY
              </span>
              <span className="text-[10px] text-pink-300 font-mono tracking-widest leading-none font-black uppercase mt-1.5 block">
                PRIMARY & SECONDARY SCHOOL
              </span>
            </div>
          </div>
          
          <p className="leading-relaxed text-sm text-slate-300/95 font-medium">
            Providing holistic education since 2016 AD in Mid-Baneshwor, Kathmandu, Nepal, dedicated to fostering a strong academic foundation.
          </p>

          <div className="p-4 bg-indigo-950/50 border border-indigo-900/40 rounded-2xl space-y-1.5 text-left font-mono text-xs">
            <p className="text-pink-400 font-black uppercase tracking-wider">Board affiliation:</p>
            <p className="text-slate-200 font-bold">National Examinations Board (NEB) of Nepal</p>
            <p className="text-slate-400 font-semibold select-all">School Code: BS-2056-KTM</p>
          </div>

          <button 
            type="button" 
            onClick={onOpenAdmin}
            className="w-full min-h-[46px] p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/40 rounded-xl text-slate-200 hover:text-white transition-all flex items-center justify-center space-x-2 text-xs sm:text-sm uppercase tracking-wider font-mono font-bold cursor-pointer shadow-sm"
          >
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>Secure Admin Entry</span>
          </button>
        </div>

        {/* COLUMN 2: ACADEMIC SECTIONS MENUS */}
        <div className="space-y-4">
          <h4 className="font-black text-xs sm:text-sm text-white uppercase tracking-widest font-mono flex items-center border-b border-white/10 pb-2.5">
            <BookOpen className="w-4 h-4 mr-2 text-indigo-400 shrink-0" />
            Academic Programs
          </h4>
          <ul className="space-y-1.5 text-slate-300 font-semibold">
            {academicMenus.map((menu, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => onNavigate(menu.section)}
                  className="hover:text-indigo-300 transition-colors flex items-center group text-left cursor-pointer text-sm sm:text-base py-2 min-h-[40px] w-full"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-all text-indigo-300 mr-2 -translate-x-1 group-hover:translate-x-0 inline-block font-bold">›</span>
                  {menu.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3: STUDENTS & PORTALS MENUS */}
        <div className="space-y-4">
          <h4 className="font-black text-xs sm:text-sm text-white uppercase tracking-widest font-mono flex items-center border-b border-white/10 pb-2.5">
            <GraduationCap className="w-4 h-4 mr-2 text-purple-400 shrink-0" />
            Admissions & Portal
          </h4>
          <ul className="space-y-1.5 text-slate-300 font-semibold">
            {servicesMenus.map((menu, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => onNavigate(menu.section)}
                  className="hover:text-purple-300 transition-colors flex items-center group text-left cursor-pointer text-sm sm:text-base py-2 min-h-[40px] w-full"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-all text-purple-300 mr-2 -translate-x-1 group-hover:translate-x-0 inline-block font-bold">›</span>
                  {menu.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 4: DIRECT CONTACT DESK DIRECTORY */}
        <div className="space-y-4">
          <h4 className="font-black text-xs sm:text-sm text-white uppercase tracking-widest font-mono flex items-center border-b border-white/10 pb-2.5">
            <Globe className="w-4 h-4 mr-2 text-pink-400 shrink-0" />
            Direct Contact Desk
          </h4>
          <ul className="space-y-4 font-semibold text-slate-300">
            <li className="flex items-start text-sm gap-3">
              <a 
                href="https://maps.app.goo.gl/VS93CdswsCWZXCC5A" 
                target="_blank" 
                rel="noopener noreferrer"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-300 hover:text-white rounded-xl mt-0.5 shrink-0 border border-indigo-500/30 transition-all group"
                title="Open location in Google Maps"
              >
                <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
              <div>
                <a 
                  href="https://maps.app.goo.gl/VS93CdswsCWZXCC5A" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white hover:text-indigo-300 font-black text-sm sm:text-base transition-colors flex items-center gap-1.5"
                >
                  Kathmandu Campus
                  <ExternalLink className="w-3.5 h-3.5 text-indigo-300 opacity-80" />
                </a>
                <p className="text-slate-300 font-medium text-xs sm:text-sm mt-0.5">Mid-Baneshwor, Kathmandu, Nepal</p>
                <p className="text-slate-400 text-xs mt-0.5">(Near Puja Pratisthan)</p>
              </div>
            </li>
            
            <li className="flex items-start text-sm gap-3">
              <a
                href="tel:014596573"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-purple-500/20 hover:bg-purple-500/40 rounded-xl text-purple-300 hover:text-white mt-0.5 shrink-0 border border-purple-500/30 transition-all"
                title="Call School Landline"
              >
                <Phone className="w-4 h-4" />
              </a>
              <div>
                <span className="text-white font-black block text-sm sm:text-base">Contact Numbers</span>
                <a href="tel:014596573" className="text-indigo-300 hover:text-white font-mono text-xs sm:text-sm font-black mt-0.5 block">
                  Landline: 01-4596573
                </a>
                <a href="tel:+9779851112787" className="text-purple-300 hover:text-white font-mono text-xs font-bold mt-1 block">
                  Mobile: +977-9851112787
                </a>
              </div>
            </li>

            <li className="flex items-start text-sm gap-3">
              <a 
                href="mailto:info@shristiacademy.edu.np"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-pink-500/20 hover:bg-pink-500/40 text-pink-300 hover:text-white rounded-xl mt-0.5 shrink-0 border border-pink-500/30 transition-all group"
                title="Send Email to info@shristiacademy.edu.np"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
              <div className="min-w-0">
                <span className="text-white font-black block text-sm sm:text-base">Official Email & Hours</span>
                <a 
                  href="mailto:info@shristiacademy.edu.np"
                  className="text-pink-200 hover:text-white font-bold text-xs sm:text-sm mt-0.5 block transition-colors hover:underline break-all"
                >
                  info@shristiacademy.edu.np
                </a>
                <div className="mt-1.5 flex items-center space-x-1 text-xs font-mono text-pink-300 bg-pink-500/20 px-2.5 py-0.5 rounded-md inline-block border border-pink-500/20">
                  <Clock className="w-3 h-3 inline mr-1" />
                  <span>Weekdays: 9 AM - 4 PM</span>
                </div>
              </div>
            </li>

            {/* Social Media connects */}
            <li className="pt-2 space-y-3">
              <p className="text-xs uppercase font-black tracking-wider text-slate-400 font-mono">Connect with Shristi</p>
              <div className="flex items-center space-x-3">
                <a 
                  href="https://www.facebook.com/people/International-Kindergarten-Shristi-Academy-Nepal/100063633037329/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl bg-white/5 hover:bg-[#1877F2]/20 text-[#1877F2] hover:text-white transition-all flex items-center justify-center border border-white/10 hover:border-[#1877F2]/40 shadow-sm"
                  aria-label="Facebook Page"
                  title="Facebook Page"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.youtube.com/@ShristiAcademy-wp3ls" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl bg-white/5 hover:bg-[#FF0000]/25 text-[#FF0000] hover:text-white transition-all flex items-center justify-center border border-white/10 hover:border-[#FF0000]/40 shadow-sm"
                  aria-label="YouTube Channel"
                  title="YouTube Channel"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="https://instagram.com/ikg_shristiacademy?vrfl=dXhkZTkxOXdpYWk%3D" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl bg-white/5 hover:bg-[#E1306C]/25 text-[#E1306C] hover:text-white transition-all flex items-center justify-center border border-white/10 hover:border-[#E1306C]/40 shadow-sm"
                  aria-label="Instagram Account"
                  title="Instagram Account"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* FOOTER BOTTOM METADATA BAR */}
      <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-16 2xl:px-20 mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px] font-mono relative z-10 font-bold">
        
        <div className="text-center sm:text-left leading-relaxed">
          <span>© Since 2016 Shristi Academy. All Rights Reserved.</span>
          <span className="hidden md:inline"> | Approved by Ministry of Education, Nepal.</span>
        </div>

        <div className="text-right text-slate-400 flex items-center bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
          <span>Verified Academy Portal</span>
        </div>

      </div>
    </footer>
  );
}
