import { useState, useEffect } from "react";
import { 
  Megaphone, Shield, NotebookText, Users, Landmark, 
  MapPin, CheckCircle, HelpCircle, ArrowUp, Calendar, Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Notice, AdmissionQuery, SuggestionInquiry, PopupNoticeConfig, SchoolProfileConfig, GalleryItem, SiteBackgroundConfig, ParentReview, SchoolEvent } from "./types";
import defaultStudentBgImg from "./assets/images/school_activities_1782145063241.jpg";
import scienceLabImg from "./assets/images/science_lab_1782145047179.jpg";
import sportsDayImg from "./assets/images/sports_day_relay_1785494481636.jpg";

// Import modular subcomponents
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs, { DEFAULT_GALLERY_ITEMS } from "./components/AboutUs";

import Academics from "./components/Academics";
import NoticeBoard from "./components/NoticeBoard";
import AdminPortal from "./components/AdminPortal";
import AdmissionForm from "./components/AdmissionForm";
import ToolsSection, { DEFAULT_EVENTS } from "./components/ToolsSection";
import Footer from "./components/Footer";
import WhyShristi from "./components/WhyShristi";
import SuggestionsSection from "./components/SuggestionsSection";
import PopupModal from "./components/PopupModal";
import SchoolProfileModal from "./components/SchoolProfileModal";
import ParentReviews, { DEFAULT_PARENT_REVIEWS } from "./components/ParentReviews";

// DEFAULT SITE BACKGROUND CONFIGURATION (STUDENT PHOTO AMBIENCE WITH 4-HOUR ROTATION)
export const DEFAULT_SITE_BACKGROUND_CONFIG: SiteBackgroundConfig = {
  enabled: true,
  imageUrl: defaultStudentBgImg,
  fileName: "school_activities.jpg",
  images: [
    {
      id: "bg-1",
      url: defaultStudentBgImg,
      fileName: "school_activities.jpg",
      title: "Campus Life & Morning Assembly",
      uploadedAt: "Default Campus Photo"
    },
    {
      id: "bg-2",
      url: scienceLabImg,
      fileName: "science_lab.jpg",
      title: "Science & Discovery Laboratory",
      uploadedAt: "Default Campus Photo"
    },
    {
      id: "bg-3",
      url: sportsDayImg,
      fileName: "sports_day.jpg",
      title: "Sports Day Relay & Athletics",
      uploadedAt: "Default Campus Photo"
    }
  ],
  rotationIntervalHours: 4, // Rotates sequentially every 4 hours as requested
  opacity: 0.32, // Clear, authentic student visibility (not washed out)
  blur: 1.5, // 1.5px gentle contour softening (not a mosaic)
  updatedAt: "Default Campus Ambience"
};

// DEFAULT SCHOOL PROFILE CONFIGURATION
const DEFAULT_SCHOOL_PROFILE_CONFIG: SchoolProfileConfig = {
  pdfUrl: null,
  fileName: "Shristi_Academy_School_Profile_2083.pdf",
  fileSize: "2.4 MB",
  title: "Shristi Academy • School Profile Prospectus 2083 BS",
  description: "Official institutional prospectus detailing academic programs, SEE board performance history, faculty credentials, and campus infrastructure.",
  updatedAt: "June 2026",
};

// DEFAULT POPUP ANNOUNCEMENT CONFIGURATION
const DEFAULT_POPUP_CONFIG: PopupNoticeConfig = {
  enabled: false, // Turned OFF by default as requested
  type: "custom",
  mediaUrl: null,
  mediaType: "image",
  title: "2083/2084 Annual Parent Orientation & Cultural Gala",
  badge: "SPECIAL ANNOUNCEMENT",
  eventTime: "Saturday, August 15, 2026 • 10:00 AM - 2:00 PM",
  eventLocation: "Shristi Academy Main Auditorium, Mid-Baneshwor",
  content: "We cordially invite all current and prospective parents to our annual school orientation and cultural showcase. Tour our modern computer and robotics labs, meet faculty members, and review merit scholarship opportunities.",
  ctaText: "Apply For Admission",
  ctaLink: "#admissions"
};

