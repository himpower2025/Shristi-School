import React, { useState, useEffect } from "react";
import { Star, CheckCircle, QrCode, Plus, Sparkles, MessageSquare, X, Send, Award, Printer, ShieldCheck, Mail, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ParentReview } from "../types";

export const DEFAULT_PARENT_REVIEWS: ParentReview[] = [
  {
    id: "rev-1",
    reviewerName: "Shantivani Pradhan",
    role: "Verified Parent • Google Review",
    rating: 5,
    title: "Child centered school with passionate teachers.",
    comment: "Child centered school with passionate teachers.",
    tags: ["Passionate Teachers", "Child-Centered"],
    date: "1 year ago",
    isVerified: true,
    isApproved: true,
    avatarColor: "bg-emerald-500"
  },
  {
    id: "rev-2",
    reviewerName: "Aashish Lal",
    role: "Verified Parent • Google Review",
    rating: 5,
    title: "Best school ever, Thank you for taking care of my daughter.",
    comment: "Best school ever, Thank you for taking care of my daughter.",
    tags: ["Kindergarten Care", "Family Atmosphere"],
    date: "1 year ago",
    isVerified: true,
    isApproved: true,
    avatarColor: "bg-indigo-500"
  },
  {
    id: "rev-3",
    reviewerName: "Krishna Joshi",
    role: "Verified Parent • Google Review",
    rating: 5,
    title: "Where young minds grow, explore, and excel!",
    comment: "Shristi Academy – Where young minds grow, explore, and excel! A premier destination for holistic development, nurturing students with academic excellence, creativity, character, and excellent extracurricular activities.",
    tags: ["Holistic Growth", "Academic Excellence"],
    date: "1 year ago",
    isVerified: true,
    isApproved: true,
    avatarColor: "bg-purple-500"
  },
  {
    id: "rev-4",
    reviewerName: "Ranju Upreti",
    role: "Verified Parent • Google Review",
    rating: 5,
    title: "Great School for exponential learning!",
    comment: "Great School for exponential learning!",
    tags: ["Exponential Learning", "Academic Quality"],
    date: "2 years ago",
    isVerified: true,
    isApproved: true,
    avatarColor: "bg-pink-500"
  },
  {
    id: "rev-5",
    reviewerName: "Anzir Rana",
    role: "Verified Parent • Google Review",
    rating: 5,
    title: "Best school",
    comment: "Best school",
    tags: ["Best School", "Verified Review"],
    date: "2 years ago",
    isVerified: true,
    isApproved: true,
    avatarColor: "bg-amber-500"
  },
  {
    id: "rev-6",
    reviewerName: "Tara Bhattarai",
    role: "Verified Parent • Google Review",
    rating: 5,
    title: "One of the best school in town ...highly recommend 😊",
    comment: "One of the best school in town ...highly recommend 😊",
    tags: ["Highly Recommend", "Best School"],
    date: "2 years ago",
    isVerified: true,
    isApproved: true,
    avatarColor: "bg-blue-500"
  }
];

interface ParentReviewsProps {
  reviews: ParentReview[];
  onAddReview: (review: ParentReview) => void;
}

