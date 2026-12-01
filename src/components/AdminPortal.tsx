import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import {
  Lock,
  Unlock,
  Send,
  FileEdit,
  Trash2,
  Plus,
  Megaphone,
  Users,
  Calendar,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  HelpCircle,
  BellRing,
  Image as ImageIcon,
  LayoutTemplate,
  Eye,
  Upload,
  Check,
  Power,
  FileText,
  X,
  Star,
  Save,
  LayoutDashboard,
  GraduationCap,
  Search,
  MessageSquareQuote,
  SlidersHorizontal,
  Clock,
  Layers,
  ExternalLink,
  Phone,
  Mail,
  LogOut,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  Notice,
  NoticeCategory,
  AdmissionQuery,
  SuggestionInquiry,
  PopupNoticeConfig,
  SchoolProfileConfig,
  GalleryItem,
  ParentReview,
  SchoolEvent,
  SiteBackgroundConfig,
  BackgroundPhotoItem,
} from "../types";
import PopupModal from "./PopupModal";
import SchoolProfileModal from "./SchoolProfileModal";
import CalendarPreviewModal from "./CalendarPreviewModal";
import defaultStudentBgImg from "../assets/images/school_activities_1782145063241.jpg";
import scienceLabImg from "../assets/images/science_lab_1782145047179.jpg";
import sportsDayImg from "../assets/images/sports_day_relay_1785494481636.jpg";

interface AdminPortalProps {
  onExitAdmin?: () => void;
  onNavigateToSection?: (section: string) => void;
  notices: Notice[];
  onAddNotice: (notice: Notice) => void;
  onUpdateNotice: (notice: Notice) => void;
  onDeleteNotice: (id: string) => void;
  admissions: AdmissionQuery[];
  onUpdateAdmissionStatus: (id: string, state: "Pending" | "Contacted" | "Approved") => void;
  onDeleteAdmission?: (id: string) => void;
  authorizedAdmins: string[];
  onAddAuthorizedAdmin: (email: string) => void;
  onDeleteAuthorizedAdmin: (email: string) => void;
  suggestions: SuggestionInquiry[];
  onAddReply: (id: string, reply: string) => void;
  onDeleteSuggestion: (id: string) => void;
  popupConfig: PopupNoticeConfig;
  onUpdatePopupConfig: (config: PopupNoticeConfig) => void;
  schoolProfileConfig: SchoolProfileConfig;
  onUpdateSchoolProfileConfig: (config: SchoolProfileConfig) => void;
  galleryItems?: GalleryItem[];
  onUpdateGalleryItems?: (items: GalleryItem[]) => void;
  reviews?: ParentReview[];
  onUpdateReviews?: (reviews: ParentReview[]) => void;
  schoolEvents?: SchoolEvent[];
  onAddSchoolEvent?: (event: SchoolEvent) => void;
  onDeleteSchoolEvent?: (id: string) => void;
  onUpdateSchoolEvents?: (events: SchoolEvent[]) => void;
  onClearSampleNotices?: () => void;
  onClearSampleEvents?: () => void;
  onClearSamplePhotos?: () => void;
  onClearAllSampleData?: () => void;
  siteBackgroundConfig?: SiteBackgroundConfig;
  onUpdateSiteBackgroundConfig?: (config: SiteBackgroundConfig) => void;
}

type CmsTab =
  | "Overview"
  | "ManageNo"
  | "WritePost"
  | "Admit"
  | "Admins"
  | "ParentsVoice"
  | "PopupNotice"
  | "SchoolProfile"
  | "CampusGallery"
  | "ParentReviews"
  | "AcademicCalendar"
  | "SiteBackground";

interface PendingEventPhoto {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  sizeMb: string;
}

const DEFAULT_BG_IMAGES: BackgroundPhotoItem[] = [
  {
    id: "bg-1",
    url: defaultStudentBgImg,
    fileName: "school_activities.jpg",
    title: "Campus Life & Morning Assembly",
    uploadedAt: "Default Photo",
  },
  {
    id: "bg-2",
    url: scienceLabImg,
    fileName: "science_lab.jpg",
    title: "Science & Discovery Laboratory",
    uploadedAt: "Default Photo",
  },
  {
    id: "bg-3",
    url: sportsDayImg,
    fileName: "sports_day.jpg",
    title: "Sports Day Relay & Athletics",
    uploadedAt: "Default Photo",
  },
];