// DEFAULT MOCK NOTICES FOR REALISTIC INITIALIZATION
const INITIAL_NOTICES: Notice[] = [
  {
    id: "notice-1",
    title: "Urgent: Admissions Open for New Session (Kindergarten to Class 10) - Batch 2083 BS",
    content: "Shristi Academy Secondary School hereby announces that online registration queries are officially open for our Kindergarten class, Primary classes (Class 1-5), Lower Secondary classes (Class 6-8), and Secondary Level (Class 9-10) programs.\n\nProspective parents and pupils are directed to complete our interactive Admissions form on the website or visit our administrative registrar desk in Mid-Baneshwor, Kathmandu for final enrollment and document review.\n\nEntrance examinations and orientations are scheduled to take place on Saturday, June 27, 2026. Complete merit scholarships are available for topper students and underprivileged backgrounds.",
    category: "Academic",
    date: "June 15, 2026",
    targetAudience: "Kindergarten - Class 10",
    author: "Vani Pradhan, Principal",
    pinned: true
  },
  {
    id: "notice-2",
    title: "First Terminal Examinations Timetables Released (Grade 1 - 10)",
    content: "Notice is hereby given to all teachers, parents, and students that the First Terminal Examinations of Shristi Academy for the academic year 2083/2084 are scheduled to begin on Sunday, June 28, 2026.\n\nThe detailed subject-wise routings and examination regulations can be viewed in the downloads section. Students must ensure they clear all due monthly fees and acquire their physical admittance cards from the administrative desk by June 25, 2026.\n\nStudents who do not present a valid physical admit card will be barred from examinations. Daily exams will take place from 10:00 AM to 1:00 PM.",
    category: "Exam",
    date: "June 10, 2026",
    targetAudience: "Grade 1 - 10",
    author: "Exam Controller Office",
    pinned: false
  },
  {
    id: "notice-3",
    title: "Inter-House Athletics Tournaments & ECA Events Board",
    content: "Active sports leagues are starting at Shristi campus! In keeping with our 'Education for Character' core motto, Shristi Sports Guild is hosting the local Inter-House Volleyball, Chess, and Public Speaking leagues starting next week.\n\nAll houses (Lhotse, Everest, Annapurna, and Kanjirowa) must submit their primary sports squads containing boys and girls subgroups to the ECA coordinator's office by Wednesday afternoon.\n\nSpecial prizes and medals will be presented during Bhanu Jayanti. Join to cheer on your housemates!",
    category: "Event",
    date: "June 05, 2026",
    targetAudience: "Grade 6 - 10",
    author: "ECA Coordinator",
    pinned: false
  },
  {
    id: "notice-4",
    title: "Public Vacation Release: Auspicious Occasion of Janai Purnima",
    content: "This is to inform all students, faculty, and clerical staff that Shristi Academy will remain physically closed on Monday on the holy occasion of Jamai Purnima / Raksha Bandhan.\n\nDaily physical classrooms will resume normal timetables from Tuesday, June 23, 2026, conforming to 9:30 AM principal hours.\n\nWe wish a very healthy and blessed festival to our community of parents and pupils.",
    category: "Holiday",
    date: "June 01, 2026",
    targetAudience: "All Classes",
    author: "Administration",
    pinned: false
  }
];

// DEFAULT INITIAL ADMISSIONS LIST
const INITIAL_ADMISSIONS: AdmissionQuery[] = [];

// DEFAULT MOCK SUGGESTIONS & FAQS FOR COMMUNICATIVE PARENT DIALOGS
const INITIAL_SUGGESTIONS: SuggestionInquiry[] = [
  {
    id: "sugg-1",
    parentName: "Sanjay Shrestha",
    email: "sanjay.shrestha@gmail.com",
    mobileNo: "+977-9851023456",
    title: "Inquiry on Kindergarten Early Friday Pickup Hours",
    content: "Hi Shristi Team, since Friday school sessions end early for the kindergarten kids, could we request slightly extended pickup hours at the playground helper lounge until 1:00 PM? Some of us work until 12:30 PM. Thank you!",
    category: "Academics & Schedule",
    pin: "4321",
    submittedAt: "June 20, 2026, 11:30 AM",
    createdAtMs: Date.now() - 36000000,
    adminReply: "Dear Mr. Shrestha, we appreciate your query. Starting next Friday, we will keep the Kindergarten indoor play lounge open with two on-duty keepers until 1:30 PM to facilitate convenient parent pickups.",
    repliedAt: "June 21, 2026, 09:00 AM"
  },
  {
    id: "sugg-2",
    parentName: "Rita Karki",
    email: "rita.karki@yahoo.com",
    mobileNo: "+977-9841987654",
    title: "School Bus Transport Route Extension to Sallaghari",
    content: "Greetings, is it possible for the afternoon secondary school bus route to go slightly further near the Sallaghari roundabout? It is currently about a 12-minute walk from our main gate.",
    category: "Facilities & Transport",
    pin: "9988",
    submittedAt: "June 19, 2026, 03:45 PM",
    createdAtMs: Date.now() - 72000000
  }
];