export default function ParentReviews({ reviews, onAddReview }: ParentReviewsProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  
  // Form State
  const [reviewerName, setReviewerName] = useState("");
  const [role] = useState("Parent of Current Student");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(["Passionate Teachers"]);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const availableTags = [
    "Passionate Teachers",
    "Category A Quality",
    "Child-Centered",
    "Safe Transport",
    "Healthy Lunch",
    "Smart Classrooms",
    "Clean Campus",
    "SEE Exam Prep"
  ];

  // Auto-open review modal if URL contains #write-review or ?review=open
  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      const search = window.location.search;
      if (hash === "#write-review" || search.includes("review=open") || hash === "#parent-reviews-write") {
        setIsFormOpen(true);
        const section = document.getElementById("parent-reviews");
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  }, []);

  // Scroll lock & Escape handler for modals
  useEffect(() => {
    if (!isFormOpen && !isQrModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFormOpen(false);
        setIsQrModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFormOpen, isQrModalOpen]);

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3; // Displays 1 row of 3 cards on desktop

  const approvedReviews = reviews.filter((r) => r.isApproved !== false);
  const totalPages = Math.ceil(approvedReviews.length / itemsPerPage) || 1;

  useEffect(() => {
    if (currentPage >= totalPages) {
      setCurrentPage(Math.max(0, totalPages - 1));
    }
  }, [approvedReviews.length, totalPages, currentPage]);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const visibleReviews = approvedReviews.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !comment.trim()) return;

    const colors = ["bg-indigo-500", "bg-purple-500", "bg-pink-500", "bg-emerald-500", "bg-amber-500", "bg-blue-500"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    // Submitted reviews default to isApproved: false (pending admin review)
    const newReview: ParentReview = {
      id: "rev-" + Date.now(),
      reviewerName: reviewerName.trim(),
      role: role.trim() || "Parent of Current Student",
      rating,
      title: title.trim() || "Positive Experience at Shristi Academy",
      comment: comment.trim(),
      tags: selectedTags,
      date: "Just submitted (Pending Review)",
      isVerified: true,
      isApproved: false, // Requires Admin/Principal Approval
      avatarColor: randomColor
    };

    onAddReview(newReview);
    setSubmittedSuccess(true);

    // Also trigger email dispatch option to info@shristiacademy.edu.np
    const mailSubject = encodeURIComponent(`[Parent Review] New Feedback from ${reviewerName}`);
    const mailBody = encodeURIComponent(
      `Shristi Academy Parent Review Submission:\n\n` +
      `Reviewer Name: ${reviewerName}\n` +
      `Role/Grade: ${role}\n` +
      `Rating: ${rating} / 5 Stars\n` +
      `Title: ${title}\n` +
      `Comment: ${comment}\n` +
      `Tags: ${selectedTags.join(", ")}\n\n` +
      `Submitted at: ${new Date().toLocaleString()}\n` +
      `Status: Awaiting Administrator Approval in Admin Portal.`
    );
    
    // Open mail client in background if supported
    setTimeout(() => {
      window.location.href = `mailto:info@shristiacademy.edu.np?subject=${mailSubject}&body=${mailBody}`;
    }, 1200);
  };

  // Direct QR code link with trigger hash & parameter so QR scanning instantly opens the Write Review Modal!
  const reviewPageUrl = typeof window !== "undefined"
    ? `${window.location.origin}/?review=open#write-review`
    : "https://shristiacademy.edu.np/?review=open#write-review";

  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(reviewPageUrl)}&color=4f46e5`;

  return (
    <section id="parent-reviews" className="py-12 sm:py-16 lg:py-24 bg-transparent relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[600px] h-[500px] sm:h-[600px] bg-gradient-to-r from-amber-200/10 via-pink-200/10 to-indigo-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-white/95 backdrop-blur-md p-5 sm:p-7 rounded-[24px] sm:rounded-3xl border border-indigo-100 shadow-sm">
          <div className="space-y-3 sm:space-y-4 text-left max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 border border-amber-300 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
              <Award className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Verified Parent Feedback</span>
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
              Parent Reviews & Testimonials
            </h2>
            
            <p className="text-slate-600 font-medium text-sm sm:text-base lg:text-lg leading-relaxed">
              Read authentic experiences shared by parents and guardians. At Shristi Academy, our greatest reward is seeing every student thrive in a safe, caring, and encouraging school environment.
            </p>
          </div>

          {/* Overall Rating Box & Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {/* Rating Summary Pill */}
            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-indigo-100 shadow-md flex items-center space-x-3">
              <div className="text-center border-r border-slate-100 pr-3">
                <span className="text-2xl font-black text-slate-900 leading-none block">4.9</span>
                <span className="text-[10px] text-slate-500 font-semibold">out of 5.0</span>
              </div>
              <div className="space-y-1">
                <div className="flex text-amber-400 space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-[11px] text-slate-600 font-extrabold flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{approvedReviews.length} Verified Reviews</span>
                </div>
              </div>
            </div>

            {/* Buttons & Navigation Arrows */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSubmittedSuccess(false);
                  setIsFormOpen(true);
                }}
                className="flex-1 sm:flex-initial min-h-[44px] px-4 sm:px-5 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-indigo-200 flex items-center justify-center space-x-2 transition-all lg:hover:scale-105 cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>WRITE REVIEW</span>
              </button>

              <button
                type="button"
                onClick={() => setIsQrModalOpen(true)}
                className="min-h-[44px] px-3.5 sm:px-4 py-3 bg-white hover:bg-slate-50 text-slate-800 rounded-2xl border-2 border-slate-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 shadow-sm transition-all lg:hover:scale-105 cursor-pointer"
                title="Scan QR Code to submit review on mobile"
              >
                <QrCode className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>QR</span>
              </button>

              {/* Slider Quick Controls */}
              {totalPages > 1 && (
                <div className="flex items-center space-x-1.5">
                  <button
                    type="button"
                    onClick={prevPage}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center bg-white hover:bg-indigo-50 active:scale-95 text-slate-800 rounded-2xl border-2 border-slate-200 shadow-sm transition-all cursor-pointer hover:border-indigo-300"
                    title="Previous Reviews"
                    aria-label="Previous Reviews"
                  >
                    <ChevronLeft className="w-4 h-4 text-indigo-700" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPage}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center bg-white hover:bg-indigo-50 active:scale-95 text-slate-800 rounded-2xl border-2 border-slate-200 shadow-sm transition-all cursor-pointer hover:border-indigo-300"
                    title="Next Reviews"
                    aria-label="Next Reviews"
                  >
                    <ChevronRight className="w-4 h-4 text-indigo-700" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Single Row Reviews Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 xl:gap-10"
          >
            {visibleReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white p-5 sm:p-7 xl:p-9 rounded-[24px] sm:rounded-[28px] border border-indigo-100 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between relative group text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl ${rev.avatarColor || "bg-indigo-500"} text-white font-black text-base sm:text-lg flex items-center justify-center shadow-sm shrink-0 uppercase`}>
                        {rev.reviewerName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm sm:text-base text-slate-900 leading-snug flex items-center space-x-1.5">
                          <span>{rev.reviewerName}</span>
                          {rev.isVerified && (
                            <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-50 shrink-0" />
                          )}
                        </h4>
                      </div>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1 pt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-100 text-slate-200"
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-1.5">{rev.rating}.0</span>
                  </div>

                  {/* Review Title & Comment */}
                  <div className="space-y-1.5 pt-1">
                    <h5 className="font-extrabold text-sm text-indigo-950 leading-snug">
                      "{rev.title}"
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed italic">
                      {rev.comment}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                {rev.tags && rev.tags.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {rev.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold text-indigo-700 bg-indigo-50/80 border border-indigo-100 px-2.5 py-1 rounded-lg"
                      >
                        ✓ {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Carousel Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-indigo-100/70">
            <div className="text-xs font-semibold text-slate-500">
              Showing <span className="font-bold text-slate-800">{currentPage * itemsPerPage + 1}–{Math.min((currentPage + 1) * itemsPerPage, approvedReviews.length)}</span> of <span className="font-bold text-slate-800">{approvedReviews.length}</span> verified parent reviews
            </div>

            <div className="flex items-center space-x-2 sm:space-x-3">
              <button
                type="button"
                onClick={prevPage}
                className="min-h-[40px] px-3 py-2 bg-white hover:bg-indigo-50 text-indigo-900 border border-indigo-200 rounded-xl shadow-sm transition-all cursor-pointer flex items-center space-x-1 hover:border-indigo-300"
              >
                <ChevronLeft className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold">Previous</span>
              </button>

              <div className="flex items-center space-x-1.5 px-1">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentPage(idx)}
                    aria-label={`Go to review page ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      currentPage === idx
                        ? "w-7 bg-indigo-600 shadow-sm"
                        : "w-2.5 bg-slate-200 hover:bg-slate-300"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextPage}
                className="min-h-[40px] px-3 py-2 bg-white hover:bg-indigo-50 text-indigo-900 border border-indigo-200 rounded-xl shadow-sm transition-all cursor-pointer flex items-center space-x-1 hover:border-indigo-300"
              >
                <span className="text-xs font-bold">Next</span>
                <ChevronRight className="w-4 h-4 text-indigo-600" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* MODAL 1: WRITE A REVIEW FORM */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFormOpen(false)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/65 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[24px] sm:rounded-[32px] max-w-lg w-full border border-indigo-100 shadow-2xl relative max-h-[90dvh] flex flex-col overflow-hidden text-left"
            >
              {/* Sticky Header */}
              <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50 border-b border-indigo-100 shrink-0">
                <div className="space-y-1">
                  <div className="inline-flex items-center space-x-1.5 bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-indigo-100">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Parent Feedback Form</span>
                  </div>
                  <h3 className="font-display font-black text-lg sm:text-xl text-slate-900">
                    Share Your School Experience
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  aria-label="Close review form"
                  className="min-w-[44px] min-h-[44px] -mr-1 text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
                {submittedSuccess ? (
                  <div className="p-5 sm:p-6 text-center space-y-4 bg-emerald-50/90 border border-emerald-200 rounded-2xl">
                    <div className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-1">
                      <h4 className="font-black text-lg text-emerald-950">Thank You for Your Review!</h4>
                      <p className="text-xs font-bold text-emerald-800 leading-relaxed">
                        Your review has been successfully submitted and dispatched to school management.
                      </p>
                    </div>

                    <div className="p-3.5 bg-white rounded-xl border border-emerald-200 text-left space-y-2">
                      <div className="flex items-center space-x-2 text-xs font-extrabold text-indigo-950 break-all">
                        <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
                        <span>Sent to: info@shristiacademy.edu.np</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[11px] font-bold text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>Status: Pending Principal/Administrator Approval</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-normal pt-1 border-t border-slate-100">
                        Once reviewed by school management, your testimonial will appear live on our school review wall.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSuccess(false);
                        setIsFormOpen(false);
                        setReviewerName("");
                        setTitle("");
                        setComment("");
                      }}
                      className="w-full min-h-[46px] py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black cursor-pointer transition-colors"
                    >
                      CLOSE WINDOW
                    </button>
                  </div>
                ) : (
                  <form id="parent-review-form" onSubmit={handleSubmit} className="space-y-4">
                    {/* Reviewer Name */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        YOUR FULL NAME *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Krishna Joshi / Shantivani Pradhan"
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        className="w-full min-h-[44px] bg-slate-50 border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-600"
                      />
                    </div>

                    {/* Rating selection */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        STAR RATING *
                      </label>
                      <div className="flex flex-wrap items-center gap-1.5 bg-slate-50 p-2.5 sm:p-3 rounded-xl border border-indigo-100">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="p-1.5 lg:hover:scale-125 transition-transform cursor-pointer"
                            aria-label={`Rate ${star} stars`}
                          >
                            <Star
                              className={`w-7 h-7 ${
                                star <= rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-slate-300 fill-slate-100"
                              }`}
                            />
                          </button>
                        ))}
                        <span className="text-xs font-black text-amber-600 ml-1">
                          {rating} / 5 Stars
                        </span>
                      </div>
                    </div>

                    {/* Review Title */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        SHORT SUMMARY / TITLE
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Child-centered school with passionate teachers!"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full min-h-[44px] bg-slate-50 border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-600"
                      />
                    </div>

                    {/* Review Content */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        DETAILED COMMENT / FEEDBACK *
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Share what you appreciate most about Shristi Academy..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full bg-slate-50 border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-600"
                      />
                    </div>

                    {/* Strength Badges selection */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-bold text-slate-700 uppercase">
                        SELECT KEY STRENGTHS (OPTIONAL)
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {availableTags.map((tag) => {
                          const isSelected = selectedTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleTag(tag)}
                              className={`px-3 py-1.5 min-h-[36px] rounded-lg text-[11px] font-mono font-bold cursor-pointer transition-all ${
                                isSelected
                                  ? "bg-indigo-600 text-white shadow-sm"
                                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                              }`}
                            >
                              {isSelected ? "✓ " : "+ "}{tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 font-medium italic">
                      ℹ️ Submitted reviews are sent to <strong>info@shristiacademy.edu.np</strong> and appear after Principal/Admin review.
                    </p>
                  </form>
                )}
              </div>

              {/* Sticky Footer */}
              {!submittedSuccess && (
                <div className="px-4 sm:px-6 py-3 sm:py-4 bg-slate-50 border-t border-indigo-100 flex flex-col-reverse sm:flex-row items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    form="parent-review-form"
                    className="w-full sm:flex-1 min-h-[46px] py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-mono font-black rounded-xl text-xs tracking-wider shadow-lg shadow-indigo-200 flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>SUBMIT PARENT REVIEW</span>
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 2: QR CODE SCAN & PRINT POSTER */}
      <AnimatePresence>
        {isQrModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsQrModalOpen(false)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/65 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[24px] sm:rounded-[32px] max-w-md w-full border border-indigo-100 shadow-2xl relative text-center max-h-[90dvh] flex flex-col overflow-hidden"
            >
              {/* Sticky Header */}
              <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-slate-50 border-b border-indigo-100 shrink-0">
                <div className="inline-flex items-center space-x-1.5 bg-pink-100 text-pink-900 px-3 py-1 rounded-full text-[11px] font-mono font-bold">
                  <QrCode className="w-3.5 h-3.5 text-pink-600" />
                  <span>Mobile Review QR</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQrModalOpen(false)}
                  aria-label="Close QR modal"
                  className="min-w-[44px] min-h-[44px] -mr-1 text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900">
                    Scan to Write a Review
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Scanning this QR code opens the <strong>Review Form</strong> directly on smartphones so parents can leave feedback in 1 minute.
                  </p>
                </div>

                {/* QR Code Graphic Stand */}
                <div className="p-4 sm:p-6 bg-gradient-to-br from-indigo-50 via-slate-50 to-pink-50 rounded-2xl border border-indigo-100 space-y-3 shadow-inner">
                  <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-md inline-block">
                    <img
                      src={qrCodeImageUrl}
                      alt="Shristi Academy Parent Review QR Code"
                      className="w-40 h-40 sm:w-48 sm:h-48 object-contain mx-auto"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-extrabold text-indigo-900 block">
                      🏫 SHRISTI ACADEMY PARENT FEEDBACK
                    </span>
                    <p className="text-[11px] text-slate-500 font-bold break-all">
                      Direct Link: info@shristiacademy.edu.np
                    </p>
                  </div>
                </div>

                {/* Poster Printing Note */}
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-left text-amber-900 text-xs font-bold flex items-start space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>School Desk Stand:</strong> Display this QR stand at the front reception counter or principal's office.
                  </span>
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="px-4 sm:px-6 py-3 sm:py-4 bg-slate-50 border-t border-indigo-100 flex flex-col sm:flex-row items-center justify-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-mono font-bold flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>PRINT QR STAND</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setIsQrModalOpen(false)}
                  className="w-full sm:flex-1 min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-mono font-black cursor-pointer"
                >
                  CLOSE WINDOW
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
