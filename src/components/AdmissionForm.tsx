import { useState, FormEvent } from "react";
import { 
  User, Mail, Phone, School, Check, 
  ArrowRight, ShieldCheck, FileCheck2, AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AdmissionFormProps {
  onSubmitQuery: (query: {
    studentName: string;
    parentName: string;
    email: string;
    mobileNo: string;
    gradeOfInterest: string;
    previousSchool: string;
    district: string;
  }) => void;
}

export default function AdmissionForm({ onSubmitQuery }: AdmissionFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Form Fields State variables
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [gradeOfInterest, setGradeOfInterest] = useState("Primary School (Grade 1 - 5)");
  const [previousSchool, setPreviousSchool] = useState("");
  const [district, setDistrict] = useState("Kathmandu");

  // Local helper submit
  const handleProceedNext = () => {
    if (step === 1) {
      if (!studentName.trim() || !parentName.trim() || !mobileNo.trim()) {
        setFormError("Please fill in Student Name, Parent Name, and Mobile Number to proceed.");
        return;
      }
      setFormError(null);
      setStep(2);
    }
  };

  const handleSubmitFinal = (e: FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !parentName.trim() || !mobileNo.trim() || !gradeOfInterest) {
      setFormError("Please ensure all required fields are complete.");
      return;
    }

    setFormError(null);

    // Submit up to App state manager
    onSubmitQuery({
      studentName,
      parentName,
      email: email || "no-email@shristi.edu.np",
      mobileNo,
      gradeOfInterest,
      previousSchool: previousSchool || "K-10 Board School",
      district
    });

    setIsSubmitted(true);
  };

  const handleResetForm = () => {
    setStep(1);
    setIsSubmitted(false);
    setFormError(null);
    setStudentName("");
    setParentName("");
    setEmail("");
    setMobileNo("");
    setGradeOfInterest("Primary School (Grade 1 - 5)");
    setPreviousSchool("");
    setDistrict("Kathmandu");
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 bg-transparent text-slate-800 relative overflow-hidden" id="admission">
      {/* Background glare */}
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-indigo-200/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-pink-200/20 blur-[120px] pointer-events-none" />

      <div className="max-w-[1720px] 2xl:max-w-[1800px] mx-auto space-y-8 sm:space-y-12 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 bg-white/95 backdrop-blur-md p-5 sm:p-7 rounded-[24px] sm:rounded-3xl border border-indigo-100 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-full inline-block border border-indigo-100">
            Admissions Hub
          </span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Begin Your Academic Journey Today
          </h2>
          <p className="text-slate-600 font-normal text-sm sm:text-base leading-relaxed">
            Fill out our digital query wizard to reserve slots, request syllabus schedules, or schedule individual counseling sessions with Shristi Academy academic registrar office.
          </p>
        </div>

        {/* Wizard Main block */}
        <div className="max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto bg-white/96 backdrop-blur-md border border-indigo-100 p-5 sm:p-8 md:p-10 xl:p-12 rounded-[24px] sm:rounded-[32px] shadow-2xl shadow-indigo-100/30 relative font-sans">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form-wizard"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5 sm:space-y-6 text-left"
              >
                {/* Step indicator header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-indigo-50/80">
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-bold text-xs text-indigo-700 shrink-0">
                      0{step}
                    </span>
                    <span className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                      {step === 1 ? "Student Demographics" : "Academic Grades & Core Studies"}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 font-semibold">Step {step} of 2</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full transition-all duration-300"
                    style={{ width: step === 1 ? "50%" : "100%", backgroundColor: "#4f46e5" }}
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-medium"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="flex-1">{formError}</span>
                  </div>
                )}

                {/* STEP 1 FIELDS */}
                {step === 1 ? (
                  <div className="space-y-4 pt-2">
                    
                    {/* Student Name */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">STUDENT FULL NAME *</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="text"
                          placeholder="e.g. Aayush Sapkota"
                          value={studentName}
                          onChange={(e) => {
                            setStudentName(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          className="w-full min-h-[44px] bg-white border border-indigo-100 pl-11 pr-4 py-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-semibold shadow-inner"
                        />
                      </div>
                    </div>

                    {/* Parent Name */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">GUARDIAN / PARENT FULL NAME *</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="text"
                          placeholder="e.g. Ram Bahadur Sapkota"
                          value={parentName}
                          onChange={(e) => {
                            setParentName(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          className="w-full min-h-[44px] bg-white border border-indigo-100 pl-11 pr-4 py-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-semibold shadow-inner"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Mobile Contact */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">MOBILE CONTACT NUMBER *</label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            required
                            type="tel"
                            inputMode="tel"
                            placeholder="e.g. 98510XXXXX"
                            value={mobileNo}
                            onChange={(e) => {
                              setMobileNo(e.target.value);
                              if (formError) setFormError(null);
                            }}
                            className="w-full min-h-[44px] bg-white border border-indigo-100 pl-11 pr-4 py-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-semibold shadow-inner"
                          />
                        </div>
                      </div>

                      {/* Email Address */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">EMAIL ADDRESS (OPTIONAL)</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            placeholder="aayush@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full min-h-[44px] bg-white border border-indigo-100 pl-11 pr-4 py-3 rounded-xl text-sm sm:text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-semibold shadow-inner"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={handleProceedNext}
                        className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-95 rounded-2xl text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center space-x-2 transition-all shadow-md shadow-indigo-100 sm:hover:translate-y-[-2px]"
                      >
                        <span>Configure school details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                ) : (
                  
                  /* STEP 2 FIELDS */
                  <form onSubmit={handleSubmitFinal} className="space-y-4 pt-2">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Grade seeking list */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">STREAM / GRADE SEEKING *</label>
                        <select
                          value={gradeOfInterest}
                          onChange={(e) => setGradeOfInterest(e.target.value)}
                          className="w-full min-h-[44px] bg-white border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600"
                        >
                          <option value="Kindergarten Foundation Class">Kindergarten Foundation Class</option>
                          <option value="Primary School (Class 1 - 5)">Primary School (Class 1 - 5)</option>
                          <option value="Lower Secondary School (Class 6 - 8)">Lower Secondary School (Class 6 - 8)</option>
                          <option value="Secondary School (Class 9 - 10)">Secondary School (Class 9 - 10)</option>
                        </select>
                      </div>

                      {/* District of origin */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">DISTRICT OF ORIGIN</label>
                        <select
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full min-h-[44px] bg-white border border-indigo-100 p-3 rounded-xl text-sm sm:text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600"
                        >
                          <option value="Kathmandu">Kathmandu</option>
                          <option value="Bhaktapur">Bhaktapur</option>
                          <option value="Lalitpur">Lalitpur</option>
                          <option value="Chitwan">Chitwan</option>
                          <option value="Kavre">Kavre</option>
                          <option value="Other Districts">Other Districts (Outside Valley)</option>
                        </select>
                      </div>
                    </div>

                    {/* Previous Academic School */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">LAST BOARDED SCHOOL / COLLEGE</label>
                      <div className="relative">
                        <School className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="e.g. Sagarmatha School, Kathmandu"
                          value={previousSchool}
                          onChange={(e) => setPreviousSchool(e.target.value)}
                          className="w-full min-h-[44px] bg-white border border-indigo-100 pl-11 pr-4 py-3 rounded-xl text-sm sm:text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 shadow-inner"
                        />
                      </div>
                    </div>

                    <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-2xl flex items-start space-x-2.5">
                      <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-600 leading-normal font-medium">
                        Your data is safe under school policies. It will directly propagate into Principal Vani Pradhan&apos;s CMS review dashboard securely.
                      </p>
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setFormError(null);
                          setStep(1);
                        }}
                        className="w-full sm:w-auto min-h-[46px] px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer border border-indigo-100 transition-colors"
                      >
                        BACK TO STEP 1
                      </button>

                      <button
                        type="submit"
                        className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-bold rounded-2xl text-xs uppercase cursor-pointer flex items-center justify-center space-x-2 transition-all shadow-md shadow-indigo-100"
                      >
                        <FileCheck2 className="w-4 h-4 text-purple-200" />
                        <span>SUBMIT REGISTRATION QUERY</span>
                      </button>
                    </div>

                  </form>
                )}
              </motion.div>
            ) : (
              
              /* CONFIRMATION SUCCESS VIEW */
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6 text-slate-800"
              >
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-full flex items-center justify-center mx-auto shadow-md animate-bounce">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-black text-2xl text-slate-900 tracking-tight">Query Successfully Filed!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto font-medium leading-relaxed">
                    Namaste <strong>{studentName}</strong>, your query regarding <strong>{gradeOfInterest}</strong> has been securely logged into the school admissions directory.
                  </p>
                </div>

                <div className="bg-[#FAF9F6] p-5 rounded-2xl border border-indigo-100 max-w-md mx-auto text-left space-y-2 font-medium text-slate-600 text-xs shadow-inner">
                  <p className="font-bold text-indigo-700 text-xs uppercase tracking-wider">Next Steps & Information:</p>
                  <p>1. This query has been registered in the live school directory database.</p>
                  <p>2. Our academic staff will audit your previous school listings: <strong className="text-slate-800">{previousSchool || "N/A"}</strong>.</p>
                  <p>3. A counselor will dial your mobile contacts: <strong className="text-slate-800">{mobileNo}</strong> shortly.</p>
                  <p className="text-emerald-700 pt-1 text-xs font-semibold">✓ Prepared for secure verification at: <strong className="text-emerald-800">info@shristiacademy.edu.np</strong></p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <a
                    href={`mailto:info@shristiacademy.edu.np?subject=${encodeURIComponent(
                      `[Shristi Academy Admission] ${studentName} - ${gradeOfInterest}`
                    )}&body=${encodeURIComponent(
                      `Dear Administrator,\n\nI am submitting an official registration query for Shristi Academy (Mid-Baneshwor, Kathmandu).\n\nDetails:\n- Student: ${studentName}\n- Parent Name: ${parentName}\n- Group/Grade: ${gradeOfInterest}\n- Contact Number: ${mobileNo}\n- Contact Email: ${email || "None"}\n- Previous Institution: ${previousSchool || "N/A"}\n- District: ${district}\n\nPlease help us complete formal verification.\n\nWarm regards,\n${parentName}`
                    )}`}
                    className="w-full sm:w-auto min-h-[46px] px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-md cursor-pointer sm:hover:translate-y-[-1.5px]"
                  >
                    <Mail className="w-3.5 h-3.5 text-indigo-200" />
                    <span>SEND VIA EMAIL</span>
                  </a>

                  <button
                    onClick={handleResetForm}
                    className="w-full sm:w-auto min-h-[46px] px-5 py-3 bg-white text-slate-700 border border-indigo-200 hover:bg-[#FAF9F6] font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                  >
                    SUBMIT ANOTHER QUERY
                  </button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