export default function App() {
  const [currentSection, setCurrentSection] = useState("home");
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Core synchronized school database
  const [notices, setNotices] = useState<Notice[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionQuery[]>([]);
  const [authorizedAdmins, setAuthorizedAdmins] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<SuggestionInquiry[]>([]);
  const [popupConfig, setPopupConfig] = useState<PopupNoticeConfig>(DEFAULT_POPUP_CONFIG);
  const [isVisitorPopupOpen, setIsVisitorPopupOpen] = useState(false);
  const [schoolProfileConfig, setSchoolProfileConfig] = useState<SchoolProfileConfig>(DEFAULT_SCHOOL_PROFILE_CONFIG);
  const [isSchoolProfileOpen, setIsSchoolProfileOpen] = useState(false);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [parentReviews, setParentReviews] = useState<ParentReview[]>([]);
  const [schoolEvents, setSchoolEvents] = useState<SchoolEvent[]>([]);
  const [siteBackgroundConfig, setSiteBackgroundConfig] = useState<SiteBackgroundConfig>(() => {
    const cached = localStorage.getItem("shristi_site_background_cache");
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed.opacity === 0.12) parsed.opacity = 0.32;
        if (parsed.blur === 6) parsed.blur = 1.5;
        if (!parsed.images || !Array.isArray(parsed.images) || parsed.images.length === 0) {
          parsed.images = DEFAULT_SITE_BACKGROUND_CONFIG.images;
        }
        if (!parsed.rotationIntervalHours) {
          parsed.rotationIntervalHours = 4;
        }
        return parsed;
      } catch (_) {}
    }
    return DEFAULT_SITE_BACKGROUND_CONFIG;
  });

  // Load from local storage or initialize realistic mock templates
  useEffect(() => {
    const cachedNotices = localStorage.getItem("shristi_notices_cache");
    const cachedAdmissions = localStorage.getItem("shristi_admissions_cache");
    const cachedAdmins = localStorage.getItem("shristi_admins_cache");
    const cachedSuggestions = localStorage.getItem("shristi_suggestions_cache");
    const cachedPopup = localStorage.getItem("shristi_popup_config_cache");
    const cachedProfile = localStorage.getItem("shristi_school_profile_cache");
    const cachedGallery = localStorage.getItem("shristi_gallery_items_cache");
    const cachedReviews = localStorage.getItem("shristi_parent_reviews_cache");
    const cachedBg = localStorage.getItem("shristi_site_background_cache");

    if (cachedBg) {
      try {
        const parsed = JSON.parse(cachedBg);
        if (parsed.opacity === 0.12) parsed.opacity = 0.32;
        if (parsed.blur === 6) parsed.blur = 1.5;
        if (!parsed.images || !Array.isArray(parsed.images) || parsed.images.length === 0) {
          parsed.images = DEFAULT_SITE_BACKGROUND_CONFIG.images;
        }
        if (!parsed.rotationIntervalHours) {
          parsed.rotationIntervalHours = 4;
        }
        setSiteBackgroundConfig(parsed);
      } catch (_) {
        setSiteBackgroundConfig(DEFAULT_SITE_BACKGROUND_CONFIG);
      }
    }

    if (cachedNotices) {
      setNotices(JSON.parse(cachedNotices));
    } else {
      setNotices(INITIAL_NOTICES);
      localStorage.setItem("shristi_notices_cache", JSON.stringify(INITIAL_NOTICES));
    }

    if (cachedAdmissions) {
      try {
        const parsed: AdmissionQuery[] = JSON.parse(cachedAdmissions);
        const filtered = parsed.filter(a => a.id !== "admit-101" && a.id !== "admit-102");
        setAdmissions(filtered);
        localStorage.setItem("shristi_admissions_cache", JSON.stringify(filtered));
      } catch (_) {
        setAdmissions([]);
      }
    } else {
      setAdmissions([]);
      localStorage.setItem("shristi_admissions_cache", JSON.stringify([]));
    }

    if (cachedAdmins) {
      setAuthorizedAdmins(JSON.parse(cachedAdmins));
    } else {
      const defaultAdmins = [
        "info@shristiacademy.edu.np",
        "principal@shristyacademy.edu.np",
        "viceprincipal@shristyacademy.edu.np"
      ];
      setAuthorizedAdmins(defaultAdmins);
      localStorage.setItem("shristi_admins_cache", JSON.stringify(defaultAdmins));
    }

    if (cachedSuggestions) {
      try {
        const parsed: SuggestionInquiry[] = JSON.parse(cachedSuggestions);
        const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;
        const now = Date.now();
        const validSuggestions = parsed.filter(item => {
          const createdTime = item.createdAtMs || (item.submittedAt ? Date.parse(item.submittedAt) : 0) || now;
          return (now - createdTime) <= ONE_YEAR_MS;
        });
        setSuggestions(validSuggestions);
        localStorage.setItem("shristi_suggestions_cache", JSON.stringify(validSuggestions));
      } catch (err) {
        setSuggestions(INITIAL_SUGGESTIONS);
      }
    } else {
      setSuggestions(INITIAL_SUGGESTIONS);
      localStorage.setItem("shristi_suggestions_cache", JSON.stringify(INITIAL_SUGGESTIONS));
    }

    if (cachedPopup) {
      try {
        const parsed: PopupNoticeConfig = JSON.parse(cachedPopup);
        setPopupConfig(parsed);
        const isClosedToday = sessionStorage.getItem("shristi_popup_closed_today");
        if (parsed.enabled && !isClosedToday) {
          setIsVisitorPopupOpen(true);
        }
      } catch (err) {
        setPopupConfig(DEFAULT_POPUP_CONFIG);
      }
    } else {
      setPopupConfig(DEFAULT_POPUP_CONFIG);
      localStorage.setItem("shristi_popup_config_cache", JSON.stringify(DEFAULT_POPUP_CONFIG));
    }

    if (cachedProfile) {
      try {
        setSchoolProfileConfig(JSON.parse(cachedProfile));
      } catch (err) {
        setSchoolProfileConfig(DEFAULT_SCHOOL_PROFILE_CONFIG);
      }
    } else {
      setSchoolProfileConfig(DEFAULT_SCHOOL_PROFILE_CONFIG);
      localStorage.setItem("shristi_school_profile_cache", JSON.stringify(DEFAULT_SCHOOL_PROFILE_CONFIG));
    }

    if (cachedGallery) {
      try {
        const parsed = JSON.parse(cachedGallery);
        setGalleryItems(Array.isArray(parsed) ? parsed : DEFAULT_GALLERY_ITEMS);
      } catch (err) {
        setGalleryItems(DEFAULT_GALLERY_ITEMS);
      }
    } else {
      setGalleryItems(DEFAULT_GALLERY_ITEMS);
      localStorage.setItem("shristi_gallery_items_cache", JSON.stringify(DEFAULT_GALLERY_ITEMS));
    }

    if (cachedReviews) {
      try {
        let parsed: ParentReview[] = JSON.parse(cachedReviews);
        if (Array.isArray(parsed) && parsed.length > 0) {
          parsed = parsed.map(rev => {
            if (rev.reviewerName === "Krishna Joshi" && rev.comment.includes("Christi Academy")) {
              return {
                ...rev,
                comment: rev.comment.replace("Christi Academy", "Shristi Academy")
              };
            }
            return rev;
          });
          setParentReviews(parsed);
          localStorage.setItem("shristi_parent_reviews_cache", JSON.stringify(parsed));
        } else {
          setParentReviews(DEFAULT_PARENT_REVIEWS);
          localStorage.setItem("shristi_parent_reviews_cache", JSON.stringify(DEFAULT_PARENT_REVIEWS));
        }
      } catch (err) {
        setParentReviews(DEFAULT_PARENT_REVIEWS);
        localStorage.setItem("shristi_parent_reviews_cache", JSON.stringify(DEFAULT_PARENT_REVIEWS));
      }
    } else {
      setParentReviews(DEFAULT_PARENT_REVIEWS);
      localStorage.setItem("shristi_parent_reviews_cache", JSON.stringify(DEFAULT_PARENT_REVIEWS));
    }

    // Load calendar events without re-injecting fake mock data
    const cachedEvents = localStorage.getItem("shristi_calendar_events");
    if (cachedEvents) {
      try {
        const parsed = JSON.parse(cachedEvents);
        // Exclude legacy mock events (evt-1 to evt-6) if user wants no fake data
        const cleaned = Array.isArray(parsed) 
          ? parsed.filter(e => !["evt-1", "evt-2", "evt-3", "evt-4", "evt-5", "evt-6"].includes(e.id))
          : [];
        setSchoolEvents(cleaned);
        localStorage.setItem("shristi_calendar_events", JSON.stringify(cleaned));
      } catch (_) {
        setSchoolEvents([]);
      }
    } else {
      setSchoolEvents([]);
      localStorage.setItem("shristi_calendar_events", JSON.stringify([]));
    }
  }, []);

  const handleAddParentReview = (newReview: ParentReview) => {
    const updated = [newReview, ...parentReviews];
    setParentReviews(updated);
    localStorage.setItem("shristi_parent_reviews_cache", JSON.stringify(updated));
    showToast("✓ Thank you! Your review has been recorded.");
  };

  const handleUpdateParentReviews = (updated: ParentReview[]) => {
    setParentReviews(updated);
    localStorage.setItem("shristi_parent_reviews_cache", JSON.stringify(updated));
    showToast("✓ Parent reviews updated.");
  };

  const handleUpdatePopupConfig = (updated: PopupNoticeConfig) => {
    setPopupConfig(updated);
    localStorage.setItem("shristi_popup_config_cache", JSON.stringify(updated));
    if (updated.enabled) {
      sessionStorage.removeItem("shristi_popup_closed_today");
      setIsVisitorPopupOpen(true);
      showToast("📢 Website Pop-up is now ACTIVE for visitors.");
    } else {
      setIsVisitorPopupOpen(false);
      showToast("💾 Pop-up settings saved (Currently inactive).");
    }
  };

  const handleUpdateSchoolProfileConfig = (updated: SchoolProfileConfig) => {
    setSchoolProfileConfig(updated);
    localStorage.setItem("shristi_school_profile_cache", JSON.stringify(updated));
    showToast("📄 School Profile PDF updated successfully!");
  };

  const handleUpdateGalleryItems = (updated: GalleryItem[]) => {
    const limited = updated.slice(0, 60);
    setGalleryItems(limited);
    localStorage.setItem("shristi_gallery_items_cache", JSON.stringify(limited));
    showToast("🖼️ Campus photo gallery updated!");
  };

  const handleUpdateSiteBackgroundConfig = (updated: SiteBackgroundConfig) => {
    setSiteBackgroundConfig(updated);
    try {
      localStorage.setItem("shristi_site_background_cache", JSON.stringify(updated));
    } catch (err) {
      console.warn("Storage quota hit", err);
    }
    showToast("🖼️ Website background updated!");
  };


  // Sync back to local storage whenever they change
  const saveNoticesToStorage = (updatedList: Notice[]) => {
    setNotices(updatedList);
    localStorage.setItem("shristi_notices_cache", JSON.stringify(updatedList));
  };

  const saveAdmissionsToStorage = (updatedList: AdmissionQuery[]) => {
    setAdmissions(updatedList);
    localStorage.setItem("shristi_admissions_cache", JSON.stringify(updatedList));
  };

  const saveAdminsToStorage = (updatedList: string[]) => {
    setAuthorizedAdmins(updatedList);
    localStorage.setItem("shristi_admins_cache", JSON.stringify(updatedList));
  };

  const saveSuggestionsToStorage = (updatedList: SuggestionInquiry[]) => {
    setSuggestions(updatedList);
    localStorage.setItem("shristi_suggestions_cache", JSON.stringify(updatedList));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // CMS METRIC CRUD ACTION HANDLERS
  const handleAddNotice = (newNotice: Notice) => {
    const updated = [newNotice, ...notices];
    saveNoticesToStorage(updated);
    showToast("🎉 Public announcement successfully posted onto Notice Board!");
  };

  const handleUpdateNotice = (updatedNotice: Notice) => {
    const updated = notices.map(n => n.id === updatedNotice.id ? updatedNotice : n);
    saveNoticesToStorage(updated);
    showToast("✏️ Announcement successfully updated & synchronized.");
  };

  const handleDeleteNotice = (id: string) => {
    const updated = notices.filter(n => n.id !== id);
    saveNoticesToStorage(updated);
    showToast("🗑️ Notice resource permanently removed from school board.");
  };

  const handleCreateAdmissionQuery = (query: {
    studentName: string;
    parentName: string;
    email: string;
    mobileNo: string;
    gradeOfInterest: string;
    previousSchool: string;
    district: string;
  }) => {
    const created: AdmissionQuery = {
      ...query,
      id: "admit-" + Date.now(),
      submittedAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      }),
      status: "Pending" // initial
    };

    const updated = [created, ...admissions];
    saveAdmissionsToStorage(updated);
    showToast("🎓 Admission query successfully filed! Checking with Sila Sapkota office.");
  };

  const handleUpdateAdmissionStatus = (id: string, newState: "Pending" | "Contacted" | "Approved") => {
    const updated = admissions.map(ad => ad.id === id ? { ...ad, status: newState } : ad);
    saveAdmissionsToStorage(updated);
    showToast(`💼 Applicant status updated to: ${newState}`);
  };

  const handleDeleteAdmission = (id: string) => {
    const updated = admissions.filter(ad => ad.id !== id);
    saveAdmissionsToStorage(updated);
    showToast("🗑️ Admission inquiry record deleted!");
  };

  const handleAddAuthorizedAdmin = (email: string) => {
    const cleaned = email.trim().toLowerCase();
    if (!authorizedAdmins.includes(cleaned)) {
      const updated = [...authorizedAdmins, cleaned];
      saveAdminsToStorage(updated);
      showToast(`👤 Dynamic authorization granted to: ${cleaned}`);
    }
  };

  const handleDeleteAuthorizedAdmin = (email: string) => {
    const cleaned = email.trim().toLowerCase();
    if (cleaned === "info@shristiacademy.edu.np") return;
    const updated = authorizedAdmins.filter(ad => ad.toLowerCase() !== cleaned);
    saveAdminsToStorage(updated);
    showToast(`🗑️ Revoked login clearance for: ${cleaned}`);
  };

  const handleAddSuggestion = (newSugg: SuggestionInquiry) => {
    const updated = [newSugg, ...suggestions];
    saveSuggestionsToStorage(updated);
    showToast("💬 Suggestion successfully recorded onto community board!");
  };

  const handleAddReply = (id: string, replyText: string) => {
    const updated = suggestions.map(item => {
      if (item.id === id) {
        return {
          ...item,
          adminReply: replyText,
          repliedAt: new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
          })
        };
      }
      return item;
    });
    saveSuggestionsToStorage(updated);
    showToast("✓ Response successfully published and synced on public board.");
  };

  const handleDeleteSuggestion = (id: string) => {
    const updated = suggestions.filter(item => item.id !== id);
    saveSuggestionsToStorage(updated);
    showToast("🗑️ Inquiry item permanently purged.");
  };

  // Academic Calendar Events Handlers
  const handleAddSchoolEvent = (newEvent: SchoolEvent) => {
    const updated = [newEvent, ...schoolEvents];
    setSchoolEvents(updated);
    try {
      localStorage.setItem("shristi_calendar_events", JSON.stringify(updated));
    } catch (e) {
      console.warn("Storage quota hit", e);
    }
    window.dispatchEvent(new Event("shristi_calendar_updated"));
    showToast("✅ Academic Calendar event added & published!");
  };

  const handleDeleteSchoolEvent = (id: string) => {
    const updated = schoolEvents.filter(e => e.id !== id);
    setSchoolEvents(updated);
    try {
      localStorage.setItem("shristi_calendar_events", JSON.stringify(updated));
    } catch (e) {
      console.warn("Storage quota hit", e);
    }
    window.dispatchEvent(new Event("shristi_calendar_updated"));
    showToast("🗑️ School event removed from calendar.");
  };

  const handleUpdateSchoolEvents = (updated: SchoolEvent[]) => {
    setSchoolEvents(updated);
    try {
      localStorage.setItem("shristi_calendar_events", JSON.stringify(updated));
    } catch (e) {
      console.warn("Storage quota hit", e);
    }
    window.dispatchEvent(new Event("shristi_calendar_updated"));
    showToast("📅 Calendar events synchronized.");
  };

  // Quick Wipe Handlers for Initial Fake/Sample Data
  const handleClearSampleNotices = () => {
    const sampleIds = ["notice-1", "notice-2", "notice-3", "notice-4"];
    const filtered = notices.filter(n => !sampleIds.includes(n.id));
    saveNoticesToStorage(filtered);
    showToast("🗑️ Initial sample notices removed.");
  };

  const handleClearSampleEvents = () => {
    const sampleIds = ["evt-1", "evt-2", "evt-3", "evt-4", "evt-5", "evt-6"];
    const filtered = schoolEvents.filter(e => !sampleIds.includes(e.id));
    handleUpdateSchoolEvents(filtered);
    showToast("🗑️ Initial sample calendar events removed.");
  };

  const handleClearSamplePhotos = () => {
    const sampleIds = ["gal-1", "gal-2", "gal-3", "gal-4", "gal-5"];
    const filtered = galleryItems.filter(g => !sampleIds.includes(g.id));
    handleUpdateGalleryItems(filtered);
    showToast("🗑️ Initial sample campus photos removed.");
  };

  const handleClearAllSampleData = () => {
    const noticeIds = ["notice-1", "notice-2", "notice-3", "notice-4"];
    const eventIds = ["evt-1", "evt-2", "evt-3", "evt-4", "evt-5", "evt-6"];
    const photoIds = ["gal-1", "gal-2", "gal-3", "gal-4", "gal-5"];
    
    saveNoticesToStorage(notices.filter(n => !noticeIds.includes(n.id)));
    handleUpdateSchoolEvents(schoolEvents.filter(e => !eventIds.includes(e.id)));
    handleUpdateGalleryItems(galleryItems.filter(g => !photoIds.includes(g.id)));
    showToast("✨ All sample notices, events & photos cleared successfully!");
  };

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll smoothly to top helper
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Extract last notice title to display in Hero alert
  const lastNoticeTitle = notices.length > 0 ? notices[0].title : "";

  // Multi-photo rotation logic (time-based index with smooth transition)
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const images = siteBackgroundConfig?.images;
    if (!images || images.length <= 1) {
      setCurrentBgIndex(0);
      return;
    }

    const intervalHours = siteBackgroundConfig.rotationIntervalHours ?? 4;
    // Calculate current slot based on epoch timestamp
    const intervalMs = Math.max(0.01, intervalHours) * 3600 * 1000;
    
    const updateIndex = () => {
      const slot = Math.floor(Date.now() / intervalMs);
      const nextIndex = slot % images.length;
      setCurrentBgIndex(nextIndex);
    };

    updateIndex();
    const timer = setInterval(updateIndex, 30000); // Check every 30 seconds
    return () => clearInterval(timer);
  }, [siteBackgroundConfig?.images, siteBackgroundConfig?.rotationIntervalHours]);

  const activeBgImage = (() => {
    const images = siteBackgroundConfig?.images;
    if (images && images.length > 0) {
      const idx = Math.min(Math.max(0, currentBgIndex), images.length - 1);
      return images[idx]?.url || siteBackgroundConfig.imageUrl;
    }
    return siteBackgroundConfig?.imageUrl || null;
  })();

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans overflow-x-hidden relative">
      
      {/* Student & Campus Ambience Background with Sequential Rotation */}
      {siteBackgroundConfig?.enabled && activeBgImage && (
        <div 
          className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" 
          aria-hidden="true"
        >
          <div
            key={activeBgImage}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
            style={{
              backgroundImage: `url(${activeBgImage})`,
              filter: `blur(${siteBackgroundConfig.blur ?? 1.5}px)`,
              opacity: siteBackgroundConfig.opacity ?? 0.32,
              transform: "scale(1.03)",
            }}
          />
          {/* Natural gentle scrim protecting text contrast while leaving photos distinct and authentic */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/55 via-[#FAF9F6]/40 to-[#FAF9F6]/60 pointer-events-none" />
        </div>
      )}
      
      {/* Visitor Site-Wide Popup Modal */}
      <PopupModal
        config={popupConfig}
        isOpen={isVisitorPopupOpen}
        onClose={() => setIsVisitorPopupOpen(false)}
        onDontShowToday={() => sessionStorage.setItem("shristi_popup_closed_today", "true")}
        onActionClick={(link) => {
          if (link && link.startsWith("#")) {
            const targetSect = link.substring(1);
            setCurrentSection(targetSect);
            setIsAdminMode(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      />

      {/* Official School Profile PDF Preview Modal */}
      <SchoolProfileModal
        config={schoolProfileConfig}
        isOpen={isSchoolProfileOpen}
        onClose={() => setIsSchoolProfileOpen(false)}
      />

      {/* Toast alert notification banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-4 left-4 right-4 sm:top-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-50 bg-emerald-600 border border-emerald-500/30 text-white py-3 px-4 sm:px-6 rounded-2xl shadow-2xl font-mono text-xs font-semibold flex items-center space-x-2.5 sm:max-w-md"
          >
            <CheckCircle className="w-4 h-4 text-emerald-100 shrink-0" />
            <span className="break-words">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main navigation Header */}
      <Header 
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
        unreadCount={notices.length}
        onOpenSchoolProfile={() => setIsSchoolProfileOpen(true)}
      />

      {/* Main Body Organizer */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {isAdminMode ? (
            
            /* SPECIAL INTEGRATED CMS DASHBOARD FOR SHRISTI ACADEMY LEADERS */
            <motion.div
              key="admin-workspace"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <AdminPortal 
                onExitAdmin={() => setIsAdminMode(false)}
                onNavigateToSection={(section: string) => {
                  setIsAdminMode(false);
                  setCurrentSection(section);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                notices={notices}
                onAddNotice={handleAddNotice}
                onUpdateNotice={handleUpdateNotice}
                onDeleteNotice={handleDeleteNotice}
                admissions={admissions}
                onUpdateAdmissionStatus={handleUpdateAdmissionStatus}
                onDeleteAdmission={handleDeleteAdmission}
                authorizedAdmins={authorizedAdmins}
                onAddAuthorizedAdmin={handleAddAuthorizedAdmin}
                onDeleteAuthorizedAdmin={handleDeleteAuthorizedAdmin}
                suggestions={suggestions}
                onAddReply={handleAddReply}
                onDeleteSuggestion={handleDeleteSuggestion}
                popupConfig={popupConfig}
                onUpdatePopupConfig={handleUpdatePopupConfig}
                schoolProfileConfig={schoolProfileConfig}
                onUpdateSchoolProfileConfig={handleUpdateSchoolProfileConfig}
                galleryItems={galleryItems}
                onUpdateGalleryItems={handleUpdateGalleryItems}
                reviews={parentReviews}
                onUpdateReviews={handleUpdateParentReviews}
                schoolEvents={schoolEvents}
                onAddSchoolEvent={handleAddSchoolEvent}
                onDeleteSchoolEvent={handleDeleteSchoolEvent}
                onUpdateSchoolEvents={handleUpdateSchoolEvents}
                onClearSampleNotices={handleClearSampleNotices}
                onClearSampleEvents={handleClearSampleEvents}
                onClearSamplePhotos={handleClearSamplePhotos}
                onClearAllSampleData={handleClearAllSampleData}
                siteBackgroundConfig={siteBackgroundConfig}
                onUpdateSiteBackgroundConfig={handleUpdateSiteBackgroundConfig}
              />
            </motion.div>

          ) : (

            /* PUBLIC SCHOOL PAGES SECTIONS */
            <motion.div
              key="public-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Show matching component scroll flow or direct routed sections based on currentSection */}
              {currentSection === "home" ? (
                <>
                  {/* High impact sleek introduction hero */}
                  <Hero 
                    onExplorePrograms={() => setCurrentSection("academics")}
                    onApplyNow={() => setCurrentSection("admission")}
                    onViewNotices={() => setCurrentSection("notices")}
                    lastNoticeTitle={lastNoticeTitle}
                    galleryItems={galleryItems}
                  />

                  {/* Clean 6-pillars cards layout representing values on safe white section (uncluttered, highly readable) */}
                  <WhyShristi />

                  {/* Latest Notices & Live Communication Hub Widget */}
                  <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 bg-transparent font-sans" id="home-community-hub">
                    <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto space-y-8 sm:space-y-12">
                      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/60 pb-6 sm:pb-8">
                        <div className="space-y-2 text-left">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-pink-600 bg-pink-50 border border-pink-100 px-3 py-1 rounded-md inline-block">
                            Live Communications Hub
                          </span>
                          <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
                            Recent Announcements & Event Alerts
                          </h3>
                          <p className="text-slate-600 text-xs sm:text-sm font-semibold">
                            Daily updates, emergency notifications, and exam schedules from Principal Vani Pradhan's office.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCurrentSection("notices")}
                          className="w-full md:w-auto min-h-[44px] shrink-0 flex items-center justify-center space-x-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                        >
                          <span>Open Notice Board</span>
                          <Megaphone className="w-4 h-4 text-indigo-600" />
                        </button>
                      </div>

                      {/* Display 2 recent notices */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        {notices.slice(0, 2).map((notice) => (
                          <div 
                            key={notice.id}
                            className="p-5 sm:p-6 bg-white/95 hover:bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl space-y-3.5 sm:space-y-4 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between text-left"
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10.5px] font-mono font-bold text-slate-500 bg-white border border-slate-100 px-2.5 py-1 rounded-lg">
                                  {notice.date}
                                </span>
                                <span className={`text-[10px] font-semibold font-mono rounded-md px-2 py-0.5 uppercase tracking-wider ${
                                  notice.category === "Academic" ? "bg-indigo-100 text-indigo-700 border border-indigo-200" :
                                  notice.category === "Exam" ? "bg-amber-100 text-amber-700 border border-amber-200" :
                                  notice.category === "Holiday" ? "bg-rose-100 text-rose-700 border border-rose-200" :
                                  "bg-purple-100 text-purple-700 border border-purple-200"
                                }`}>
                                  {notice.category}
                                </span>
                              </div>

                              <h4 className="font-display font-black text-sm sm:text-base text-slate-800 leading-snug group-hover:text-indigo-600 transition-colors">
                                {notice.title}
                              </h4>

                              <p className="text-slate-600 font-medium text-xs sm:text-[13px] leading-relaxed line-clamp-3">
                                {notice.content}
                              </p>
                            </div>

                            <div className="pt-3.5 border-t border-slate-200/40 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                              <span className="truncate pr-2">By: {notice.author}</span>
                              <button 
                                type="button"
                                onClick={() => setCurrentSection("notices")}
                                className="text-indigo-600 hover:underline font-bold text-xs flex items-center shrink-0 cursor-pointer py-1"
                              >
                                Read notice ➜
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>
                  </section>

                  {/* Sleek Parent Reviews & QR Code Feedback Section */}
                  <ParentReviews
                    reviews={parentReviews}
                    onAddReview={handleAddParentReview}
                  />
                </>
              ) : currentSection === "about" ? (
                <div className="animate-fade-in">
                  <div className="relative overflow-hidden bg-gradient-to-b from-white/75 via-white/55 to-transparent py-8 sm:py-12 md:py-14 text-center border-b border-indigo-100/40 backdrop-blur-xs">
                    <div className="absolute top-0 left-1/4 w-[280px] h-[280px] rounded-full bg-pink-100/20 blur-[80px] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[280px] h-[280px] rounded-full bg-indigo-100/25 blur-[80px] pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
                      <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">About Shristi Academy</h2>
                      <p className="inline-flex items-center space-x-1.5 bg-indigo-50/75 text-indigo-700 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider border border-indigo-100/40 shadow-sm">
                        Since 2016 AD • Mid-Baneshwor, Kathmandu
                      </p>
                    </div>
                  </div>
                  <AboutUs 
                    onOpenSchoolProfile={() => setIsSchoolProfileOpen(true)}
                    schoolProfileConfig={schoolProfileConfig}
                    galleryItems={galleryItems}
                  />
                </div>
              ) : currentSection === "academics" ? (
                <div className="animate-fade-in">
                  <div className="relative overflow-hidden bg-gradient-to-b from-white/75 via-white/55 to-transparent py-8 sm:py-12 md:py-14 text-center border-b border-indigo-100/40 backdrop-blur-xs">
                    <div className="absolute top-0 left-1/4 w-[280px] h-[280px] rounded-full bg-pink-100/20 blur-[80px] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[280px] h-[280px] rounded-full bg-indigo-100/25 blur-[80px] pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
                      <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">Classes & Curriculum</h2>
                      <p className="inline-flex items-center space-x-1.5 bg-indigo-50/75 text-indigo-700 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider border border-indigo-100/40 shadow-sm">
                        National CDC Affiliated Programs
                      </p>
                    </div>
                  </div>
                  <Academics />
                </div>
              ) : currentSection === "notices" ? (
                <div className="animate-fade-in">
                  <div className="relative overflow-hidden bg-gradient-to-b from-white/75 via-white/55 to-transparent py-8 sm:py-12 md:py-14 text-center border-b border-indigo-100/40 backdrop-blur-xs">
                    <div className="absolute top-0 left-1/4 w-[280px] h-[280px] rounded-full bg-pink-100/20 blur-[80px] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[280px] h-[280px] rounded-full bg-indigo-100/25 blur-[80px] pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
                      <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">Notices & News</h2>
                      <p className="inline-flex items-center space-x-1.5 bg-indigo-50/75 text-indigo-700 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider border border-indigo-100/40 shadow-sm">
                        Official Announcements & Schedules
                      </p>
                    </div>
                  </div>
                  <NoticeBoard 
                    notices={notices}
                    onOpenAdminMode={() => { setIsAdminMode(true); }}
                    isAdminMode={isAdminMode}
                  />
                </div>
              ) : currentSection === "tools" ? (
                <div className="animate-fade-in">
                  <div className="relative overflow-hidden bg-gradient-to-b from-white/75 via-white/55 to-transparent py-8 sm:py-12 md:py-14 text-center border-b border-indigo-100/40 backdrop-blur-xs">
                    <div className="absolute top-0 left-1/4 w-[280px] h-[280px] rounded-full bg-pink-100/20 blur-[80px] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[280px] h-[280px] rounded-full bg-indigo-100/25 blur-[80px] pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
                      <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">School Academic Calendar</h2>
                      <p className="inline-flex items-center space-x-1.5 bg-indigo-50/75 text-indigo-700 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider border border-indigo-100/40 shadow-sm">
                        Official Academic Calendar & Events
                      </p>
                    </div>
                  </div>
                  <ToolsSection 
                    isAdmin={isAdminMode} 
                    events={schoolEvents}
                    onAddEvent={handleAddSchoolEvent}
                    onDeleteEvent={handleDeleteSchoolEvent}
                  />
                </div>
              ) : currentSection === "suggestions" ? (
                <div className="animate-fade-in">
                  <div className="relative overflow-hidden bg-gradient-to-b from-white/75 via-white/55 to-transparent py-8 sm:py-12 md:py-14 text-center border-b border-indigo-100/40 backdrop-blur-xs">
                    <div className="absolute top-0 left-1/4 w-[280px] h-[280px] rounded-full bg-pink-100/20 blur-[80px] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[280px] h-[280px] rounded-full bg-indigo-100/25 blur-[80px] pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
                      <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">Parents' Voice Board</h2>
                      <p className="inline-flex items-center space-x-1.5 bg-indigo-50/75 text-indigo-700 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider border border-indigo-100/40 shadow-sm">
                        Private Parent Questions & Feedback
                      </p>
                    </div>
                  </div>
                  <SuggestionsSection 
                    suggestions={suggestions}
                    onAddSuggestion={handleAddSuggestion}
                    isAdmin={false}
                  />
                </div>
              ) : (
                <div className="animate-fade-in">
                  <div className="relative overflow-hidden bg-gradient-to-b from-white/75 via-white/55 to-transparent py-8 sm:py-12 md:py-14 text-center border-b border-indigo-100/40 backdrop-blur-xs">
                    <div className="absolute top-0 left-1/4 w-[280px] h-[280px] rounded-full bg-pink-100/20 blur-[80px] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[280px] h-[280px] rounded-full bg-indigo-100/25 blur-[80px] pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
                      <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">Online Admission</h2>
                      <p className="inline-flex items-center space-x-1.5 bg-indigo-50/75 text-indigo-700 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider border border-indigo-100/40 shadow-sm">
                        Apply for Kindergarten to Class 10
                      </p>
                    </div>
                  </div>
                  <AdmissionForm onSubmitQuery={handleCreateAdmissionQuery} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Corporate Accessible Footer */}
      <Footer 
        onNavigate={(sect) => {
          setCurrentSection(sect);
          setIsAdminMode(false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onOpenAdmin={() => {
          setIsAdminMode(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* Scroll to top button — visible on mobile & desktop after scrolling */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            onClick={handleScrollTop}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full shadow-xl active:scale-95 transition-all cursor-pointer z-40"
            aria-label="Scroll back to top"
            title="Scroll back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