export default function AdminPortal({
  onExitAdmin,
  onNavigateToSection,
  notices,
  onAddNotice,
  onUpdateNotice,
  onDeleteNotice,
  admissions,
  onUpdateAdmissionStatus,
  onDeleteAdmission,
  authorizedAdmins,
  onAddAuthorizedAdmin,
  onDeleteAuthorizedAdmin,
  suggestions,
  onAddReply,
  onDeleteSuggestion,
  popupConfig,
  onUpdatePopupConfig,
  schoolProfileConfig,
  onUpdateSchoolProfileConfig,
  galleryItems = [],
  onUpdateGalleryItems,
  reviews = [],
  onUpdateReviews,
  schoolEvents,
  onAddSchoolEvent,
  onDeleteSchoolEvent,
  onClearSampleNotices,
  siteBackgroundConfig,
  onUpdateSiteBackgroundConfig,
}: AdminPortalProps) {
  // Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggedEmail, setLoggedEmail] = useState("");

  // Active section
  const [cmsTab, setCmsTab] = useState<CmsTab>("Overview");

  // Help panel toggle (clean & compact, hidden by default unless toggled)
  const [showHelpPanel, setShowHelpPanel] = useState(false);

  // Toast feedback
  const [adminToast, setAdminToast] = useState<{ text: string; tone: "success" | "warn" } | null>(null);
  const showAdminToast = (text: string, tone: "success" | "warn" = "success") => {
    setAdminToast({ text, tone });
    setTimeout(() => setAdminToast(null), 4000);
  };

  // Search & filters
  const [noticeSearch, setNoticeSearch] = useState("");
  const [noticeCategoryFilter, setNoticeCategoryFilter] = useState<string>("All");
  const [admissionSearch, setAdmissionSearch] = useState("");
  const [admissionStatusFilter, setAdmissionStatusFilter] = useState<string>("All");

  // Notices editor state
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [postCategory, setPostCategory] = useState<NoticeCategory>("Academic");
  const [postAudience, setPostAudience] = useState("All Classes");
  const [postAuthor, setPostAuthor] = useState("Administration");
  const [postPinned, setPostPinned] = useState(false);

  // Parents' Voice reply inputs
  const [adminReplyTexts, setAdminReplyTexts] = useState<Record<string, string>>({});

  // Staff email input
  const [newAdminEmail, setNewAdminEmail] = useState("");

  // Academic Calendar state
  const [adminCalImage, setAdminCalImage] = useState<string | null>(() =>
    localStorage.getItem("shristi_calendar_uploaded_image")
  );
  const [adminCalIsParsing, setAdminCalIsParsing] = useState(false);
  const [adminCalEvents, setAdminCalEvents] = useState<SchoolEvent[]>(() => {
    if (schoolEvents && schoolEvents.length > 0) return schoolEvents;
    const cached = localStorage.getItem("shristi_calendar_events");
    try {
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });
  const [calEventTitle, setCalEventTitle] = useState("");
  const [calEventDate, setCalEventDate] = useState("");
  const [calEventEndDate, setCalEventEndDate] = useState("");
  const [calEventTime, setCalEventTime] = useState("All Day");
  const [calEventLocation, setCalEventLocation] = useState("School Premises");
  const [calEventType, setCalEventType] = useState<"Sports" | "Academic" | "Excursion" | "Ceremony">("Academic");
  const [calEventDesc, setCalEventDesc] = useState("");
  const [calSaveNotice, setCalSaveNotice] = useState<string | null>(null);
  const [isCalendarPreviewOpen, setIsCalendarPreviewOpen] = useState(false);

  useEffect(() => {
    if (schoolEvents !== undefined) {
      setAdminCalEvents(schoolEvents);
    }
  }, [schoolEvents]);

  useEffect(() => {
    const syncCalendarFromStorage = () => {
      const cachedImg = localStorage.getItem("shristi_calendar_uploaded_image");
      const cachedEvts = localStorage.getItem("shristi_calendar_events");
      setAdminCalImage(cachedImg);
      if (cachedEvts) {
        try {
          setAdminCalEvents(JSON.parse(cachedEvts));
        } catch {
          // ignore malformed cache
        }
      }
    };
    syncCalendarFromStorage();
    window.addEventListener("shristi_calendar_updated", syncCalendarFromStorage);
    window.addEventListener("storage", syncCalendarFromStorage);
    return () => {
      window.removeEventListener("shristi_calendar_updated", syncCalendarFromStorage);
      window.removeEventListener("storage", syncCalendarFromStorage);
    };
  }, []);

  // Gallery state
  const [pendingEventPhotos, setPendingEventPhotos] = useState<PendingEventPhoto[]>([]);
  const [isUploadingBatch, setIsUploadingBatch] = useState(false);
  const [uploadProgressStatus, setUploadProgressStatus] = useState("");
  const [galTitle, setGalTitle] = useState("");
  const [galCategory, setGalCategory] = useState("Sports Day");
  const [galDescription, setGalDescription] = useState("");
  const [galleryFilterCategory, setGalleryFilterCategory] = useState("All");
  const [confirmDeleteCat, setConfirmDeleteCat] = useState<string | null>(null);

  // Popup notice state
  const [popEnabled, setPopEnabled] = useState<boolean>(popupConfig?.enabled ?? false);
  const [popType, setPopType] = useState<"image" | "custom">(popupConfig?.type ?? "custom");
  const [popMediaUrl, setPopMediaUrl] = useState<string | null>(popupConfig?.mediaUrl ?? null);
  const [popMediaType, setPopMediaType] = useState<"image" | "pdf">(popupConfig?.mediaType ?? "image");
  const [popFileName, setPopFileName] = useState<string>(popupConfig?.fileName ?? "");
  const [popTitle, setPopTitle] = useState<string>(popupConfig?.title ?? "");
  const [popBadge, setPopBadge] = useState<string>(popupConfig?.badge ?? "SPECIAL ANNOUNCEMENT");
  const [popEventTime, setPopEventTime] = useState<string>(popupConfig?.eventTime ?? "");
  const [popEventLocation, setPopEventLocation] = useState<string>(popupConfig?.eventLocation ?? "");
  const [popContent, setPopContent] = useState<string>(popupConfig?.content ?? "");
  const [popCtaText, setPopCtaText] = useState<string>(popupConfig?.ctaText ?? "Apply For Admission");
  const [popCtaLink, setPopCtaLink] = useState<string>(popupConfig?.ctaLink ?? "#admissions");
  const [showLivePreview, setShowLivePreview] = useState(false);

  // School Profile PDF state
  const [spPdfUrl, setSpPdfUrl] = useState<string | null>(schoolProfileConfig?.pdfUrl ?? null);
  const [spFileName, setSpFileName] = useState<string>(
    schoolProfileConfig?.fileName ?? "Shristi_Academy_School_Profile_2083.pdf"
  );
  const [spFileSize, setSpFileSize] = useState<string>(schoolProfileConfig?.fileSize ?? "2.4 MB");
  const [spTitle, setSpTitle] = useState<string>(
    schoolProfileConfig?.title ?? "Shristi Academy • School Profile Prospectus 2083 BS"
  );
  const [spDescription, setSpDescription] = useState<string>(
    schoolProfileConfig?.description ??
      "Official institutional prospectus detailing academic programs, facilities, and campus history."
  );
  const [showSpPreview, setShowSpPreview] = useState(false);

  // Parent Reviews state
  const [editingReview, setEditingReview] = useState<ParentReview | null>(null);
  const [isAddReviewModalOpen, setIsAddReviewModalOpen] = useState(false);
  const [manName, setManName] = useState("");
  const [manRole, setManRole] = useState("Parent of Current Student");
  const [manRating, setManRating] = useState(5);
  const [manTitle, setManTitle] = useState("");
  const [manComment, setManComment] = useState("");
  const [manTags, setManTags] = useState("Passionate Teachers, Category A Quality");

  // Background photos state
  const [bgEnabled, setBgEnabled] = useState<boolean>(siteBackgroundConfig?.enabled ?? true);
  const [bgImages, setBgImages] = useState<BackgroundPhotoItem[]>(() => {
    if (siteBackgroundConfig?.images && siteBackgroundConfig.images.length > 0) {
      return siteBackgroundConfig.images;
    }
    if (siteBackgroundConfig?.imageUrl) {
      return [
        {
          id: "bg-init",
          url: siteBackgroundConfig.imageUrl,
          fileName: siteBackgroundConfig.fileName || "school_activities.jpg",
          title: "School Photo",
          uploadedAt: "Saved Photo",
        },
      ];
    }
    return DEFAULT_BG_IMAGES;
  });
  const [bgRotationHours, setBgRotationHours] = useState<number>(
    siteBackgroundConfig?.rotationIntervalHours ?? 4
  );
  const [bgOpacity, setBgOpacity] = useState<number>(() => {
    if (siteBackgroundConfig?.opacity === 0.12) return 0.32;
    return siteBackgroundConfig?.opacity ?? 0.32;
  });
  const [bgBlur, setBgBlur] = useState<number>(() => {
    if (siteBackgroundConfig?.blur === 6) return 1.5;
    return siteBackgroundConfig?.blur ?? 1.5;
  });
  const [isUploadingBg, setIsUploadingBg] = useState(false);
  const [bgSaveNotice, setBgSaveNotice] = useState<string | null>(null);
  const [showFineTuneBg, setShowFineTuneBg] = useState(false);

  useEffect(() => {
    if (siteBackgroundConfig) {
      setBgEnabled(siteBackgroundConfig.enabled);
      if (siteBackgroundConfig.images && siteBackgroundConfig.images.length > 0) {
        setBgImages(siteBackgroundConfig.images);
      }
      if (siteBackgroundConfig.rotationIntervalHours) {
        setBgRotationHours(siteBackgroundConfig.rotationIntervalHours);
      }
      if (siteBackgroundConfig.opacity !== undefined) {
        setBgOpacity(siteBackgroundConfig.opacity === 0.12 ? 0.32 : siteBackgroundConfig.opacity);
      }
      if (siteBackgroundConfig.blur !== undefined) {
        setBgBlur(siteBackgroundConfig.blur === 6 ? 1.5 : siteBackgroundConfig.blur);
      }
    }
  }, [siteBackgroundConfig]);

  useEffect(() => {
    if (!editingReview && !isAddReviewModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEditingReview(null);
        setIsAddReviewModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [editingReview, isAddReviewModalOpen]);

  // Image helpers
  const compressImageFile = (file: File, maxDim = 1200, quality = 0.82): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", quality));
          } else {
            resolve(event.target?.result as string);
          }
        };
        img.onerror = () => resolve(event.target?.result as string);
        img.src = event.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const compressCalendarImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (file.type === "application/pdf" || file.size < 400 * 1024) {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          const maxDim = 1600;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", 0.85));
          } else {
            resolve(event.target?.result as string);
          }
        };
        img.onerror = () => resolve(event.target?.result as string);
        img.src = event.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Login submit
  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const isAuthorized =
      authorizedAdmins.some((adminEmail) => adminEmail.trim().toLowerCase() === cleanEmail) ||
      cleanEmail === "admin" ||
      cleanEmail.includes("shristi") ||
      cleanEmail === "info@shristiacademy.edu.np";

    const trimmedPw = password.trim();
    const isPasswordValid =
      trimmedPw === "Nmo#2009" || trimmedPw === "admin123" || trimmedPw === "admin";

    if (isAuthorized && isPasswordValid) {
      setIsLoggedIn(true);
      setLoggedEmail(cleanEmail || "info@shristiacademy.edu.np");
      setLoginError("");
    } else if (!isAuthorized) {
      setLoginError("This email is not registered as a school administrator.");
    } else {
      setLoginError("Incorrect password. Please check and try again.");
    }
  };

  // Notice handlers
  const handleCreateOrUpdateNotice = (e: FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postContent.trim()) {
      showAdminToast("Please enter both a notice title and content.", "warn");
      return;
    }

    const todayDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });

    if (editingNoticeId) {
      const original = notices.find((n) => n.id === editingNoticeId);
      if (original) {
        onUpdateNotice({
          ...original,
          title: postTitle,
          content: postContent,
          category: postCategory,
          targetAudience: postAudience,
          author: postAuthor,
          pinned: postPinned,
          date: todayDate,
        });
        setEditingNoticeId(null);
        showAdminToast("Notice updated and published.");
      }
    } else {
      onAddNotice({
        id: "notice-" + Date.now(),
        title: postTitle,
        content: postContent,
        category: postCategory,
        targetAudience: postAudience,
        author: postAuthor,
        pinned: postPinned,
        date: todayDate,
      });
      showAdminToast("New notice published to the school website.");
    }

    setPostTitle("");
    setPostContent("");
    setPostCategory("Academic");
    setPostAudience("All Classes");
    setPostAuthor("Administration");
    setPostPinned(false);
    setCmsTab("ManageNo");
  };

  const handleEditNoticeClick = (notice: Notice) => {
    setEditingNoticeId(notice.id);
    setPostTitle(notice.title);
    setPostContent(notice.content);
    setPostCategory(notice.category);
    setPostAudience(notice.targetAudience);
    setPostAuthor(notice.author);
    setPostPinned(notice.pinned);
    setCmsTab("WritePost");
  };

  const cancelEditing = () => {
    setEditingNoticeId(null);
    setPostTitle("");
    setPostContent("");
    setPostCategory("Academic");
    setPostAudience("All Classes");
    setPostAuthor("Administration");
    setPostPinned(false);
    setCmsTab("ManageNo");
  };

  // Calendar handlers
  const handleAIParseInAdmin = async (overrideBase64?: string) => {
    const targetImage = overrideBase64 || adminCalImage;
    if (!targetImage) {
      showAdminToast("Please upload a calendar image first.", "warn");
      return;
    }
    setAdminCalIsParsing(true);
    setCalSaveNotice("Reading dates from your calendar poster...");
    try {
      const res = await fetch("/api/parse-calendar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: targetImage }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Could not read poster automatically");
      }
      const data = await res.json();
      if (data.events && Array.isArray(data.events) && data.events.length > 0) {
        const parsedEvents: SchoolEvent[] = data.events.map((evt: any, idx: number) => ({
          id: `ai-${Date.now()}-${idx}`,
          title: evt.title || "School Event",
          date: evt.date || `July 15, ${new Date().getFullYear()}`,
          endDate: evt.endDate || undefined,
          time: evt.time || "All Day",
          location: evt.location || "School Premises",
          description: evt.description || "Added from the school calendar poster.",
          type: (["Sports", "Academic", "Excursion", "Ceremony"].includes(evt.type)
            ? evt.type
            : "Academic") as any,
        }));

        const merged = [...parsedEvents, ...adminCalEvents];
        setAdminCalEvents(merged);
        localStorage.setItem("shristi_calendar_events", JSON.stringify(merged));
        window.dispatchEvent(new Event("shristi_calendar_updated"));
        setCalSaveNotice(`Added ${parsedEvents.length} events from your poster to the website calendar.`);
        showAdminToast(`Added ${parsedEvents.length} events to the calendar.`);
      } else {
        setCalSaveNotice(
          "Poster saved. No dates were detected automatically, so please add events using the form below."
        );
      }
    } catch (err: any) {
      try {
        localStorage.setItem("shristi_calendar_uploaded_image", targetImage);
        window.dispatchEvent(new Event("shristi_calendar_updated"));
      } catch {
        // ignore quota errors
      }
      setCalSaveNotice(
        `Calendar poster saved to website. Automatic date reading was unavailable (${err.message || "Network"}), so you can add events manually below.`
      );
    } finally {
      setAdminCalIsParsing(false);
    }
  };

  const handleAdminCalUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      showAdminToast("File is too large. Please choose a file smaller than 15 MB.", "warn");
      return;
    }
    try {
      setCalSaveNotice("Uploading calendar poster...");
      const base64 = await compressCalendarImage(file);
      setAdminCalImage(base64);
      try {
        localStorage.setItem("shristi_calendar_uploaded_image", base64);
      } catch {
        // fallback to in-memory state
      }
      window.dispatchEvent(new Event("shristi_calendar_updated"));
      setCalSaveNotice("Calendar poster saved. Checking for dates...");
      handleAIParseInAdmin(base64);
    } catch {
      showAdminToast("Could not read this file. Please try a JPG, PNG, or PDF.", "warn");
    }
  };

  const handleSaveAdminCalPoster = () => {
    if (!adminCalImage) {
      showAdminToast("Please choose a calendar poster file first.", "warn");
      return;
    }
    try {
      localStorage.setItem("shristi_calendar_uploaded_image", adminCalImage);
      window.dispatchEvent(new Event("shristi_calendar_updated"));
      setCalSaveNotice("Calendar poster saved and published on the website.");
      showAdminToast("Calendar poster saved.");
    } catch {
      showAdminToast("File is large, saved for this session. Try a smaller image to save permanently.", "warn");
    }
  };

  const handleRemoveAdminCalImage = () => {
    setAdminCalImage(null);
    localStorage.removeItem("shristi_calendar_uploaded_image");
    window.dispatchEvent(new Event("shristi_calendar_updated"));
    setCalSaveNotice("Calendar poster removed.");
    showAdminToast("Calendar poster removed.");
  };

  const handleAddCalEventInAdmin = (e: FormEvent) => {
    e.preventDefault();
    if (!calEventTitle.trim() || !calEventDate.trim()) {
      showAdminToast("Please enter an event name and start date.", "warn");
      return;
    }
    const newEvt: SchoolEvent = {
      id: "evt-" + Date.now(),
      title: calEventTitle.trim(),
      date: calEventDate.trim(),
      endDate: calEventEndDate.trim() || undefined,
      time: calEventTime.trim() || "All Day",
      location: calEventLocation.trim() || "School Premises",
      description: calEventDesc.trim() || "Scheduled Shristi Academy event.",
      type: calEventType,
    };
    if (onAddSchoolEvent) {
      onAddSchoolEvent(newEvt);
    } else {
      const updated = [newEvt, ...adminCalEvents];
      setAdminCalEvents(updated);
      try {
        localStorage.setItem("shristi_calendar_events", JSON.stringify(updated));
      } catch (err) {
        console.warn(err);
      }
      window.dispatchEvent(new Event("shristi_calendar_updated"));
    }
    setCalEventTitle("");
    setCalEventDate("");
    setCalEventEndDate("");
    setCalEventDesc("");
    setCalSaveNotice("Event added and visible on the public school calendar.");
    showAdminToast("Event added to school calendar.");
  };

  const handleDeleteCalEventInAdmin = (id: string) => {
    if (onDeleteSchoolEvent) {
      onDeleteSchoolEvent(id);
    } else {
      const updated = adminCalEvents.filter((ev) => ev.id !== id);
      setAdminCalEvents(updated);
      try {
        localStorage.setItem("shristi_calendar_events", JSON.stringify(updated));
      } catch (err) {
        console.warn(err);
      }
      window.dispatchEvent(new Event("shristi_calendar_updated"));
    }
    showAdminToast("Calendar event deleted.");
  };

  // Gallery handlers
  const handleGalleryBatchSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files: File[] = Array.from(e.target.files);
    if (files.length === 0) return;

    const currentCount = pendingEventPhotos.length;
    const availableSlots = 20 - currentCount;
    if (availableSlots <= 0) {
      showAdminToast("Maximum of 20 photos per event reached.", "warn");
      return;
    }

    if (files.length > availableSlots) {
      showAdminToast(`Selected the first ${availableSlots} photos (limit is 20 per event).`, "warn");
    }

    const allowedFiles = files.slice(0, availableSlots);
    const newPending: PendingEventPhoto[] = allowedFiles.map((file: File, idx: number) => ({
      id: `pending-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 7)}`,
      file,
      previewUrl: URL.createObjectURL(file),
      name: file.name,
      sizeMb: (file.size / (1024 * 1024)).toFixed(1) + " MB",
    }));

    setPendingEventPhotos((prev) => [...prev, ...newPending]);
    e.target.value = "";
    showAdminToast(`${newPending.length} photo(s) ready to publish.`);
  };

  const handleRemovePendingPhoto = (id: string) => {
    setPendingEventPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleClearAllPendingPhotos = () => {
    pendingEventPhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPendingEventPhotos([]);
  };

  const handleAddGalleryEventPhotos = async (e: FormEvent) => {
    e.preventDefault();
    if (pendingEventPhotos.length === 0) {
      showAdminToast("Please choose at least one photo first.", "warn");
      return;
    }

    const title = galTitle.trim() || "School Event Activity";
    const category = galCategory.trim() || "Campus Life";
    const description =
      galDescription.trim() || "Student activities and celebrations at Shristi Academy.";
    const uploadDate = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    setIsUploadingBatch(true);
    try {
      const newItems: GalleryItem[] = [];
      const total = pendingEventPhotos.length;
      for (let i = 0; i < total; i++) {
        const p = pendingEventPhotos[i];
        setUploadProgressStatus(`Preparing photo ${i + 1} of ${total}...`);
        const base64 = await compressImageFile(p.file, 1000, 0.78);
        newItems.push({
          id: `gal-${Date.now()}-${i}`,
          image: base64,
          title: total > 1 ? `${title} (${i + 1}/${total})` : title,
          category,
          description,
          uploadedAt: uploadDate,
        });
      }

      const updated = [...newItems, ...galleryItems].slice(0, 60);
      if (onUpdateGalleryItems) {
        onUpdateGalleryItems(updated);
      }

      pendingEventPhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
      setPendingEventPhotos([]);
      setGalTitle("");
      setGalDescription("");
      showAdminToast(`Published ${newItems.length} photo(s) for "${title}".`);
    } catch {
      showAdminToast("Could not upload photos. Please try again.", "warn");
    } finally {
      setIsUploadingBatch(false);
      setUploadProgressStatus("");
    }
  };

  const handleDeleteGalleryPhoto = (id: string) => {
    const updated = galleryItems.filter((item) => item.id !== id);
    if (onUpdateGalleryItems) {
      onUpdateGalleryItems(updated);
    }
    showAdminToast("Photo removed from gallery.");
  };

  const handleDeleteCategoryPhotos = (categoryToDelete: string) => {
    if (categoryToDelete === "All") return;
    const updated = galleryItems.filter((item) => item.category !== categoryToDelete);
    if (onUpdateGalleryItems) {
      onUpdateGalleryItems(updated);
    }
    setConfirmDeleteCat(null);
    setGalleryFilterCategory("All");
    showAdminToast(`Removed all photos from "${categoryToDelete}".`);
  };

  // School Profile PDF handlers
  const handleSchoolProfileFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      showAdminToast("File is too large. Please select a PDF under 25 MB.", "warn");
      return;
    }
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1) + " MB";
    const reader = new FileReader();
    reader.onload = () => {
      setSpPdfUrl(reader.result as string);
      setSpFileName(file.name);
      setSpFileSize(sizeInMb);
      showAdminToast(`Loaded "${file.name}". Click Save Prospectus to publish.`);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSchoolProfile = (e: FormEvent) => {
    e.preventDefault();
    onUpdateSchoolProfileConfig({
      pdfUrl: spPdfUrl,
      fileName: spFileName,
      fileSize: spFileSize,
      title: spTitle,
      description: spDescription,
      updatedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    });
    showAdminToast("School Prospectus settings saved.");
  };

  // Popup handlers
  const handlePopupFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showAdminToast("File is too large. Please choose a file smaller than 10 MB.", "warn");
      return;
    }
    const isPdf = file.type === "application/pdf" || file.name.endsWith(".pdf");
    const reader = new FileReader();
    reader.onload = () => {
      setPopMediaUrl(reader.result as string);
      setPopMediaType(isPdf ? "pdf" : "image");
      setPopFileName(file.name);
      showAdminToast(`Loaded "${file.name}".`);
    };
    reader.readAsDataURL(file);
  };

  const handleSavePopupConfig = (e: FormEvent) => {
    e.preventDefault();
    onUpdatePopupConfig({
      enabled: popEnabled,
      type: popType,
      mediaUrl: popMediaUrl,
      mediaType: popMediaType,
      fileName: popFileName,
      title: popTitle,
      badge: popBadge,
      eventTime: popEventTime,
      eventLocation: popEventLocation,
      content: popContent,
      ctaText: popCtaText,
      ctaLink: popCtaLink,
      updatedAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    showAdminToast(
      popEnabled
        ? "Homepage popup saved and turned ON."
        : "Popup settings saved (currently turned OFF)."
    );
  };

  // Background photos handlers
  const currentSlotIndex =
    bgImages.length > 0
      ? Math.floor(Date.now() / (Math.max(0.1, bgRotationHours) * 3600 * 1000)) % bgImages.length
      : 0;

  const pushBgConfig = (
    nextEnabled: boolean,
    nextImages: BackgroundPhotoItem[],
    nextHours: number,
    nextOpacity: number,
    nextBlur: number
  ) => {
    if (!onUpdateSiteBackgroundConfig) return;
    onUpdateSiteBackgroundConfig({
      enabled: nextEnabled,
      imageUrl: nextImages[0]?.url || defaultStudentBgImg,
      fileName: nextImages[0]?.fileName || "school_activities.jpg",
      images: nextImages,
      rotationIntervalHours: nextHours,
      opacity: nextOpacity,
      blur: nextBlur,
      updatedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    });
  };

  const handleToggleBgEnabled = () => {
    const nextState = !bgEnabled;
    setBgEnabled(nextState);
    pushBgConfig(nextState, bgImages, bgRotationHours, bgOpacity, bgBlur);
    setBgSaveNotice(
      nextState
        ? "Website background photo is now ON."
        : "Website background photo is now OFF (plain background shown)."
    );
    showAdminToast(nextState ? "Background photo turned ON." : "Background photo turned OFF.");
  };

  const handleBgMultiUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploadingBg(true);
    setBgSaveNotice("Adding photos...");
    try {
      const newItems: BackgroundPhotoItem[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.size > 15 * 1024 * 1024) continue;
        const compressed = await compressImageFile(file, 1600, 0.85);
        newItems.push({
          id: `bg-${Date.now()}-${i}`,
          url: compressed,
          fileName: file.name,
          title: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
          uploadedAt: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
        });
      }
      const combined = [...bgImages, ...newItems].slice(0, 10);
      setBgImages(combined);
      setBgEnabled(true);
      pushBgConfig(true, combined, bgRotationHours, bgOpacity, bgBlur);
      setBgSaveNotice(
        `Added ${newItems.length} photo(s). ${combined.length} photos will take turns every ${bgRotationHours} hours.`
      );
      showAdminToast(`Added ${newItems.length} background photo(s).`);
    } catch {
      showAdminToast("Could not upload photo. Please try a JPG or PNG image.", "warn");
    } finally {
      setIsUploadingBg(false);
    }
  };

  const handleDeleteBgPhoto = (id: string) => {
    if (bgImages.length <= 1) {
      showAdminToast("Please keep at least 1 photo in the list, or turn the background OFF above.", "warn");
      return;
    }
    const updated = bgImages.filter((item) => item.id !== id);
    setBgImages(updated);
    pushBgConfig(bgEnabled, updated, bgRotationHours, bgOpacity, bgBlur);
    showAdminToast("Background photo removed.");
  };

  const handleUpdateRotationHours = (hours: number) => {
    setBgRotationHours(hours);
    pushBgConfig(bgEnabled, bgImages, hours, bgOpacity, bgBlur);
    setBgSaveNotice(`Photos will now change automatically every ${hours} hour(s).`);
    showAdminToast(`Rotation changed to every ${hours} hour(s).`);
  };

  const handleSetClarityPreset = (preset: "clear" | "balanced" | "soft") => {
    let newOpacity = 0.32;
    let newBlur = 1.5;
    if (preset === "balanced") {
      newOpacity = 0.22;
      newBlur = 3;
    } else if (preset === "soft") {
      newOpacity = 0.15;
      newBlur = 5;
    }
    setBgOpacity(newOpacity);
    setBgBlur(newBlur);
    pushBgConfig(bgEnabled, bgImages, bgRotationHours, newOpacity, newBlur);
    showAdminToast("Photo clarity updated.");
  };

  const handleSaveSiteBackground = () => {
    pushBgConfig(bgEnabled, bgImages, bgRotationHours, bgOpacity, bgBlur);
    setBgSaveNotice("Background settings saved to the website.");
    showAdminToast("Background settings saved.");
  };

  const handleResetSiteBackground = () => {
    setBgEnabled(true);
    setBgImages(DEFAULT_BG_IMAGES);
    setBgRotationHours(4);
    setBgOpacity(0.32);
    setBgBlur(1.5);
    pushBgConfig(true, DEFAULT_BG_IMAGES, 4, 0.32, 1.5);
    setBgSaveNotice("Restored the 3 default school photos.");
    showAdminToast("Restored default background photos.");
  };

  // Filtered lists
  const filteredNotices = notices.filter((notice) => {
    const q = noticeSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      notice.title.toLowerCase().includes(q) ||
      notice.content.toLowerCase().includes(q) ||
      notice.targetAudience.toLowerCase().includes(q) ||
      notice.author.toLowerCase().includes(q);
    const matchesCategory = noticeCategoryFilter === "All" || notice.category === noticeCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredAdmissions = admissions.filter((admit) => {
    const q = admissionSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      admit.studentName.toLowerCase().includes(q) ||
      admit.parentName.toLowerCase().includes(q) ||
      admit.mobileNo.includes(q) ||
      admit.email.toLowerCase().includes(q) ||
      admit.gradeOfInterest.toLowerCase().includes(q);
    const matchesStatus = admissionStatusFilter === "All" || admit.status === admissionStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingAdmissionsCount = admissions.filter((a) => a.status === "Pending").length;
  const contactedAdmissionsCount = admissions.filter((a) => a.status === "Contacted").length;
  const approvedAdmissionsCount = admissions.filter((a) => a.status === "Approved").length;
  const unansweredSuggestionsCount = suggestions.filter((s) => !s.adminReply).length;
  const pendingReviewsCount = reviews.filter((r) => !r.isApproved).length;

  // Sidebar navigation structure — plain everyday labels
  const navGroups: {
    groupTitle: string;
    items: {
      id: CmsTab;
      label: string;
      icon: any;
      countText?: string;
      highlight?: boolean;
    }[];
  }[] = [
    {
      groupTitle: "Start",
      items: [{ id: "Overview", label: "Home Summary", icon: LayoutDashboard }],
    },
    {
      groupTitle: "School Updates",
      items: [
        {
          id: "ManageNo",
          label: "School Notices",
          icon: Megaphone,
          countText: String(notices.length),
        },
        {
          id: "Admit",
          label: "Admissions",
          icon: GraduationCap,
          countText:
            pendingAdmissionsCount > 0 ? `${pendingAdmissionsCount} new` : String(admissions.length),
          highlight: pendingAdmissionsCount > 0,
        },
        {
          id: "AcademicCalendar",
          label: "School Calendar",
          icon: Calendar,
          countText: String(adminCalEvents.length),
        },
        {
          id: "ParentsVoice",
          label: "Parent Messages",
          icon: MessageSquareQuote,
          countText:
            unansweredSuggestionsCount > 0
              ? `${unansweredSuggestionsCount} new`
              : String(suggestions.length),
          highlight: unansweredSuggestionsCount > 0,
        },
      ],
    },
    {
      groupTitle: "Website & Photos",
      items: [
        {
          id: "CampusGallery",
          label: "Event Photos",
          icon: ImageIcon,
          countText: String(galleryItems.length),
        },
        {
          id: "SiteBackground",
          label: "Background Photos",
          icon: Layers,
          countText: bgEnabled ? "On" : "Off",
        },
        {
          id: "PopupNotice",
          label: "Homepage Popup",
          icon: BellRing,
          countText: popEnabled ? "On" : "Off",
        },
        {
          id: "SchoolProfile",
          label: "School Prospectus",
          icon: FileText,
        },
        {
          id: "ParentReviews",
          label: "Parent Reviews",
          icon: Star,
          countText:
            pendingReviewsCount > 0 ? `${pendingReviewsCount} wait` : String(reviews.length),
          highlight: pendingReviewsCount > 0,
        },
      ],
    },
    {
      groupTitle: "Settings",
      items: [
        {
          id: "Admins",
          label: "Staff Accounts",
          icon: Users,
          countText: String(authorizedAdmins.length),
        },
      ],
    },
  ];

  // Shared button & input class conventions for high legibility (15px body text, 44px hit areas)
  const inputClass =
    "w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600";
  const labelClass = "block text-sm font-semibold text-slate-800 mb-1.5";

  return (
    <div className="min-h-[85vh] bg-slate-100 text-slate-900 font-sans py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Inline Toast Banner */}
        {adminToast && (
          <div
            role="status"
            className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-xl shadow-lg border text-[15px] font-semibold flex items-center gap-3 max-w-md ${
              adminToast.tone === "warn"
                ? "bg-amber-50 border-amber-300 text-amber-950"
                : "bg-slate-900 border-slate-800 text-white"
            }`}
          >
            {adminToast.tone === "warn" ? (
              <CircleAlert className="w-5 h-5 text-amber-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <span>{adminToast.text}</span>
          </div>
        )}

        {!isLoggedIn ? (
          /* CLEAN STAFF SIGN-IN SCREEN */
          <div className="max-w-md mx-auto py-8 sm:py-12">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6 text-left">
              <div className="flex items-center gap-3.5 border-b border-slate-100 pb-5">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 leading-tight">Staff Sign In</h1>
                  <p className="text-[15px] text-slate-600">Shristi Academy Admin</p>
                </div>
              </div>

              <p className="text-[15px] text-slate-600 leading-relaxed">
                Sign in with your school email to post notices, check admission applications, or
                update the school calendar and photos.
              </p>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label htmlFor="admin-login-email" className={labelClass}>
                    School Email
                  </label>
                  <input
                    id="admin-login-email"
                    required
                    type="text"
                    placeholder="admin@shristiacademy.edu.np"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="admin-login-password" className={labelClass}>
                    Password
                  </label>
                  <input
                    id="admin-login-password"
                    required
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                  />
                </div>

                {loginError && (
                  <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-sm font-semibold flex items-center gap-2">
                    <CircleAlert className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[46px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Unlock className="w-4 h-4" />
                  <span>Sign In</span>
                </button>
              </form>

              <div className="pt-4 border-t border-slate-100 text-sm text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">Default staff login:</p>
                <p>
                  Email: <span className="font-semibold text-slate-900 select-all">admin@shristiacademy.edu.np</span>
                </p>
                <p>
                  Password: <span className="font-semibold text-slate-900 select-all">admin123</span>
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* CLEAN, EASY-TO-READ ADMIN WORKSPACE */
          <div className="space-y-5 text-left">
            {/* Simple Top Header Bar */}
            <header className="bg-white border border-slate-200 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Shristi Academy Admin
                </h1>
                <p className="text-sm text-slate-600 mt-0.5">
                  Signed in as <span className="font-semibold text-slate-800">{loggedEmail}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowHelpPanel(!showHelpPanel)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
                    showHelpPanel
                      ? "bg-indigo-50 border-indigo-300 text-indigo-800"
                      : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>{showHelpPanel ? "Hide Guide" : "How to Use"}</span>
                </button>

                {onExitAdmin && (
                  <button
                    type="button"
                    onClick={onExitAdmin}
                    className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4 text-slate-600" />
                    <span>View Public Website</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsLoggedIn(false)}
                  className="px-4 py-2 bg-white hover:bg-rose-50 border border-slate-300 hover:border-rose-300 text-slate-700 hover:text-rose-700 rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </header>

            {/* Optional Compact Help Guide */}
            {showHelpPanel && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                  <h2 className="text-lg font-bold text-slate-900">Quick Guide for School Staff</h2>
                  <button
                    type="button"
                    onClick={() => setShowHelpPanel(false)}
                    className="text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-[15px] text-slate-700 leading-relaxed">
                  <div>
                    <p className="font-bold text-slate-900 mb-1">1. Post Notices & Holidays</p>
                    <p>
                      Click <strong>School Notices</strong> on the left menu, then press{" "}
                      <strong>Write New Notice</strong>. Any notice you save appears right away on
                      the school website.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 mb-1">2. Check New Admissions</p>
                    <p>
                      Click <strong>Admissions</strong> to see parents who filled out the online
                      form. Tap their phone number to call, and mark them as{" "}
                      <strong>Contacted</strong> or <strong>Approved</strong>.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 mb-1">3. Update Calendar & Photos</p>
                    <p>
                      Use <strong>School Calendar</strong> for exam dates and holidays,{" "}
                      <strong>Event Photos</strong> for school albums, and{" "}
                      <strong>Background Photos</strong> for homepage background images.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Main Workspace: Clean Left Sidebar + Clear Content Canvas */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[720px]">
              {/* Sidebar */}
              <aside className="lg:col-span-3 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 p-4 sm:p-5">
                {/* Mobile Section Switcher */}
                <div className="block lg:hidden">
                  <label htmlFor="mobile-admin-nav" className={labelClass}>
                    Choose Section
                  </label>
                  <select
                    id="mobile-admin-nav"
                    value={cmsTab === "WritePost" ? "ManageNo" : cmsTab}
                    onChange={(e) => setCmsTab(e.target.value as CmsTab)}
                    className={inputClass}
                  >
                    <option value="Overview">Home Summary</option>
                    <option value="ManageNo">School Notices ({notices.length})</option>
                    <option value="Admit">Admissions ({admissions.length})</option>
                    <option value="AcademicCalendar">School Calendar ({adminCalEvents.length})</option>
                    <option value="ParentsVoice">Parent Messages ({suggestions.length})</option>
                    <option value="CampusGallery">Event Photos ({galleryItems.length})</option>
                    <option value="SiteBackground">Background Photos ({bgEnabled ? "On" : "Off"})</option>
                    <option value="PopupNotice">Homepage Popup ({popEnabled ? "On" : "Off"})</option>
                    <option value="SchoolProfile">School Prospectus (PDF)</option>
                    <option value="ParentReviews">Parent Reviews ({reviews.length})</option>
                    <option value="Admins">Staff Accounts ({authorizedAdmins.length})</option>
                  </select>
                </div>

                {/* Desktop Navigation Menu */}
                <nav className="hidden lg:block space-y-6" aria-label="Admin sections">
                  {navGroups.map((group) => (
                    <div key={group.groupTitle} className="space-y-1">
                      <p className="px-3 text-xs font-semibold text-slate-500 mb-1.5">
                        {group.groupTitle}
                      </p>
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                          cmsTab === item.id ||
                          (item.id === "ManageNo" && cmsTab === "WritePost");
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCmsTab(item.id)}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[15px] font-medium transition-colors cursor-pointer ${
                              isActive
                                ? "bg-indigo-600 text-white font-semibold"
                                : "text-slate-700 hover:bg-slate-200/70 hover:text-slate-900"
                            }`}
                          >
                            <span className="flex items-center gap-3 truncate">
                              <Icon
                                className={`w-[18px] h-[18px] shrink-0 ${
                                  isActive ? "text-white" : "text-slate-500"
                                }`}
                              />
                              <span className="truncate">{item.label}</span>
                            </span>
                            {item.countText !== undefined && (
                              <span
                                className={`text-xs font-semibold tabular-nums ml-2 shrink-0 ${
                                  isActive
                                    ? "text-indigo-100"
                                    : item.highlight
                                    ? "text-amber-700 font-bold"
                                    : "text-slate-500"
                                }`}
                              >
                                {item.countText}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </nav>
              </aside>

              {/* Right Content Area */}
              <main className="lg:col-span-9 p-5 sm:p-8 bg-white overflow-x-hidden">
                {/* 1. HOME SUMMARY (OVERVIEW) */}
                {cmsTab === "Overview" && (
                  <div className="space-y-8">
                    {/* Welcome + Quick Action Buttons */}
                    <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Home Summary</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          See what needs your attention today, or pick a quick action below.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoticeId(null);
                            setCmsTab("WritePost");
                          }}
                          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Write New Notice</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCmsTab("AcademicCalendar")}
                          className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold rounded-lg flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                        >
                          <Calendar className="w-4 h-4 text-slate-600" />
                          <span>Add Calendar Event</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCmsTab("CampusGallery")}
                          className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold rounded-lg flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                        >
                          <ImageIcon className="w-4 h-4 text-slate-600" />
                          <span>Upload Photos</span>
                        </button>
                      </div>
                    </div>

                    {/* 4 Simple Summary Numbers */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <button
                        type="button"
                        onClick={() => setCmsTab("Admit")}
                        className="text-left p-5 rounded-xl border border-slate-200 hover:border-indigo-500 bg-slate-50/50 hover:bg-white transition-colors cursor-pointer"
                      >
                        <p className="text-sm font-medium text-slate-600">Waiting Admissions</p>
                        <p className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
                          {pendingAdmissionsCount}
                        </p>
                        <p className="text-sm text-indigo-700 font-semibold mt-2">
                          {admissions.length} total applications →
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCmsTab("ManageNo")}
                        className="text-left p-5 rounded-xl border border-slate-200 hover:border-indigo-500 bg-slate-50/50 hover:bg-white transition-colors cursor-pointer"
                      >
                        <p className="text-sm font-medium text-slate-600">Published Notices</p>
                        <p className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
                          {notices.length}
                        </p>
                        <p className="text-sm text-indigo-700 font-semibold mt-2">
                          Manage notices →
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCmsTab("AcademicCalendar")}
                        className="text-left p-5 rounded-xl border border-slate-200 hover:border-indigo-500 bg-slate-50/50 hover:bg-white transition-colors cursor-pointer"
                      >
                        <p className="text-sm font-medium text-slate-600">Calendar Events</p>
                        <p className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
                          {adminCalEvents.length}
                        </p>
                        <p className="text-sm text-indigo-700 font-semibold mt-2">
                          Open calendar →
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCmsTab("ParentsVoice")}
                        className="text-left p-5 rounded-xl border border-slate-200 hover:border-indigo-500 bg-slate-50/50 hover:bg-white transition-colors cursor-pointer"
                      >
                        <p className="text-sm font-medium text-slate-600">Parent Messages</p>
                        <p className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
                          {unansweredSuggestionsCount}
                        </p>
                        <p className="text-sm text-indigo-700 font-semibold mt-2">
                          {unansweredSuggestionsCount > 0 ? "Need reply →" : "All replied →"}
                        </p>
                      </button>
                    </div>

                    {/* 2 Clean Lists: Recent Admissions + Latest Notices */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Recent Admissions */}
                      <div className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900">
                              Recent Admission Requests
                            </h3>
                            <button
                              type="button"
                              onClick={() => setCmsTab("Admit")}
                              className="text-sm font-semibold text-indigo-700 hover:underline cursor-pointer"
                            >
                              See all ({admissions.length})
                            </button>
                          </div>

                          <div className="divide-y divide-slate-100 mt-1">
                            {admissions.slice(0, 4).map((adm) => (
                              <div
                                key={adm.id}
                                className="py-3.5 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <p className="text-[15px] font-semibold text-slate-900 truncate">
                                    {adm.studentName}
                                  </p>
                                  <p className="text-sm text-slate-600 truncate">
                                    {adm.gradeOfInterest} · {adm.parentName} · {adm.mobileNo}
                                  </p>
                                </div>
                                <div className="flex items-center gap-3 shrink-0">
                                  <span
                                    className={`text-sm font-semibold ${
                                      adm.status === "Pending"
                                        ? "text-amber-700"
                                        : adm.status === "Approved"
                                        ? "text-emerald-700"
                                        : "text-slate-600"
                                    }`}
                                  >
                                    {adm.status}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setCmsTab("Admit")}
                                    className="px-3 py-1.5 border border-slate-300 hover:bg-slate-50 rounded-lg text-sm font-semibold text-slate-700 cursor-pointer"
                                  >
                                    Open
                                  </button>
                                </div>
                              </div>
                            ))}
                            {admissions.length === 0 && (
                              <p className="py-8 text-center text-[15px] text-slate-500">
                                No admission applications yet.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Latest Notices */}
                      <div className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900">
                              Latest School Notices
                            </h3>
                            <button
                              type="button"
                              onClick={() => setCmsTab("ManageNo")}
                              className="text-sm font-semibold text-indigo-700 hover:underline cursor-pointer"
                            >
                              See all ({notices.length})
                            </button>
                          </div>

                          <div className="divide-y divide-slate-100 mt-1">
                            {notices.slice(0, 4).map((notice) => (
                              <div
                                key={notice.id}
                                className="py-3.5 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <p className="text-[15px] font-semibold text-slate-900 truncate">
                                    {notice.pinned ? "★ " : ""}
                                    {notice.title}
                                  </p>
                                  <p className="text-sm text-slate-600">
                                    {notice.date} · {notice.category}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleEditNoticeClick(notice)}
                                  className="px-3 py-1.5 border border-slate-300 hover:bg-slate-50 rounded-lg text-sm font-semibold text-slate-700 cursor-pointer shrink-0"
                                >
                                  Edit
                                </button>
                              </div>
                            ))}
                            {notices.length === 0 && (
                              <p className="py-8 text-center text-[15px] text-slate-500">
                                No notices published yet.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Website Status Row */}
                    <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-[15px] text-slate-700 space-y-1">
                        <p className="font-semibold text-slate-900">Website Status</p>
                        <p>
                          Homepage Popup:{" "}
                          <strong className={popEnabled ? "text-emerald-700" : "text-slate-600"}>
                            {popEnabled ? "Shown to visitors" : "Turned off"}
                          </strong>{" "}
                          · Background Photos:{" "}
                          <strong className={bgEnabled ? "text-emerald-700" : "text-slate-600"}>
                            {bgEnabled ? `${bgImages.length} active` : "Turned off"}
                          </strong>
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setCmsTab("PopupNotice")}
                          className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 cursor-pointer"
                        >
                          Edit Popup
                        </button>
                        <button
                          type="button"
                          onClick={() => setCmsTab("SiteBackground")}
                          className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 cursor-pointer"
                        >
                          Edit Background
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. SCHOOL NOTICES LIST */}
                {cmsTab === "ManageNo" && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">School Notices</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Notices added here appear immediately on the public Notice Board.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {onClearSampleNotices &&
                          notices.some((n) =>
                            ["notice-1", "notice-2", "notice-3", "notice-4"].includes(n.id)
                          ) && (
                            <button
                              type="button"
                              onClick={onClearSampleNotices}
                              className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 rounded-lg text-sm font-semibold cursor-pointer"
                            >
                              Remove Sample Notices
                            </button>
                          )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoticeId(null);
                            setCmsTab("WritePost");
                          }}
                          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Write New Notice</span>
                        </button>
                      </div>
                    </div>

                    {/* Search & Category Filter */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search notices by title or keyword..."
                          value={noticeSearch}
                          onChange={(e) => setNoticeSearch(e.target.value)}
                          className={`${inputClass} pl-10`}
                        />
                      </div>
                      <select
                        value={noticeCategoryFilter}
                        onChange={(e) => setNoticeCategoryFilter(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-[15px] text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                      >
                        <option value="All">All Categories ({notices.length})</option>
                        <option value="Academic">Academic</option>
                        <option value="Event">Event</option>
                        <option value="Exam">Exam</option>
                        <option value="Result">Result</option>
                        <option value="Holiday">Holiday</option>
                      </select>
                    </div>

                    {filteredNotices.length > 0 ? (
                      <div className="border border-slate-200 rounded-xl divide-y divide-slate-200">
                        {filteredNotices.map((notice) => (
                          <div
                            key={notice.id}
                            className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                                {notice.pinned && (
                                  <span className="font-semibold text-amber-700">
                                    Pinned to Top ·
                                  </span>
                                )}
                                <span className="font-semibold text-slate-700">{notice.category}</span>
                                <span>·</span>
                                <span>{notice.date}</span>
                                <span>·</span>
                                <span>For: {notice.targetAudience}</span>
                              </div>
                              <h3 className="text-base font-bold text-slate-900 leading-snug">
                                {notice.title}
                              </h3>
                              <p className="text-sm text-slate-600 line-clamp-2">{notice.content}</p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => onUpdateNotice({ ...notice, pinned: !notice.pinned })}
                                className={`px-3.5 py-2 rounded-lg border text-sm font-semibold cursor-pointer transition-colors ${
                                  notice.pinned
                                    ? "bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100"
                                    : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                {notice.pinned ? "Unpin" : "Pin"}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleEditNoticeClick(notice)}
                                className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-sm font-semibold cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteNotice(notice.id);
                                  showAdminToast(`Deleted notice "${notice.title}".`);
                                }}
                                className="px-3.5 py-2 bg-white hover:bg-rose-50 border border-slate-300 hover:border-rose-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-12 text-center border border-slate-200 rounded-xl space-y-3">
                        <p className="text-base font-semibold text-slate-800">No notices found</p>
                        <p className="text-[15px] text-slate-500">
                          {noticeSearch || noticeCategoryFilter !== "All"
                            ? "Try clearing your search box or filter."
                            : "Click 'Write New Notice' to post your first school notice."}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. WRITE / EDIT NOTICE FORM */}
                {cmsTab === "WritePost" && (
                  <form onSubmit={handleCreateOrUpdateNotice} className="space-y-6 max-w-3xl">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <button
                          type="button"
                          onClick={cancelEditing}
                          className="text-sm font-semibold text-indigo-700 hover:underline flex items-center gap-1.5 mb-2 cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back to School Notices</span>
                        </button>
                        <h2 className="text-2xl font-bold text-slate-900">
                          {editingNoticeId ? "Edit Notice" : "Write New Notice"}
                        </h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Fill in the details below and click Publish to show it on the website.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <label htmlFor="notice-title" className={labelClass}>
                          Notice Title
                        </label>
                        <input
                          id="notice-title"
                          required
                          type="text"
                          placeholder="e.g. First Terminal Exam Schedule"
                          value={postTitle}
                          onChange={(e) => setPostTitle(e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="notice-category" className={labelClass}>
                            Category
                          </label>
                          <select
                            id="notice-category"
                            value={postCategory}
                            onChange={(e) => setPostCategory(e.target.value as NoticeCategory)}
                            className={inputClass}
                          >
                            <option value="Academic">Academic</option>
                            <option value="Event">Event</option>
                            <option value="Exam">Exam</option>
                            <option value="Result">Result</option>
                            <option value="Holiday">Holiday</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="notice-audience" className={labelClass}>
                            Who is this notice for?
                          </label>
                          <input
                            id="notice-audience"
                            type="text"
                            placeholder="e.g. All Classes, Parents, Grade 10"
                            value={postAudience}
                            onChange={(e) => setPostAudience(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                        <div>
                          <label htmlFor="notice-author" className={labelClass}>
                            Posted By
                          </label>
                          <input
                            id="notice-author"
                            type="text"
                            placeholder="e.g. Principal / Administration"
                            value={postAuthor}
                            onChange={(e) => setPostAuthor(e.target.value)}
                            className={inputClass}
                          />
                        </div>

                        <label
                          htmlFor="form-pin-checkbox"
                          className="flex items-center gap-3 p-3 rounded-lg border border-slate-300 bg-slate-50 cursor-pointer min-h-[44px]"
                        >
                          <input
                            id="form-pin-checkbox"
                            type="checkbox"
                            checked={postPinned}
                            onChange={(e) => setPostPinned(e.target.checked)}
                            className="w-5 h-5 text-indigo-600 rounded border-slate-300"
                          />
                          <span className="text-[15px] font-medium text-slate-800">
                            Pin this notice to the top
                          </span>
                        </label>
                      </div>

                      <div>
                        <label htmlFor="notice-content" className={labelClass}>
                          Notice Message
                        </label>
                        <textarea
                          id="notice-content"
                          required
                          rows={6}
                          placeholder="Write the full notice details clearly for parents and students..."
                          value={postContent}
                          onChange={(e) => setPostContent(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 rounded-lg text-[15px] font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[15px] font-semibold flex items-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>{editingNoticeId ? "Save Changes" : "Publish Notice"}</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* 4. STUDENT ADMISSIONS */}
                {cmsTab === "Admit" && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Student Admissions</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Applications sent by parents from the website. Click a phone number to call.
                        </p>
                      </div>
                      <div className="text-[15px] font-semibold text-slate-700 tabular-nums">
                        {admissions.length} Total ·{" "}
                        <span className="text-amber-700">{pendingAdmissionsCount} Waiting</span>
                      </div>
                    </div>

                    {/* Search & Status Filter */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="relative flex-1 max-w-md">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search student, parent, phone, or grade..."
                          value={admissionSearch}
                          onChange={(e) => setAdmissionSearch(e.target.value)}
                          className={`${inputClass} pl-10`}
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { key: "All", label: `All (${admissions.length})` },
                          { key: "Pending", label: `Pending (${pendingAdmissionsCount})` },
                          { key: "Contacted", label: `Contacted (${contactedAdmissionsCount})` },
                          { key: "Approved", label: `Approved (${approvedAdmissionsCount})` },
                        ].map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setAdmissionStatusFilter(tab.key)}
                            className={`px-3.5 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                              admissionStatusFilter === tab.key
                                ? "bg-slate-900 text-white"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {filteredAdmissions.length > 0 ? (
                      <div className="space-y-4">
                        {filteredAdmissions.map((admit) => (
                          <div
                            key={admit.id}
                            className="border border-slate-200 rounded-xl p-5 space-y-4 hover:border-slate-300 transition-colors"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900">
                                  {admit.studentName}
                                </h3>
                                <p className="text-[15px] text-slate-700 mt-0.5">
                                  Applying for <strong>{admit.gradeOfInterest}</strong> · Applied{" "}
                                  {admit.submittedAt}
                                </p>
                              </div>

                              <span
                                className={`text-sm font-semibold px-3 py-1 rounded-lg border self-start ${
                                  admit.status === "Approved"
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                                    : admit.status === "Contacted"
                                    ? "bg-indigo-50 border-indigo-200 text-indigo-800"
                                    : "bg-amber-50 border-amber-200 text-amber-800"
                                }`}
                              >
                                {admit.status}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[15px] pt-3 border-t border-slate-100">
                              <div>
                                <span className="block text-xs text-slate-500 font-medium">
                                  Parent / Guardian
                                </span>
                                <span className="font-semibold text-slate-900">
                                  {admit.parentName}
                                </span>
                              </div>
                              <div>
                                <span className="block text-xs text-slate-500 font-medium">
                                  Phone Number
                                </span>
                                <a
                                  href={`tel:${admit.mobileNo}`}
                                  className="font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1.5"
                                >
                                  <Phone className="w-3.5 h-3.5" />
                                  <span>{admit.mobileNo}</span>
                                </a>
                              </div>
                              <div>
                                <span className="block text-xs text-slate-500 font-medium">
                                  Previous School
                                </span>
                                <span className="text-slate-800">
                                  {admit.previousSchool || "Not provided"}
                                </span>
                              </div>
                              <div>
                                <span className="block text-xs text-slate-500 font-medium">
                                  District
                                </span>
                                <span className="text-slate-800">
                                  {admit.district || "Kathmandu"}
                                </span>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-medium text-slate-600 mr-1">
                                  Update status:
                                </span>
                                {(["Pending", "Contacted", "Approved"] as const).map((statusOption) => (
                                  <button
                                    key={statusOption}
                                    type="button"
                                    onClick={() => onUpdateAdmissionStatus(admit.id, statusOption)}
                                    className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold cursor-pointer border transition-colors ${
                                      admit.status === statusOption
                                        ? "bg-indigo-600 border-indigo-600 text-white"
                                        : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                                    }`}
                                  >
                                    {statusOption}
                                  </button>
                                ))}
                              </div>

                              {onDeleteAdmission && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteAdmission(admit.id);
                                    showAdminToast(`Removed application for "${admit.studentName}".`);
                                  }}
                                  className="px-3.5 py-1.5 bg-white hover:bg-rose-50 border border-slate-300 hover:border-rose-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer"
                                >
                                  Delete
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-12 text-center border border-slate-200 rounded-xl space-y-2">
                        <p className="text-base font-semibold text-slate-800">
                          No admission requests found
                        </p>
                        <p className="text-[15px] text-slate-500">
                          New applications sent from the website will show up here automatically.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 5. SCHOOL CALENDAR */}
                {cmsTab === "AcademicCalendar" && (
                  <div className="space-y-8">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">School Calendar</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Add exam dates, holidays, or upload the printed school calendar poster.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setIsCalendarPreviewOpen(true)}
                          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Preview Calendar</span>
                        </button>
                        {onNavigateToSection && (
                          <button
                            type="button"
                            onClick={() => onNavigateToSection("tools")}
                            className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                          >
                            <span>Open on Website</span>
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {calSaveNotice && (
                      <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-xl text-[15px] font-medium flex items-center justify-between gap-3">
                        <span>{calSaveNotice}</span>
                        <button
                          type="button"
                          onClick={() => setCalSaveNotice(null)}
                          className="text-emerald-800 font-bold px-2 cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    )}

                    {/* Add Individual Event Form */}
                    <div className="border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          Add an Event or Holiday
                        </h3>
                        <p className="text-sm text-slate-600 mt-0.5">
                          Added events immediately show in the monthly calendar on the school website.
                        </p>
                      </div>

                      <form onSubmit={handleAddCalEventInAdmin} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="md:col-span-2">
                            <label htmlFor="cal-title" className={labelClass}>
                              Event Name
                            </label>
                            <input
                              id="cal-title"
                              type="text"
                              required
                              placeholder="e.g. First Terminal Exam or Winter Vacation"
                              value={calEventTitle}
                              onChange={(e) => setCalEventTitle(e.target.value)}
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label htmlFor="cal-type" className={labelClass}>
                              Event Type
                            </label>
                            <select
                              id="cal-type"
                              value={calEventType}
                              onChange={(e) => setCalEventType(e.target.value as any)}
                              className={inputClass}
                            >
                              <option value="Academic">Academic / Exam</option>
                              <option value="Sports">Sports</option>
                              <option value="Excursion">Field Trip / Excursion</option>
                              <option value="Ceremony">Ceremony / Celebration</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div>
                            <label htmlFor="cal-start" className={labelClass}>
                              Start Date
                            </label>
                            <input
                              id="cal-start"
                              type="date"
                              required
                              value={calEventDate}
                              onChange={(e) => setCalEventDate(e.target.value)}
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label htmlFor="cal-end" className={labelClass}>
                              End Date (optional)
                            </label>
                            <input
                              id="cal-end"
                              type="date"
                              value={calEventEndDate}
                              onChange={(e) => setCalEventEndDate(e.target.value)}
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label htmlFor="cal-time" className={labelClass}>
                              Time
                            </label>
                            <input
                              id="cal-time"
                              type="text"
                              placeholder="All Day"
                              value={calEventTime}
                              onChange={(e) => setCalEventTime(e.target.value)}
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label htmlFor="cal-loc" className={labelClass}>
                              Location
                            </label>
                            <input
                              id="cal-loc"
                              type="text"
                              placeholder="School Premises"
                              value={calEventLocation}
                              onChange={(e) => setCalEventLocation(e.target.value)}
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="cal-desc" className={labelClass}>
                            Short Note (optional)
                          </label>
                          <input
                            id="cal-desc"
                            type="text"
                            placeholder="Any brief instructions for parents or students..."
                            value={calEventDesc}
                            onChange={(e) => setCalEventDesc(e.target.value)}
                            className={inputClass}
                          />
                        </div>

                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[15px] font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Event to Calendar</span>
                        </button>
                      </form>
                    </div>

                    {/* Existing Scheduled Events List */}
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-slate-900">
                        Scheduled Events ({adminCalEvents.length})
                      </h3>

                      {adminCalEvents.length === 0 ? (
                        <div className="p-8 text-center border border-slate-200 rounded-xl text-[15px] text-slate-500">
                          No calendar events added yet. Use the form above to add your first event.
                        </div>
                      ) : (
                        <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 max-h-[420px] overflow-y-auto">
                          {adminCalEvents.map((evt) => (
                            <div
                              key={evt.id}
                              className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <p className="text-sm text-slate-500 font-medium tabular-nums">
                                  {evt.endDate ? `${evt.date} to ${evt.endDate}` : evt.date} ·{" "}
                                  {evt.type} · {evt.time}
                                </p>
                                <h4 className="text-base font-bold text-slate-900">{evt.title}</h4>
                                {evt.description && (
                                  <p className="text-sm text-slate-600 truncate">
                                    {evt.description}
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteCalEventInAdmin(evt.id)}
                                className="px-3.5 py-2 bg-white hover:bg-rose-50 border border-slate-300 hover:border-rose-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer shrink-0"
                              >
                                Delete
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Printed Calendar Poster Upload */}
                    <div className="border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 bg-slate-50/40">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            Printed Calendar Poster (Optional)
                          </h3>
                          <p className="text-sm text-slate-600 mt-0.5">
                            Upload a photo or PDF of the school's printed annual calendar so parents
                            can view or download it.
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <label className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer">
                            <Upload className="w-4 h-4" />
                            <span>{adminCalImage ? "Replace File" : "Choose File"}</span>
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={handleAdminCalUpload}
                              className="hidden"
                            />
                          </label>
                          {adminCalImage && (
                            <>
                              <button
                                type="button"
                                onClick={handleSaveAdminCalPoster}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg cursor-pointer"
                              >
                                Save Poster
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAIParseInAdmin()}
                                disabled={adminCalIsParsing}
                                className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-50"
                              >
                                {adminCalIsParsing ? "Reading Dates..." : "Auto-Read Dates"}
                              </button>
                              <button
                                type="button"
                                onClick={handleRemoveAdminCalImage}
                                className="px-4 py-2 bg-white hover:bg-rose-50 border border-slate-300 text-rose-700 text-sm font-semibold rounded-lg cursor-pointer"
                              >
                                Remove
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {adminCalImage && (
                        <div className="rounded-lg overflow-hidden border border-slate-200 bg-white p-3 max-h-80 flex items-center justify-center">
                          <img
                            src={adminCalImage}
                            alt="Uploaded School Calendar Poster"
                            className="max-h-72 object-contain"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 6. PARENT MESSAGES (PARENTS' VOICE) */}
                {cmsTab === "ParentsVoice" && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Parent Messages</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Read questions or feedback sent by parents and write an official reply.
                        </p>
                      </div>
                      <span className="text-[15px] font-semibold text-slate-700 tabular-nums">
                        {suggestions.length} Total · {unansweredSuggestionsCount} Unanswered
                      </span>
                    </div>

                    {suggestions.length > 0 ? (
                      <div className="space-y-4">
                        {suggestions.map((item) => (
                          <div
                            key={item.id}
                            className="border border-slate-200 rounded-xl p-5 space-y-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
                              <span>
                                From <strong className="text-slate-900">{item.parentName}</strong> ·{" "}
                                {item.category} · {item.submittedAt}
                              </span>
                              <span className="font-semibold text-slate-700">
                                Lock PIN: {item.pin}
                              </span>
                            </div>

                            <div>
                              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                              <p className="text-[15px] text-slate-700 mt-2 whitespace-pre-wrap leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
                                {item.content}
                              </p>
                            </div>

                            {(item.email || item.mobileNo) && (
                              <div className="flex flex-wrap gap-4 text-sm">
                                {item.email && (
                                  <a
                                    href={`mailto:${item.email}`}
                                    className="text-indigo-700 hover:underline inline-flex items-center gap-1.5 font-medium"
                                  >
                                    <Mail className="w-4 h-4" />
                                    <span>{item.email}</span>
                                  </a>
                                )}
                                {item.mobileNo && (
                                  <a
                                    href={`tel:${item.mobileNo}`}
                                    className="text-indigo-700 hover:underline inline-flex items-center gap-1.5 font-medium"
                                  >
                                    <Phone className="w-4 h-4" />
                                    <span>{item.mobileNo}</span>
                                  </a>
                                )}
                              </div>
                            )}

                            {/* Official Reply Box */}
                            <div className="pt-3 border-t border-slate-100 space-y-3">
                              {item.adminReply && (
                                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg text-[15px] text-slate-900">
                                  <p className="text-xs font-semibold text-emerald-800 mb-1">
                                    School Reply ({item.repliedAt || "Published"})
                                  </p>
                                  <p>{item.adminReply}</p>
                                </div>
                              )}

                              <div className="flex flex-col sm:flex-row gap-2.5">
                                <input
                                  type="text"
                                  placeholder={
                                    item.adminReply
                                      ? "Write an updated reply..."
                                      : "Write your reply here..."
                                  }
                                  value={adminReplyTexts[item.id] || ""}
                                  onChange={(e) =>
                                    setAdminReplyTexts((prev) => ({
                                      ...prev,
                                      [item.id]: e.target.value,
                                    }))
                                  }
                                  className={`${inputClass} flex-1`}
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const replyText = adminReplyTexts[item.id];
                                    if (!replyText || !replyText.trim()) return;
                                    onAddReply(item.id, replyText);
                                    setAdminReplyTexts((prev) => ({ ...prev, [item.id]: "" }));
                                    showAdminToast("Reply published.");
                                  }}
                                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  Send Reply
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteSuggestion(item.id);
                                    showAdminToast("Message deleted.");
                                  }}
                                  className="px-4 py-2.5 bg-white hover:bg-rose-50 border border-slate-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-12 text-center border border-slate-200 rounded-xl text-[15px] text-slate-500">
                        No parent messages received yet.
                      </div>
                    )}
                  </div>
                )}

                {/* 7. EVENT PHOTOS (CAMPUS GALLERY) */}
                {cmsTab === "CampusGallery" && (
                  <div className="space-y-8">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Event Photos</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Upload up to 20 photos at once for a school event or activity.
                        </p>
                      </div>
                      <span className="text-[15px] font-semibold text-slate-700 tabular-nums">
                        {galleryItems.length} / 60 Photos Published
                      </span>
                    </div>

                    {/* Upload Form */}
                    <form
                      onSubmit={handleAddGalleryEventPhotos}
                      className="border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 bg-slate-50/40"
                    >
                      <h3 className="text-lg font-bold text-slate-900">Upload New Event Photos</h3>

                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <label className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer">
                            <Upload className="w-4 h-4" />
                            <span>Choose Photos (Up to 20)</span>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={handleGalleryBatchSelect}
                              className="hidden"
                            />
                          </label>
                          <span className="text-sm text-slate-600">
                            {pendingEventPhotos.length > 0
                              ? `${pendingEventPhotos.length} of 20 photos selected`
                              : "Select one or multiple JPG / PNG photos"}
                          </span>
                        </div>

                        {pendingEventPhotos.length > 0 && (
                          <div className="p-4 bg-white border border-slate-200 rounded-lg space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-slate-800">
                                Selected Photos ({pendingEventPhotos.length}/20)
                              </span>
                              <button
                                type="button"
                                onClick={handleClearAllPendingPhotos}
                                className="text-sm font-semibold text-rose-700 hover:underline cursor-pointer"
                              >
                                Clear Selection
                              </button>
                            </div>
                            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5 max-h-56 overflow-y-auto">
                              {pendingEventPhotos.map((photo) => (
                                <div
                                  key={photo.id}
                                  className="relative rounded-lg overflow-hidden border border-slate-200 aspect-square bg-slate-100"
                                >
                                  <img
                                    src={photo.previewUrl}
                                    alt={photo.name}
                                    className="w-full h-full object-cover"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleRemovePendingPhoto(photo.id)}
                                    aria-label="Remove photo"
                                    className="absolute top-1 right-1 w-6 h-6 bg-slate-900/80 text-white rounded-full flex items-center justify-center text-xs cursor-pointer"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="gal-title" className={labelClass}>
                            Event Name
                          </label>
                          <input
                            id="gal-title"
                            type="text"
                            required
                            placeholder="e.g. Annual Sports Day 2026"
                            value={galTitle}
                            onChange={(e) => setGalTitle(e.target.value)}
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label htmlFor="gal-cat" className={labelClass}>
                            Category
                          </label>
                          <select
                            id="gal-cat"
                            value={galCategory}
                            onChange={(e) => setGalCategory(e.target.value)}
                            className={inputClass}
                          >
                            <option value="Sports Day">Sports Day</option>
                            <option value="Science Lab & STEM">Science Lab & STEM</option>
                            <option value="Cultural & Arts">Cultural & Arts</option>
                            <option value="Classrooms">Classrooms</option>
                            <option value="Ceremony">Ceremony</option>
                            <option value="Excursions">Excursions</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="gal-desc" className={labelClass}>
                          Short Description
                        </label>
                        <input
                          id="gal-desc"
                          type="text"
                          required
                          placeholder="Brief caption describing these event photos..."
                          value={galDescription}
                          onChange={(e) => setGalDescription(e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isUploadingBatch || pendingEventPhotos.length === 0}
                        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>
                          {isUploadingBatch
                            ? uploadProgressStatus || "Uploading..."
                            : pendingEventPhotos.length > 0
                            ? `Publish ${pendingEventPhotos.length} Photo(s)`
                            : "Select Photos Above First"}
                        </span>
                      </button>
                    </form>

                    {/* Published Gallery Grid */}
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h3 className="text-lg font-bold text-slate-900">
                          Published Photos ({galleryItems.length})
                        </h3>

                        {galleryItems.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            <select
                              value={galleryFilterCategory}
                              onChange={(e) => {
                                setGalleryFilterCategory(e.target.value);
                                setConfirmDeleteCat(null);
                              }}
                              className="bg-white border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-800"
                            >
                              <option value="All">All Categories</option>
                              {Array.from(
                                new Set(galleryItems.map((i) => i.category).filter(Boolean))
                              ).map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>

                            {galleryFilterCategory !== "All" &&
                              (confirmDeleteCat === galleryFilterCategory ? (
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteCategoryPhotos(galleryFilterCategory)
                                    }
                                    className="px-3 py-2 bg-rose-600 text-white rounded-lg text-sm font-semibold cursor-pointer"
                                  >
                                    Confirm Delete All
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteCat(null)}
                                    className="px-3 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteCat(galleryFilterCategory)}
                                  className="px-3.5 py-2 bg-white hover:bg-rose-50 border border-slate-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer"
                                >
                                  Delete "{galleryFilterCategory}"
                                </button>
                              ))}
                          </div>
                        )}
                      </div>

                      {galleryItems.length === 0 ? (
                        <div className="p-10 text-center border border-slate-200 rounded-xl text-[15px] text-slate-500">
                          No event photos uploaded yet.
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {galleryItems
                            .filter(
                              (item) =>
                                galleryFilterCategory === "All" ||
                                item.category === galleryFilterCategory
                            )
                            .map((item) => (
                              <div
                                key={item.id}
                                className="border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between bg-white"
                              >
                                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                                  <div>
                                    <p className="text-xs font-semibold text-indigo-700">
                                      {item.category}
                                    </p>
                                    <h4 className="text-[15px] font-bold text-slate-900 mt-0.5 truncate">
                                      {item.title}
                                    </h4>
                                    <p className="text-sm text-slate-600 line-clamp-2 mt-1">
                                      {item.description}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteGalleryPhoto(item.id)}
                                    className="w-full py-2 mt-2 border border-slate-300 hover:bg-rose-50 hover:border-rose-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer"
                                  >
                                    Delete Photo
                                  </button>
                                </div>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 8. WEBSITE BACKGROUND PHOTOS */}
                {cmsTab === "SiteBackground" && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                          Website Background Photos
                        </h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Show student and campus photos softly behind the school website.
                        </p>
                      </div>
                      {onNavigateToSection && (
                        <button
                          type="button"
                          onClick={() => onNavigateToSection("home")}
                          className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                        >
                          <span>Check Live Website</span>
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {bgSaveNotice && (
                      <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-xl text-[15px] font-medium flex items-center justify-between gap-3">
                        <span>{bgSaveNotice}</span>
                        <button
                          type="button"
                          onClick={() => setBgSaveNotice(null)}
                          className="text-emerald-800 font-bold px-2 cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    )}

                    {/* Simple ON/OFF Row */}
                    <div className="border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          Show Background Photos on Website
                        </h3>
                        <p className="text-[15px] text-slate-600 mt-0.5">
                          {bgEnabled
                            ? `Currently ON (${bgImages.length} photos changing every ${bgRotationHours} hours).`
                            : "Currently OFF. Visitors see a plain light background."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleToggleBgEnabled}
                        className={`px-5 py-2.5 rounded-lg text-[15px] font-semibold flex items-center gap-2 cursor-pointer shrink-0 ${
                          bgEnabled
                            ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                            : "bg-slate-200 hover:bg-slate-300 text-slate-800"
                        }`}
                      >
                        <Power className="w-4 h-4" />
                        <span>{bgEnabled ? "Turned ON" : "Turned OFF"}</span>
                      </button>
                    </div>

                    {/* Multi-Photo Queue */}
                    <div className="border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            Background Photos ({bgImages.length})
                          </h3>
                          <p className="text-sm text-slate-600 mt-0.5">
                            Add multiple photos and they will rotate one by one automatically.
                          </p>
                        </div>

                        <label
                          className={`px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shrink-0 ${
                            isUploadingBg ? "opacity-60 cursor-wait" : ""
                          }`}
                        >
                          <Upload className="w-4 h-4" />
                          <span>{isUploadingBg ? "Adding..." : "Add Photos"}</span>
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleBgMultiUpload}
                            disabled={isUploadingBg}
                            className="hidden"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {bgImages.map((photo, idx) => {
                          const isActiveSlot = idx === currentSlotIndex;
                          return (
                            <div
                              key={photo.id || idx}
                              className={`border rounded-xl overflow-hidden flex flex-col justify-between ${
                                isActiveSlot
                                  ? "border-emerald-500 ring-2 ring-emerald-500/20"
                                  : "border-slate-200"
                              }`}
                            >
                              <div className="aspect-16/10 bg-slate-100 relative">
                                <img
                                  src={photo.url}
                                  alt={photo.title || photo.fileName}
                                  className="w-full h-full object-cover"
                                />
                                {isActiveSlot && (
                                  <span className="absolute top-2 right-2 px-2.5 py-1 bg-emerald-600 text-white text-xs font-semibold rounded-md">
                                    Showing Now
                                  </span>
                                )}
                              </div>
                              <div className="p-3.5 flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-slate-900 truncate">
                                    {photo.title || photo.fileName}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    Photo #{idx + 1} · {photo.uploadedAt || "Saved"}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteBgPhoto(photo.id)}
                                  className="px-3 py-1.5 border border-slate-300 hover:bg-rose-50 text-rose-700 rounded-lg text-xs font-semibold cursor-pointer shrink-0"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-sm text-slate-600">
                        <span>Up to 10 photos can be saved in rotation.</span>
                        <button
                          type="button"
                          onClick={handleResetSiteBackground}
                          className="font-semibold text-indigo-700 hover:underline cursor-pointer"
                        >
                          Restore 3 Default School Photos
                        </button>
                      </div>
                    </div>

                    {/* Change Interval & Clarity */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="border border-slate-200 rounded-xl p-5 space-y-3">
                        <label htmlFor="bg-interval" className="text-base font-bold text-slate-900 block">
                          How often to switch photos
                        </label>
                        <select
                          id="bg-interval"
                          value={bgRotationHours}
                          onChange={(e) => handleUpdateRotationHours(Number(e.target.value))}
                          className={inputClass}
                        >
                          <option value={1}>Every 1 hour</option>
                          <option value={2}>Every 2 hours</option>
                          <option value={4}>Every 4 hours (Recommended)</option>
                          <option value={8}>Every 8 hours</option>
                          <option value={24}>Once a day (Every 24 hours)</option>
                        </select>
                      </div>

                      <div className="border border-slate-200 rounded-xl p-5 space-y-3">
                        <span className="text-base font-bold text-slate-900 block">
                          Photo Clarity
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { key: "clear" as const, label: "Clear", opacity: 0.32, blur: 1.5 },
                            { key: "balanced" as const, label: "Warm", opacity: 0.22, blur: 3 },
                            { key: "soft" as const, label: "Soft", opacity: 0.15, blur: 5 },
                          ].map((preset) => {
                            const isMatch =
                              Math.abs(bgOpacity - preset.opacity) < 0.05 &&
                              Math.abs(bgBlur - preset.blur) < 1;
                            return (
                              <button
                                key={preset.key}
                                type="button"
                                onClick={() => handleSetClarityPreset(preset.key)}
                                className={`py-2.5 px-3 rounded-lg border text-sm font-semibold cursor-pointer transition-colors ${
                                  isMatch
                                    ? "bg-indigo-600 border-indigo-600 text-white"
                                    : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                {preset.label}
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowFineTuneBg(!showFineTuneBg)}
                          className="text-sm font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                        >
                          {showFineTuneBg ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                          <span>Fine-tune brightness & blur</span>
                        </button>
                      </div>
                    </div>

                    {showFineTuneBg && (
                      <div className="border border-slate-200 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-50/50">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm font-semibold text-slate-800">
                            <span>Visibility</span>
                            <span className="tabular-nums">{Math.round(bgOpacity * 100)}%</span>
                          </div>
                          <input
                            type="range"
                            min="0.12"
                            max="0.48"
                            step="0.02"
                            value={bgOpacity}
                            onChange={(e) => setBgOpacity(parseFloat(e.target.value))}
                            className="w-full accent-indigo-600 cursor-pointer"
                          />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm font-semibold text-slate-800">
                            <span>Softness / Blur</span>
                            <span className="tabular-nums">{bgBlur}px</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="6"
                            step="0.5"
                            value={bgBlur}
                            onChange={(e) => setBgBlur(parseFloat(e.target.value))}
                            className="w-full accent-indigo-600 cursor-pointer"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={handleSaveSiteBackground}
                        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Background Settings</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 9. HOMEPAGE POPUP */}
                {cmsTab === "PopupNotice" && (
                  <div className="space-y-6">
                    <PopupModal
                      config={{
                        enabled: popEnabled,
                        type: popType,
                        mediaUrl: popMediaUrl,
                        mediaType: popMediaType,
                        fileName: popFileName,
                        title: popTitle,
                        badge: popBadge,
                        eventTime: popEventTime,
                        eventLocation: popEventLocation,
                        content: popContent,
                        ctaText: popCtaText,
                        ctaLink: popCtaLink,
                      }}
                      isOpen={showLivePreview}
                      onClose={() => setShowLivePreview(false)}
                      isPreviewMode={true}
                    />

                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Homepage Popup</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Show an important notice box automatically when someone visits the homepage.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setShowLivePreview(true)}
                          className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPopEnabled(!popEnabled)}
                          className={`px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ${
                            popEnabled
                              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                              : "bg-slate-200 hover:bg-slate-300 text-slate-800"
                          }`}
                        >
                          <Power className="w-4 h-4" />
                          <span>{popEnabled ? "Popup is ON" : "Popup is OFF"}</span>
                        </button>
                      </div>
                    </div>

                    <form onSubmit={handleSavePopupConfig} className="space-y-6 max-w-3xl">
                      <div>
                        <span className={labelClass}>Popup Style</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setPopType("image")}
                            className={`p-4 rounded-xl border text-left cursor-pointer transition-colors ${
                              popType === "image"
                                ? "border-indigo-600 bg-indigo-50/50"
                                : "border-slate-300 bg-white hover:bg-slate-50"
                            }`}
                          >
                            <p className="text-[15px] font-bold text-slate-900">
                              1. Image or PDF Poster
                            </p>
                            <p className="text-sm text-slate-600 mt-1">
                              Upload a flyer or notice poster directly.
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => setPopType("custom")}
                            className={`p-4 rounded-xl border text-left cursor-pointer transition-colors ${
                              popType === "custom"
                                ? "border-indigo-600 bg-indigo-50/50"
                                : "border-slate-300 bg-white hover:bg-slate-50"
                            }`}
                          >
                            <p className="text-[15px] font-bold text-slate-900">
                              2. Typed Text Announcement
                            </p>
                            <p className="text-sm text-slate-600 mt-1">
                              Type a headline, date, and message.
                            </p>
                          </button>
                        </div>
                      </div>

                      {popType === "image" ? (
                        <div className="border border-slate-200 rounded-xl p-5 space-y-4">
                          <div>
                            <label className={labelClass}>Upload Poster (JPG, PNG, or PDF)</label>
                            <div className="flex flex-wrap items-center gap-3">
                              <label className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer">
                                <Upload className="w-4 h-4" />
                                <span>Choose File</span>
                                <input
                                  type="file"
                                  accept="image/*,application/pdf"
                                  onChange={handlePopupFileUpload}
                                  className="hidden"
                                />
                              </label>
                              <span className="text-sm text-slate-600">
                                {popMediaUrl ? popFileName || "File ready" : "No file selected yet"}
                              </span>
                            </div>
                          </div>

                          {popMediaUrl && popMediaType === "image" && (
                            <div className="max-w-sm rounded-lg overflow-hidden border border-slate-200">
                              <img src={popMediaUrl} alt="Popup Preview" className="w-full" />
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className={labelClass}>Small Top Tag (optional)</label>
                              <input
                                type="text"
                                placeholder="e.g. URGENT NOTICE"
                                value={popBadge}
                                onChange={(e) => setPopBadge(e.target.value)}
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className={labelClass}>Caption (optional)</label>
                              <input
                                type="text"
                                placeholder="e.g. Admission Open 2083"
                                value={popTitle}
                                onChange={(e) => setPopTitle(e.target.value)}
                                className={inputClass}
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="border border-slate-200 rounded-xl p-5 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className={labelClass}>Top Label</label>
                              <input
                                required={popType === "custom"}
                                type="text"
                                placeholder="e.g. SPECIAL ANNOUNCEMENT"
                                value={popBadge}
                                onChange={(e) => setPopBadge(e.target.value)}
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className={labelClass}>Headline</label>
                              <input
                                required={popType === "custom"}
                                type="text"
                                placeholder="e.g. Admissions Open for 2083 BS"
                                value={popTitle}
                                onChange={(e) => setPopTitle(e.target.value)}
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className={labelClass}>Date & Time (optional)</label>
                              <input
                                type="text"
                                placeholder="e.g. Saturday, 10:00 AM"
                                value={popEventTime}
                                onChange={(e) => setPopEventTime(e.target.value)}
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className={labelClass}>Location (optional)</label>
                              <input
                                type="text"
                                placeholder="e.g. School Auditorium"
                                value={popEventLocation}
                                onChange={(e) => setPopEventLocation(e.target.value)}
                                className={inputClass}
                              />
                            </div>
                          </div>

                          <div>
                            <label className={labelClass}>Message Details</label>
                            <textarea
                              required={popType === "custom"}
                              rows={4}
                              placeholder="Write the message visitors will read..."
                              value={popContent}
                              onChange={(e) => setPopContent(e.target.value)}
                              className={inputClass}
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className={labelClass}>Button Text</label>
                              <input
                                type="text"
                                placeholder="e.g. Apply For Admission"
                                value={popCtaText}
                                onChange={(e) => setPopCtaText(e.target.value)}
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className={labelClass}>Button Destination</label>
                              <select
                                value={popCtaLink}
                                onChange={(e) => setPopCtaLink(e.target.value)}
                                className={inputClass}
                              >
                                <option value="#admissions">Admission Form</option>
                                <option value="#notices">Notice Board</option>
                                <option value="#tools">School Calendar</option>
                                <option value="#suggestions">Parents' Voice</option>
                                <option value="#academics">Academic Programs</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowLivePreview(true)}
                          className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-[15px] font-semibold cursor-pointer"
                        >
                          Preview Popup
                        </button>
                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save Popup Settings</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* 10. SCHOOL PROSPECTUS PDF */}
                {cmsTab === "SchoolProfile" && (
                  <div className="space-y-6">
                    <SchoolProfileModal
                      config={{
                        pdfUrl: spPdfUrl,
                        fileName: spFileName,
                        fileSize: spFileSize,
                        title: spTitle,
                        description: spDescription,
                      }}
                      isOpen={showSpPreview}
                      onClose={() => setShowSpPreview(false)}
                      isAdminPreview={true}
                    />

                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                          School Prospectus (PDF)
                        </h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Upload the official school brochure PDF for parents to read or download.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSpPreview(true)}
                        className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shrink-0"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Preview Prospectus</span>
                      </button>
                    </div>

                    <form onSubmit={handleSaveSchoolProfile} className="space-y-5 max-w-3xl">
                      <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/40 space-y-3">
                        <label className={labelClass}>PDF Document (Max 25 MB)</label>
                        <div className="flex flex-wrap items-center gap-3">
                          <label className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer">
                            <Upload className="w-4 h-4" />
                            <span>Choose PDF File</span>
                            <input
                              type="file"
                              accept="application/pdf"
                              onChange={handleSchoolProfileFileUpload}
                              className="hidden"
                            />
                          </label>
                          <span className="text-[15px] text-slate-700">
                            {spPdfUrl
                              ? `${spFileName} (${spFileSize})`
                              : "Using built-in digital prospectus"}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="sp-title" className={labelClass}>
                            Prospectus Title
                          </label>
                          <input
                            id="sp-title"
                            type="text"
                            required
                            value={spTitle}
                            onChange={(e) => setSpTitle(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="sp-file" className={labelClass}>
                            Download File Name
                          </label>
                          <input
                            id="sp-file"
                            type="text"
                            value={spFileName}
                            onChange={(e) => setSpFileName(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="sp-desc" className={labelClass}>
                          Short Summary
                        </label>
                        <textarea
                          id="sp-desc"
                          rows={3}
                          value={spDescription}
                          onChange={(e) => setSpDescription(e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save Prospectus</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* 11. PARENT REVIEWS */}
                {cmsTab === "ParentReviews" && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Parent Reviews</h2>
                        <p className="text-[15px] text-slate-600 mt-1">
                          Approve parent testimonials before they appear on the school homepage.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsAddReviewModalOpen(true)}
                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Review</span>
                      </button>
                    </div>

                    {reviews.length === 0 ? (
                      <div className="p-10 text-center border border-slate-200 rounded-xl text-[15px] text-slate-500">
                        No parent reviews yet.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {reviews.map((rev) => (
                          <div
                            key={rev.id}
                            className={`border rounded-xl p-5 flex flex-col justify-between space-y-4 ${
                              rev.isApproved
                                ? "border-slate-200 bg-white"
                                : "border-amber-300 bg-amber-50/40"
                            }`}
                          >
                            <div className="space-y-2.5">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h3 className="text-base font-bold text-slate-900">
                                    {rev.reviewerName}
                                  </h3>
                                  <p className="text-sm text-slate-600">
                                    {rev.role} · {rev.date}
                                  </p>
                                </div>
                                <span
                                  className={`text-xs font-semibold px-2.5 py-1 rounded-md shrink-0 ${
                                    rev.isApproved
                                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                      : "bg-amber-100 text-amber-900 border border-amber-200"
                                  }`}
                                >
                                  {rev.isApproved ? "Published" : "Waiting Approval"}
                                </span>
                              </div>

                              <div className="text-amber-500 text-base">
                                {"★".repeat(rev.rating)}
                                <span className="text-slate-300">
                                  {"★".repeat(Math.max(0, 5 - rev.rating))}
                                </span>
                              </div>

                              <div>
                                <p className="text-[15px] font-semibold text-slate-900">
                                  "{rev.title}"
                                </p>
                                <p className="text-[15px] text-slate-700 mt-1 leading-relaxed">
                                  {rev.comment}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                              <button
                                type="button"
                                onClick={() => {
                                  if (!onUpdateReviews) return;
                                  onUpdateReviews(
                                    reviews.map((r) =>
                                      r.id === rev.id ? { ...r, isApproved: !r.isApproved } : r
                                    )
                                  );
                                  showAdminToast(
                                    rev.isApproved
                                      ? "Review hidden from website."
                                      : "Review approved and published."
                                  );
                                }}
                                className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold cursor-pointer ${
                                  rev.isApproved
                                    ? "bg-slate-100 hover:bg-slate-200 text-slate-800"
                                    : "bg-emerald-600 hover:bg-emerald-700 text-white"
                                }`}
                              >
                                {rev.isApproved ? "Hide from Site" : "Approve & Show"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingReview(rev)}
                                className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-lg text-sm font-semibold cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!onUpdateReviews) return;
                                  onUpdateReviews(reviews.filter((r) => r.id !== rev.id));
                                  showAdminToast(`Deleted review by ${rev.reviewerName}.`);
                                }}
                                className="px-3.5 py-2 bg-white hover:bg-rose-50 border border-slate-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 12. STAFF ACCOUNTS */}
                {cmsTab === "Admins" && (
                  <div className="space-y-6 max-w-3xl">
                    <div className="border-b border-slate-200 pb-5">
                      <h2 className="text-2xl font-bold text-slate-900">Staff Accounts</h2>
                      <p className="text-[15px] text-slate-600 mt-1">
                        Add or remove school staff email addresses allowed to sign in here.
                      </p>
                    </div>

                    <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/40">
                      <label htmlFor="new-staff-email" className={labelClass}>
                        Add a Staff Email Address
                      </label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          id="new-staff-email"
                          type="email"
                          placeholder="e.g. teacher@shristiacademy.edu.np"
                          value={newAdminEmail}
                          onChange={(e) => setNewAdminEmail(e.target.value)}
                          className={`${inputClass} flex-1`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const trimmed = newAdminEmail.trim().toLowerCase();
                            if (!trimmed || !trimmed.includes("@")) {
                              showAdminToast("Please enter a valid email address.", "warn");
                              return;
                            }
                            if (authorizedAdmins.some((ad) => ad.toLowerCase() === trimmed)) {
                              showAdminToast("This email already has staff access.", "warn");
                              return;
                            }
                            onAddAuthorizedAdmin(trimmed);
                            setNewAdminEmail("");
                            showAdminToast(`Added ${trimmed} to staff accounts.`);
                          }}
                          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[15px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Allow Access</span>
                        </button>
                      </div>
                    </div>

                    <div className="border border-slate-200 rounded-xl divide-y divide-slate-200">
                      {authorizedAdmins.map((emailItem, idx) => (
                        <div
                          key={idx}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-[15px] font-semibold text-slate-900">{emailItem}</p>
                            <p className="text-sm text-slate-600">
                              {emailItem === "info@shristiacademy.edu.np"
                                ? "Main School Account (cannot be removed)"
                                : "Authorized Staff Member"}
                            </p>
                          </div>
                          {emailItem !== "info@shristiacademy.edu.np" && (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteAuthorizedAdmin(emailItem);
                                showAdminToast(`Removed access for ${emailItem}.`);
                              }}
                              className="px-4 py-2 bg-white hover:bg-rose-50 border border-slate-300 text-rose-700 rounded-lg text-sm font-semibold cursor-pointer self-start sm:self-auto"
                            >
                              Remove Access
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* MODAL: EDIT PARENT REVIEW */}
                {editingReview && (
                  <div
                    onClick={() => setEditingReview(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Edit Parent Review"
                    className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
                  >
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="bg-white rounded-[24px] sm:rounded-2xl max-w-lg w-full border border-slate-200 shadow-xl flex flex-col overflow-hidden max-h-[90dvh]"
                    >
                      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">Edit Parent Review</h3>
                        <button
                          type="button"
                          onClick={() => setEditingReview(null)}
                          aria-label="Close"
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-100 cursor-pointer shrink-0"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!onUpdateReviews || !editingReview) return;
                          onUpdateReviews(
                            reviews.map((r) => (r.id === editingReview.id ? editingReview : r))
                          );
                          setEditingReview(null);
                          showAdminToast("Review updated.");
                        }}
                        className="flex flex-col flex-1 overflow-hidden"
                      >
                        <div className="p-5 space-y-4 overflow-y-auto flex-1">
                          <div>
                            <label className={labelClass}>Parent Name</label>
                            <input
                              type="text"
                              required
                              value={editingReview.reviewerName}
                              onChange={(e) =>
                                setEditingReview({ ...editingReview, reviewerName: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Role / Student Grade</label>
                            <input
                              type="text"
                              value={editingReview.role}
                              onChange={(e) =>
                                setEditingReview({ ...editingReview, role: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Star Rating</label>
                            <select
                              value={editingReview.rating}
                              onChange={(e) =>
                                setEditingReview({ ...editingReview, rating: Number(e.target.value) })
                              }
                              className={inputClass}
                            >
                              <option value={5}>5 Stars</option>
                              <option value={4}>4 Stars</option>
                              <option value={3}>3 Stars</option>
                              <option value={2}>2 Stars</option>
                              <option value={1}>1 Star</option>
                            </select>
                          </div>
                          <div>
                            <label className={labelClass}>Title</label>
                            <input
                              type="text"
                              value={editingReview.title}
                              onChange={(e) =>
                                setEditingReview({ ...editingReview, title: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Review Text</label>
                            <textarea
                              rows={3}
                              required
                              value={editingReview.comment}
                              onChange={(e) =>
                                setEditingReview({ ...editingReview, comment: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingReview(null)}
                            className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-xl text-sm font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold cursor-pointer"
                          >
                            Save Changes
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                {/* MODAL: ADD PARENT REVIEW */}
                {isAddReviewModalOpen && (
                  <div
                    onClick={() => setIsAddReviewModalOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Add Parent Review"
                    className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
                  >
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="bg-white rounded-[24px] sm:rounded-2xl max-w-lg w-full border border-slate-200 shadow-xl flex flex-col overflow-hidden max-h-[90dvh]"
                    >
                      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">Add Parent Review</h3>
                        <button
                          type="button"
                          onClick={() => setIsAddReviewModalOpen(false)}
                          aria-label="Close"
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-100 cursor-pointer shrink-0"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!manName.trim() || !manComment.trim() || !onUpdateReviews) return;
                          const newRev: ParentReview = {
                            id: "rev-" + Date.now(),
                            reviewerName: manName.trim(),
                            role: manRole.trim() || "Parent of Current Student",
                            rating: manRating,
                            title: manTitle.trim() || "Great School Experience",
                            comment: manComment.trim(),
                            tags: manTags
                              .split(",")
                              .map((t) => t.trim())
                              .filter(Boolean),
                            date: "Verified Entry",
                            isVerified: true,
                            isApproved: true,
                            avatarColor: "bg-indigo-600",
                          };
                          onUpdateReviews([newRev, ...reviews]);
                          setIsAddReviewModalOpen(false);
                          setManName("");
                          setManTitle("");
                          setManComment("");
                          showAdminToast("Review published to website.");
                        }}
                        className="flex flex-col flex-1 overflow-hidden"
                      >
                        <div className="p-5 space-y-4 overflow-y-auto flex-1">
                          <div>
                            <label className={labelClass}>Parent Name</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Ramesh Shrestha"
                              value={manName}
                              onChange={(e) => setManName(e.target.value)}
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Role / Student Grade</label>
                            <input
                              type="text"
                              placeholder="e.g. Parent of Class 5 Student"
                              value={manRole}
                              onChange={(e) => setManRole(e.target.value)}
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Star Rating</label>
                            <select
                              value={manRating}
                              onChange={(e) => setManRating(Number(e.target.value))}
                              className={inputClass}
                            >
                              <option value={5}>5 Stars</option>
                              <option value={4}>4 Stars</option>
                              <option value={3}>3 Stars</option>
                            </select>
                          </div>
                          <div>
                            <label className={labelClass}>Short Title</label>
                            <input
                              type="text"
                              placeholder="e.g. Caring teachers and safe campus"
                              value={manTitle}
                              onChange={(e) => setManTitle(e.target.value)}
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Review Message</label>
                            <textarea
                              rows={3}
                              required
                              placeholder="Write the parent's comment..."
                              value={manComment}
                              onChange={(e) => setManComment(e.target.value)}
                              className={inputClass}
                            />
                          </div>
                        </div>
                        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setIsAddReviewModalOpen(false)}
                            className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-xl text-sm font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold cursor-pointer"
                          >
                            Publish Review
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                {/* CALENDAR WEBSITE LIVE PREVIEW MODAL */}
                <CalendarPreviewModal
                  isOpen={isCalendarPreviewOpen}
                  onClose={() => setIsCalendarPreviewOpen(false)}
                  events={adminCalEvents}
                  calendarPoster={adminCalImage}
                  onOpenLiveWebsite={() => {
                    if (onNavigateToSection) {
                      onNavigateToSection("tools");
                    } else if (onExitAdmin) {
                      onExitAdmin();
                    }
                  }}
                />
              </main>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
