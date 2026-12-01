import { useState, FormEvent } from "react";
import { 
  MessageSquare, Lock, Unlock, Send, CheckCircle, 
  Trash2, ShieldCheck, Key, AlertCircle, MessageCircleCode
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SuggestionInquiry } from "../types";

interface SuggestionsSectionProps {
  suggestions: SuggestionInquiry[];
  onAddSuggestion: (suggestion: SuggestionInquiry) => void;
  isAdmin: boolean;
  onAddReply?: (id: string, reply: string) => void;
  onDeleteSuggestion?: (id: string) => void;
}

export default function SuggestionsSection({
  suggestions,
  onAddSuggestion,
  isAdmin,
  onAddReply,
  onDeleteSuggestion
}: SuggestionsSectionProps) {
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMobile, setFormMobile] = useState("");
  const [formCategory, setFormCategory] = useState("School Facilities");
  const [formTitle, setFormTitle] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formPin, setFormPin] = useState("");
  const [formError, setFormError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Lock status
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({});
  const [unlockInputs, setUnlockInputs] = useState<Record<string, string>>({});
  const [unlockErrors, setUnlockErrors] = useState<Record<string, string>>({});

  // Admin reply states
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});

  const categories = [
    "School Facilities",
    "Academic Quality",
    "ECA & Sports Track",
    "Safety & Nurture",
    "Nutritious Cafeteria",
    "Other/General Inquiry"
  ];

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    const hasEmail = formEmail.trim().length > 0;
    const hasMobile = formMobile.trim().length > 0;

    if (!formName.trim() || (!hasEmail && !hasMobile) || !formTitle.trim() || !formContent.trim()) {
      setFormError("Please fill in Parent Name, at least one contact method (Email or Mobile Number), Subject, and Message.");
      return;
    }

    if (hasEmail && (!formEmail.includes("@") || !formEmail.includes("."))) {
      setFormError("Please enter a valid email address (e.g. parent@gmail.com).");
      return;
    }

    if (hasMobile && formMobile.trim().length < 7) {
      setFormError("Please enter a valid mobile/phone number (e.g. +977-9841234567).");
      return;
    }

    if (!/^\d{4}$/.test(formPin)) {
      setFormError("Please enter a 4-digit numeric PIN (e.g. 1234) to protect your message details.");
      return;
    }

    const created: SuggestionInquiry = {
      id: "suggest-" + Date.now(),
      title: formTitle,
      parentName: formName,
      email: formEmail.trim(),
      mobileNo: formMobile.trim(),
      category: formCategory,
      content: formContent,
      pin: formPin,
      createdAtMs: Date.now(),
      submittedAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    onAddSuggestion(created);

    setFormTitle("");
    setFormName("");
    setFormEmail("");
    setFormMobile("");
    setFormContent("");
    setFormPin("");
    setFormError("");
    setShowForm(false);

    setSuccessMsg("Your inquiry/suggestion was saved to the school board! Use your 4-digit PIN below anytime to view details and replies.");
    setTimeout(() => setSuccessMsg(""), 7000);
  };

  const handleUnlockSubmit = (id: string, pin: string, entryPin: string) => {
    if (pin === entryPin) {
      setUnlockedIds(prev => ({ ...prev, [id]: true }));
      setUnlockErrors(prev => ({ ...prev, [id]: "" }));
    } else {
      setUnlockErrors(prev => ({ ...prev, [id]: "Invalid 4-digit code. Please try again." }));
    }
  };

  const handleReplySubmit = (id: string) => {
    const text = replyInputs[id];
    if (!text || !text.trim()) return;
    if (onAddReply) {
      onAddReply(id, text);
      setReplyInputs(prev => ({ ...prev, [id]: "" }));
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 bg-transparent font-sans">
      <div className="max-w-[1600px] xl:max-w-[1720px] 2xl:max-w-[1800px] mx-auto space-y-8 sm:space-y-12">
        
        {/* SECTION HEADER */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-2xl mx-auto bg-white/75 backdrop-blur-xs p-5 sm:p-6 rounded-[24px] sm:rounded-3xl border border-indigo-100/70 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 rounded-full inline-block">
            👪 Community Voice Board
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
            Parents' Shared Suggestion Desk
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed">
            We value your voice! Parents can submit general inquiries, suggestions, or feedback. 
            Set a <strong className="text-indigo-700 font-semibold">4-digit lock code</strong> so details remain private between you and academic heads.
          </p>
        </div>

        {/* Success Alert */}
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-4 sm:p-5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl sm:rounded-3xl text-xs flex items-start space-x-3 shadow-lg"
            >
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">{successMsg}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FRONT ACTIONS AREA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-white border border-indigo-100 rounded-[24px] sm:rounded-3xl shadow-sm text-left">
          <div>
            <h4 className="font-extrabold text-slate-800 text-sm">Have something to ask our Cabinet?</h4>
            <p className="text-xs text-slate-500 font-medium mt-0.5">No account login required. Write securely in under 3 minutes.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFormError("");
              setShowForm(!showForm);
            }}
            className="w-full sm:w-auto min-h-[46px] px-5 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-bold rounded-2xl text-xs transition-all shadow-md cursor-pointer tracking-wider uppercase shrink-0"
          >
            {showForm ? "✕ CLOSE WRITING DESK" : "✍ Write an Inquiry / Suggestion"}
          </button>
        </div>

        {/* WRITING DESK EXPANDED FORM */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <form 
                onSubmit={handleFormSubmit}
                className="bg-white border border-indigo-100 p-4 sm:p-6 md:p-8 rounded-[24px] sm:rounded-[32px] shadow-xl text-left space-y-5 sm:space-y-6"
              >
                <div className="flex items-center space-x-3 border-b border-indigo-50 pb-4">
                  <div className="w-9 h-9 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Write Anonymous or Signed Suggestion</h4>
                    <p className="text-[11px] text-slate-500 font-medium">Real-time submission ledger for Shristi council</p>
                  </div>
                </div>

                {formError && (
                  <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      PARENT / GUARDIAN NAME <span className="text-pink-600">*REQUIRED</span>
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Ram Bahadur Thapa"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full min-h-[44px] bg-[#FAF9F6] border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:border-indigo-600 font-semibold shadow-inner"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      CATEGORY AREA
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full min-h-[44px] bg-[#FAF9F6] border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:border-indigo-600 font-semibold"
                    >
                      {categories.map((cat, i) => (
                        <option key={i} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      EMAIL ADDRESS <span className="text-indigo-600 font-extrabold">*EMAIL OR PHONE</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. parent.name@gmail.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full min-h-[44px] bg-[#FAF9F6] border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:border-indigo-600 font-semibold shadow-inner"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      MOBILE / PHONE NO <span className="text-indigo-600 font-extrabold">*EMAIL OR PHONE</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +977-9841234567"
                      value={formMobile}
                      onChange={(e) => setFormMobile(e.target.value)}
                      className="w-full min-h-[44px] bg-[#FAF9F6] border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:border-indigo-600 font-semibold shadow-inner"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      INQUIRY SUBJECT / TITLE <span className="text-pink-600">*REQUIRED</span>
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Brief title summarizing your request or feedback..."
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      className="w-full min-h-[44px] bg-[#FAF9F6] border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:border-indigo-600 font-semibold shadow-inner"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      YOUR MESSAGE / EXPLANATION <span className="text-pink-600">*REQUIRED</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Provide precise details so Principal Vani Pradhan and academic heads can respond directly..."
                      value={formContent}
                      onChange={(e) => setFormContent(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:border-indigo-600 font-medium shadow-inner"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-mono font-bold text-slate-700 uppercase flex items-center">
                      <Key className="w-3.5 h-3.5 text-indigo-600 mr-1 shrink-0" />
                      SET 4-DIGIT PIN CODE <span className="text-pink-600 ml-1">*REQUIRED</span>
                    </label>
                    <input
                      required
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      pattern="\d{4}"
                      placeholder="e.g. 5056"
                      value={formPin}
                      onChange={(e) => setFormPin(e.target.value.replace(/\D/g, ""))}
                      className="w-full sm:max-w-xs min-h-[44px] bg-indigo-50/50 border border-indigo-200 p-3 rounded-xl text-sm text-indigo-900 focus:outline-none focus:border-indigo-600 font-mono font-black shadow-inner tracking-widest text-center"
                    />
                    <p className="text-[11px] text-slate-500 font-medium pt-1 leading-relaxed">
                      🔒 Entries are protected with your 4-digit PIN and retained safely for up to <strong>1 year (365 days)</strong>.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-mono font-black tracking-wider rounded-xl shadow-md cursor-pointer flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5 text-indigo-200 shrink-0" />
                    <span>FILE TO CABINET BOARD</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* COMPLAINTS/SUGGESTIONS CHRONOLOGY LEDGER */}
        <div className="space-y-5 sm:space-y-6 text-left">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-indigo-100/70 pb-3">
            <h3 className="font-display font-black text-base sm:text-lg text-slate-900">
              Active Suggestion Ledger ({suggestions.length})
            </h3>
            {isAdmin && (
              <span className="flex items-center text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded-md font-bold uppercase">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 shrink-0" />
                Cabinet Master Bypass: Allowed
              </span>
            )}
          </div>

          {suggestions.length > 0 ? (
            <div className="space-y-5 sm:space-y-6">
              {suggestions.map((item) => {
                const isSecured = !isAdmin && !unlockedIds[item.id];
                const codeInputValue = unlockInputs[item.id] || "";
                const codeErrorStr = unlockErrors[item.id] || "";

                return (
                  <div 
                    key={item.id}
                    className="p-4 sm:p-6 bg-white border border-indigo-100/70 rounded-[24px] sm:rounded-[32px] shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between space-y-4"
                  >
                    {/* Header tags */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10.5px] font-mono font-bold text-slate-500 bg-[#FAF9F6] px-2.5 py-1 rounded-lg border border-indigo-100/50">
                          {item.submittedAt}
                        </span>
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50/80 px-2.5 py-1 rounded-lg border border-indigo-100/30 font-mono">
                          {item.category}
                        </span>
                      </div>

                      <span className={`inline-flex items-center text-[9.5px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg border ${
                        isSecured 
                          ? "bg-amber-50 border-amber-200 text-amber-700"
                          : "bg-emerald-50 border-emerald-200 text-emerald-800"
                      }`}>
                        {isSecured ? (
                          <>
                            <Lock className="w-3 h-3 mr-1 text-amber-600 shrink-0" />
                            Private Details Locked
                          </>
                        ) : (
                          <>
                            <Unlock className="w-3 h-3 mr-1 text-emerald-600 shrink-0 animate-pulse" />
                            Details Unlocked
                          </>
                        )}
                      </span>
                    </div>

                    {/* Meta Subject */}
                    <div className="space-y-1">
                      <h4 className="font-display font-black text-base text-slate-900 tracking-tight leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-semibold">
                        Submitted by Parent: <strong className="text-slate-700 font-extrabold">{item.parentName}</strong>
                      </p>
                    </div>

                    {/* Text Body container */}
                    <div>
                      {isSecured ? (
                        <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200/70 space-y-4 text-center">
                          <div className="flex flex-col items-center justify-center space-y-1.5">
                            <Lock className="w-5 h-5 text-indigo-400" />
                            <p className="text-slate-700 font-bold text-xs">This parent inquiry contains private feedback.</p>
                            <p className="text-[11px] text-slate-500 font-medium max-w-md">Enter the 4-digit code set during submission to unlock full details and school replies:</p>
                          </div>

                          <div className="max-w-xs mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                            <input
                              type="password"
                              inputMode="numeric"
                              maxLength={4}
                              placeholder="4-digit PIN"
                              value={codeInputValue}
                              onChange={(e) => setUnlockInputs(prev => ({ ...prev, [item.id]: e.target.value.replace(/\D/g, "") }))}
                              className="w-full min-h-[44px] bg-white border border-indigo-200 p-2.5 rounded-xl text-center text-sm text-indigo-950 font-mono font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-600/15 placeholder:tracking-normal placeholder:font-sans placeholder:text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => handleUnlockSubmit(item.id, item.pin, codeInputValue)}
                              className="min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-mono font-bold rounded-xl cursor-pointer transition-colors shadow-sm shrink-0"
                            >
                              Unlock
                            </button>
                          </div>

                          {codeErrorStr && (
                            <p className="text-pink-600 font-mono font-bold text-[11px]">{codeErrorStr}</p>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-4 pt-1 animate-fadeIn">
                          {/* Submitter Contact Details */}
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700 font-bold bg-indigo-50/50 p-3 rounded-2xl border border-indigo-100/60">
                            <span className="flex items-center text-indigo-900 break-all">
                              <span className="text-[10px] font-mono text-slate-500 uppercase mr-1">Email:</span>
                              <strong>{item.email || "N/A"}</strong>
                            </span>
                            <span className="flex items-center text-indigo-900">
                              <span className="text-[10px] font-mono text-slate-500 uppercase mr-1">Phone:</span>
                              <strong>{item.mobileNo || "N/A"}</strong>
                            </span>
                          </div>

                          <div className="p-3.5 sm:p-4 bg-indigo-50/20 border border-indigo-100/50 rounded-2xl">
                            <p className="text-[10px] text-indigo-500 font-mono uppercase font-black tracking-wider mb-1">Parent Message Details:</p>
                            <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed whitespace-pre-wrap">
                              {item.content}
                            </p>
                          </div>

                          {/* Render Admin Replies */}
                          <div className="space-y-2.5">
                            <h5 className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-700 flex items-center">
                              <MessageSquare className="w-3 h-3 mr-1" />
                              Official Cabinet Clarifications:
                            </h5>

                            {item.adminReply ? (
                              <div className="p-3.5 sm:p-4 bg-gradient-to-r from-emerald-50/50 to-indigo-50/30 border border-emerald-200 rounded-2xl space-y-2 shadow-sm">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="inline-flex items-center space-x-1 bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                                    <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                                    <span>COUNCIL ANSWERED</span>
                                  </span>
                                  <span className="text-[9.5px] font-mono font-bold text-slate-400">
                                    {item.repliedAt || "Live Portal"}
                                  </span>
                                </div>
                                <p className="text-slate-800 font-bold text-xs sm:text-sm leading-relaxed">
                                  "{item.adminReply}"
                                </p>
                              </div>
                            ) : (
                              <div className="p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center text-xs text-slate-400 font-medium">
                                No official cabinet response has been published yet.
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Footer Actions (Admin Controls) */}
                    {isAdmin && (
                      <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-mono text-purple-600 font-black tracking-wider block uppercase">Cabinet Reply Management:</span>
                          {onDeleteSuggestion && (
                            <button
                              type="button"
                              onClick={() => onDeleteSuggestion(item.id)}
                              className="text-pink-600 hover:text-pink-800 font-mono font-bold flex items-center space-x-1 cursor-pointer bg-pink-50 hover:bg-pink-100 px-3 py-1.5 rounded-lg border border-pink-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>DELETE</span>
                            </button>
                          )}
                        </div>

                        {onAddReply && (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              placeholder="Type official response, then tap Reply..."
                              value={replyInputs[item.id] || ""}
                              onChange={(e) => setReplyInputs(prev => ({ ...prev, [item.id]: e.target.value }))}
                              className="flex-grow min-h-[44px] bg-white border border-indigo-200 p-2.5 rounded-xl text-sm sm:text-xs font-bold focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleReplySubmit(item.id)}
                              className="min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-mono font-bold cursor-pointer shrink-0"
                            >
                              Reply
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 sm:p-12 bg-white rounded-[24px] sm:rounded-[32px] border border-indigo-100 text-center shadow-xl shadow-indigo-100/10">
              <MessageCircleCode className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h4 className="font-extrabold text-slate-700">No suggestions submitted yet</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Be the first to address a request to our administrative council! Click "Write an Inquiry" above.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
