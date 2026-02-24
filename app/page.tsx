"use client";

import React, { useState, useCallback } from "react";
import {
  FiUser,
  FiMail,
  FiLock,
  FiMapPin,
  FiSearch,
  FiStar,
  FiEdit2,
  FiCheckCircle,
  FiLogOut,
  FiDollarSign,
  FiClock,
  FiCalendar,
  FiBriefcase,
  FiUsers,
  FiMic,
  FiMicOff,
  FiChevronDown,
  FiPlus,
  FiFilter,
  FiPhone,
  FiGlobe,
  FiAward,
  FiTool,
  FiHome,
  FiFileText,
  FiArrowRight,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import {
  HiOutlineShieldCheck,
  HiOutlineLightBulb,
  HiOutlineSparkles,
} from "react-icons/hi";

// ─── Types ───────────────────────────────────────────────────────────────────
type Language = "en" | "hi" | "te";
type Role = "worker" | "employer";
type View = "login" | "signup" | "worker-dashboard" | "employer-dashboard";
type WorkerTab = "home" | "profile" | "search" | "jobs";
type EmployerTab = "home" | "post" | "search" | "workers";

interface WorkerProfile {
  name: string;
  phone: string;
  skills: string;
  experience: string;
  location: string;
  wage: string;
  availability: string;
}

interface JobPost {
  jobType: string;
  duration: string;
  budget: string;
  location: string;
  requiredSkills: string;
  description: string;
}

// ─── Translations ────────────────────────────────────────────────────────────
const translations: Record<Language, Record<string, string>> = {
  en: {
    appName: "JOBSAATHI",
    tagline: "Connecting Workers & Employers",
    login: "Login",
    signup: "Sign Up",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm Password",
    fullName: "Full Name",
    phone: "Phone Number",
    selectRole: "Select Role",
    worker: "Worker",
    employer: "Employer",
    loginBtn: "Login",
    signupBtn: "Create Account",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    welcome: "Welcome",
    home: "Home",
    profile: "Profile",
    search: "Search",
    jobs: "Jobs",
    workers: "Workers",
    postJob: "Post Job",
    editProfile: "Edit Profile",
    saveProfile: "Save Profile",
    cancelEdit: "Cancel",
    skills: "Skills",
    experience: "Experience",
    location: "Location",
    dailyWage: "Daily Wage",
    availability: "Availability",
    voiceInput: "Voice Input",
    stopVoice: "Stop Recording",
    jobRecommendations: "Recommended Jobs",
    searchJobs: "Search Jobs",
    ratings: "Ratings",
    verified: "Verified",
    verifiedBadge: "Verified Badge",
    jobType: "Job Type",
    duration: "Duration",
    budget: "Budget",
    requiredSkills: "Required Skills",
    description: "Description",
    postJobBtn: "Post Job",
    searchWorkers: "Search Workers",
    filterBySkill: "Filter by Skill",
    filterByLocation: "Filter by Location",
    filterByRating: "Filter by Rating",
    recommendedWorkers: "Recommended Workers",
    logout: "Logout",
    language: "Language",
    available: "Available",
    perDay: "per day",
    yearsExp: "years experience",
    apply: "Apply",
    viewProfile: "View Profile",
    contact: "Contact",
    hire: "Hire",
    applied: "Applied",
    posted: "Posted",
    noResults: "No results found",
    searchPlaceholder: "Search...",
    workerDesc: "Find jobs, build your profile, get hired",
    employerDesc: "Post jobs, find skilled workers",
    quickActions: "Quick Actions",
    recentActivity: "Recent Activity",
    profileComplete: "Profile Completion",
    totalJobs: "Jobs Available",
    totalWorkers: "Workers Available",
    myPostings: "My Postings",
    applications: "Applications",
    enterNameHint: "Enter your full name",
    enterPhoneHint: "Enter your phone number",
    enterSkillsHint: "e.g. Plumber, Electrician, Painter",
    enterExperienceHint: "e.g. 5 years",
    enterLocationHint: "e.g. Hyderabad",
    enterWageHint: "e.g. 800",
    enterAvailabilityHint: "e.g. Monday to Saturday",
    enterJobTypeHint: "e.g. Plumbing, Painting, Construction",
    enterDurationHint: "e.g. 3 days, 1 week",
    enterBudgetHint: "e.g. 5000",
    enterSkillsRequiredHint: "e.g. Plumber with 2+ years exp",
    enterDescriptionHint: "Describe the work...",
    jobPostedSuccess: "Job posted successfully!",
    profileSaved: "Profile saved successfully!",
  },
  hi: {
    appName: "JOBSAATHI",
    tagline: "कामगार और नियोक्ता को जोड़ना",
    login: "लॉग इन",
    signup: "साइन अप",
    email: "ईमेल",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड पुष्टि",
    fullName: "पूरा नाम",
    phone: "फ़ोन नंबर",
    selectRole: "भूमिका चुनें",
    worker: "कामगार",
    employer: "नियोक्ता",
    loginBtn: "लॉग इन करें",
    signupBtn: "खाता बनाएं",
    noAccount: "खाता नहीं है?",
    haveAccount: "पहले से खाता है?",
    welcome: "स्वागत है",
    home: "होम",
    profile: "प्रोफाइल",
    search: "खोजें",
    jobs: "नौकरियां",
    workers: "कामगार",
    postJob: "नौकरी पोस्ट करें",
    editProfile: "प्रोफाइल संपादित करें",
    saveProfile: "प्रोफाइल सहेजें",
    cancelEdit: "रद्द करें",
    skills: "कौशल",
    experience: "अनुभव",
    location: "स्थान",
    dailyWage: "दैनिक मजदूरी",
    availability: "उपलब्धता",
    voiceInput: "वॉयस इनपुट",
    stopVoice: "रिकॉर्डिंग बंद करें",
    jobRecommendations: "सुझाई गई नौकरियां",
    searchJobs: "नौकरी खोजें",
    ratings: "रेटिंग",
    verified: "सत्यापित",
    verifiedBadge: "सत्यापित बैज",
    jobType: "कार्य का प्रकार",
    duration: "अवधि",
    budget: "बजट",
    requiredSkills: "आवश्यक कौशल",
    description: "विवरण",
    postJobBtn: "नौकरी पोस्ट करें",
    searchWorkers: "कामगार खोजें",
    filterBySkill: "कौशल से फिल्टर",
    filterByLocation: "स्थान से फिल्टर",
    filterByRating: "रेटिंग से फिल्टर",
    recommendedWorkers: "सुझाए गए कामगार",
    logout: "लॉग आउट",
    language: "भाषा",
    available: "उपलब्ध",
    perDay: "प्रति दिन",
    yearsExp: "साल का अनुभव",
    apply: "आवेदन करें",
    viewProfile: "प्रोफाइल देखें",
    contact: "संपर्क करें",
    hire: "नियुक्त करें",
    applied: "आवेदित",
    posted: "पोस्ट किया",
    noResults: "कोई परिणाम नहीं मिला",
    searchPlaceholder: "खोजें...",
    workerDesc: "नौकरी खोजें, प्रोफाइल बनाएं, काम पाएं",
    employerDesc: "नौकरी पोस्ट करें, कुशल कामगार खोजें",
    quickActions: "त्वरित कार्य",
    recentActivity: "हाल की गतिविधि",
    profileComplete: "प्रोफाइल पूर्णता",
    totalJobs: "उपलब्ध नौकरियां",
    totalWorkers: "उपलब्ध कामगार",
    myPostings: "मेरी पोस्टिंग",
    applications: "आवेदन",
    enterNameHint: "अपना पूरा नाम दर्ज करें",
    enterPhoneHint: "अपना फ़ोन नंबर दर्ज करें",
    enterSkillsHint: "जैसे प्लंबर, इलेक्ट्रीशियन, पेंटर",
    enterExperienceHint: "जैसे 5 साल",
    enterLocationHint: "जैसे हैदराबाद",
    enterWageHint: "जैसे 800",
    enterAvailabilityHint: "जैसे सोमवार से शनिवार",
    enterJobTypeHint: "जैसे प्लंबिंग, पेंटिंग, निर्माण",
    enterDurationHint: "जैसे 3 दिन, 1 सप्ताह",
    enterBudgetHint: "जैसे 5000",
    enterSkillsRequiredHint: "जैसे 2+ साल अनुभव वाला प्लंबर",
    enterDescriptionHint: "काम का विवरण दें...",
    jobPostedSuccess: "नौकरी सफलतापूर्वक पोस्ट हो गई!",
    profileSaved: "प्रोफाइल सफलतापूर्वक सहेजी गई!",
  },
  te: {
    appName: "JOBSAATHI",
    tagline: "కార్మికులు & యజమానులను అనుసంధానం",
    login: "లాగిన్",
    signup: "సైన్ అప్",
    email: "ఇమెయిల్",
    password: "పాస్‌వర్డ్",
    confirmPassword: "పాస్‌వర్డ్ నిర్ధారణ",
    fullName: "పూర్తి పేరు",
    phone: "ఫోన్ నంబర్",
    selectRole: "పాత్ర ఎంచుకోండి",
    worker: "కార్మికుడు",
    employer: "యజమాని",
    loginBtn: "లాగిన్",
    signupBtn: "ఖాతా సృష్టించండి",
    noAccount: "ఖాతా లేదా?",
    haveAccount: "ఇప్పటికే ఖాతా ఉందా?",
    welcome: "స్వాగతం",
    home: "హోమ్",
    profile: "ప్రొఫైల్",
    search: "వెతకండి",
    jobs: "ఉద్యోగాలు",
    workers: "కార్మికులు",
    postJob: "ఉద్యోగం పోస్ట్",
    editProfile: "ప్రొఫైల్ సవరించు",
    saveProfile: "ప్రొఫైల్ సేవ్",
    cancelEdit: "రద్దు",
    skills: "నైపుణ్యాలు",
    experience: "అనుభవం",
    location: "ప్రదేశం",
    dailyWage: "రోజువారీ వేతనం",
    availability: "అందుబాటు",
    voiceInput: "వాయిస్ ఇన్‌పుట్",
    stopVoice: "రికార్డింగ్ ఆపు",
    jobRecommendations: "సిఫార్సు ఉద్యోగాలు",
    searchJobs: "ఉద్యోగాలు వెతకండి",
    ratings: "రేటింగ్‌లు",
    verified: "ధృవీకరించబడింది",
    verifiedBadge: "ధృవీకరణ బ్యాడ్జ్",
    jobType: "ఉద్యోగ రకం",
    duration: "వ్యవధి",
    budget: "బడ్జెట్",
    requiredSkills: "అవసరమైన నైపుణ్యాలు",
    description: "వివరణ",
    postJobBtn: "ఉద్యోగం పోస్ట్ చేయండి",
    searchWorkers: "కార్మికులను వెతకండి",
    filterBySkill: "నైపుణ్యం ద్వారా ఫిల్టర్",
    filterByLocation: "ప్రదేశం ద్వారా ఫిల్టర్",
    filterByRating: "రేటింగ్ ద్వారా ఫిల్టర్",
    recommendedWorkers: "సిఫార్సు కార్మికులు",
    logout: "లాగ్ అవుట్",
    language: "భాష",
    available: "అందుబాటులో",
    perDay: "రోజుకు",
    yearsExp: "సంవత్సరాల అనుభవం",
    apply: "దరఖాస్తు",
    viewProfile: "ప్రొఫైల్ చూడండి",
    contact: "సంప్రదించండి",
    hire: "నియమించు",
    applied: "దరఖాస్తు చేసారు",
    posted: "పోస్ట్ చేసారు",
    noResults: "ఫలితాలు కనుగొనబడలేదు",
    searchPlaceholder: "వెతకండి...",
    workerDesc: "ఉద్యోగాలు కనుగొనండి, ప్రొఫైల్ నిర్మించండి",
    employerDesc: "ఉద్యోగం పోస్ట్ చేయండి, నైపుణ్య కార్మికులను కనుగొనండి",
    quickActions: "త్వరిత చర్యలు",
    recentActivity: "ఇటీవలి కార్యాచరణ",
    profileComplete: "ప్రొఫైల్ పూర్తి",
    totalJobs: "అందుబాటులో ఉన్న ఉద్యోగాలు",
    totalWorkers: "అందుబాటులో ఉన్న కార్మికులు",
    myPostings: "నా పోస్టింగ్‌లు",
    applications: "దరఖాస్తులు",
    enterNameHint: "మీ పూర్తి పేరు నమోదు చేయండి",
    enterPhoneHint: "మీ ఫోన్ నంబర్ నమోదు చేయండి",
    enterSkillsHint: "ఉదా. ప్లంబర్, ఎలక్ట్రీషియన్, పెయింటర్",
    enterExperienceHint: "ఉదా. 5 సంవత్సరాలు",
    enterLocationHint: "ఉదా. హైదరాబాద్",
    enterWageHint: "ఉదా. 800",
    enterAvailabilityHint: "ఉదా. సోమవారం నుండి శనివారం",
    enterJobTypeHint: "ఉదా. ప్లంబింగ్, పెయింటింగ్, నిర్మాణం",
    enterDurationHint: "ఉదా. 3 రోజులు, 1 వారం",
    enterBudgetHint: "ఉదా. 5000",
    enterSkillsRequiredHint: "ఉదా. 2+ సంవత్సరాల అనుభవం ఉన్న ప్లంబర్",
    enterDescriptionHint: "పనిని వివరించండి...",
    jobPostedSuccess: "ఉద్యోగం విజయవంతంగా పోస్ట్ చేయబడింది!",
    profileSaved: "ప్రొఫైల్ విజయవంతంగా సేవ్ చేయబడింది!",
  },
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const mockJobs = [
  { id: 1, title: "Plumber Needed", type: "Plumbing", location: "Hyderabad", budget: "800/day", duration: "2 days", employer: "Raj Builders", postedAgo: "2h ago", urgent: true },
  { id: 2, title: "House Painting", type: "Painting", location: "Secunderabad", budget: "700/day", duration: "5 days", employer: "Home Decor Co.", postedAgo: "5h ago", urgent: false },
  { id: 3, title: "Electrician Work", type: "Electrical", location: "Kukatpally", budget: "900/day", duration: "1 day", employer: "City Apartments", postedAgo: "1d ago", urgent: true },
  { id: 4, title: "Carpenter Required", type: "Carpentry", location: "Banjara Hills", budget: "1000/day", duration: "3 days", employer: "Office Solutions", postedAgo: "1d ago", urgent: false },
  { id: 5, title: "AC Repair", type: "AC/Refrigeration", location: "Madhapur", budget: "1200/day", duration: "1 day", employer: "TechPark Facilities", postedAgo: "3h ago", urgent: true },
];

const mockWorkers = [
  { id: 1, name: "Ramesh Kumar", skills: "Plumber, Fitter", location: "Hyderabad", wage: "800/day", rating: 4.5, experience: "8 years", verified: true, available: true },
  { id: 2, name: "Suresh Reddy", skills: "Electrician", location: "Secunderabad", wage: "900/day", rating: 4.8, experience: "12 years", verified: true, available: true },
  { id: 3, name: "Lakshmi Devi", skills: "Painter, Decorator", location: "Kukatpally", wage: "700/day", rating: 4.2, experience: "5 years", verified: false, available: true },
  { id: 4, name: "Venkat Rao", skills: "Carpenter, Welder", location: "Banjara Hills", wage: "1000/day", rating: 4.7, experience: "15 years", verified: true, available: false },
  { id: 5, name: "Anjali Singh", skills: "AC Repair, Electrician", location: "Madhapur", wage: "1100/day", rating: 4.9, experience: "10 years", verified: true, available: true },
];

// ─── Star Rating Component ──────────────────────────────────────────────────
function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <FiStar
          key={star}
          size={size}
          className={
            star <= Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : star - 0.5 <= rating
              ? "fill-yellow-200 text-yellow-400"
              : "text-gray-300"
          }
        />
      ))}
      <span className="ml-1 text-sm font-medium text-gray-600">{rating}</span>
    </div>
  );
}

// ─── Language Selector ───────────────────────────────────────────────────────
function LanguageSelector({ lang, setLang }: { lang: Language; setLang: (l: Language) => void }) {
  const [open, setOpen] = useState(false);
  const langLabels: Record<Language, string> = { en: "English", hi: "हिन्दी", te: "తెలుగు" };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:shadow"
      >
        <FiGlobe size={16} className="text-blue-500" />
        <span>{langLabels[lang]}</span>
        <FiChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-1 w-36 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg">
            {(["en", "hi", "te"] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setOpen(false); }}
                className={`flex w-full items-center gap-2 px-4 py-2.5 text-sm transition-colors ${
                  lang === l ? "bg-blue-50 font-semibold text-blue-600" : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {lang === l && <FiCheckCircle size={14} />}
                <span>{langLabels[l]}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function JobSaathiApp() {
  const [lang, setLang] = useState<Language>("en");
  const [view, setView] = useState<View>("login");
  const [role, setRole] = useState<Role>("worker");
  const [userName, setUserName] = useState("Rahul");
  const [showPassword, setShowPassword] = useState(false);

  // Worker state
  const [workerTab, setWorkerTab] = useState<WorkerTab>("home");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile>({
    name: "Rahul Kumar",
    phone: "9876543210",
    skills: "Plumber, Fitter",
    experience: "5 years",
    location: "Hyderabad",
    wage: "800",
    availability: "Monday to Saturday",
  });
  const [workerSearch, setWorkerSearch] = useState("");
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);

  // Employer state
  const [employerTab, setEmployerTab] = useState<EmployerTab>("home");
  const [jobPosted, setJobPosted] = useState(false);
  const [jobPost, setJobPost] = useState<JobPost>({
    jobType: "",
    duration: "",
    budget: "",
    location: "",
    requiredSkills: "",
    description: "",
  });
  const [employerSearch, setEmployerSearch] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  // Voice state
  const [isRecording, setIsRecording] = useState(false);
  const [activeVoiceField, setActiveVoiceField] = useState<string | null>(null);

  const t = useCallback((key: string) => translations[lang]?.[key] || key, [lang]);

  // ─── Voice Input Handler ────────────────────────────────────────────────
  const handleVoiceInput = useCallback(
    (field: string, setter: (val: string) => void) => {
      if (isRecording && activeVoiceField === field) {
        setIsRecording(false);
        setActiveVoiceField(null);
        return;
      }

      const w = window as unknown as Record<string, unknown>;
      if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
        return;
      }

      const SpeechRecognitionCtor = (w.SpeechRecognition || w.webkitSpeechRecognition) as new () => {
        lang: string;
        continuous: boolean;
        interimResults: boolean;
        onresult: ((event: { results: { 0: { 0: { transcript: string } } } }) => void) | null;
        onend: (() => void) | null;
        start: () => void;
      };

      const recognition = new SpeechRecognitionCtor();
      const langMap: Record<Language, string> = { en: "en-IN", hi: "hi-IN", te: "te-IN" };
      recognition.lang = langMap[lang];
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setter(transcript);
      };
      recognition.onend = () => {
        setIsRecording(false);
        setActiveVoiceField(null);
      };

      setIsRecording(true);
      setActiveVoiceField(field);
      recognition.start();
    },
    [isRecording, activeVoiceField, lang]
  );

  // ─── Voice Button Component ─────────────────────────────────────────────
  const VoiceButton = ({ field, onResult }: { field: string; onResult: (val: string) => void }) => (
    <button
      type="button"
      onClick={() => handleVoiceInput(field, onResult)}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
        isRecording && activeVoiceField === field
          ? "animate-pulse bg-red-500 text-white shadow-lg shadow-red-200"
          : "bg-blue-50 text-blue-500 hover:bg-blue-100"
      }`}
      title={isRecording && activeVoiceField === field ? t("stopVoice") : t("voiceInput")}
    >
      {isRecording && activeVoiceField === field ? <FiMicOff size={18} /> : <FiMic size={18} />}
    </button>
  );

  // ─── Login / Signup ─────────────────────────────────────────────────────
  const handleLogin = () => {
    setView(role === "worker" ? "worker-dashboard" : "employer-dashboard");
  };

  const handleSignup = () => {
    setView(role === "worker" ? "worker-dashboard" : "employer-dashboard");
  };

  // ─── Auth Pages ─────────────────────────────────────────────────────────
  if (view === "login" || view === "signup") {
    return (
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
              <FiBriefcase size={18} />
            </div>
            <span className="text-lg font-bold text-gray-800">{t("appName")}</span>
          </div>
          <LanguageSelector lang={lang} setLang={setLang} />
        </div>

        {/* Auth Card */}
        <div className="flex flex-1 items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                <FiBriefcase size={28} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">{t("appName")}</h1>
              <p className="mt-1 text-sm text-gray-500">{t("tagline")}</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-100/50 sm:p-8">
              <h2 className="mb-6 text-center text-xl font-semibold text-gray-800">
                {view === "login" ? t("login") : t("signup")}
              </h2>

              <div className="space-y-4">
                {view === "signup" && (
                  <>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        {t("fullName")}
                      </label>
                      <div className="relative">
                        <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="text"
                          placeholder={t("enterNameHint")}
                          onChange={(e) => setUserName(e.target.value)}
                          className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        {t("phone")}
                      </label>
                      <div className="relative">
                        <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="tel"
                          placeholder={t("enterPhoneHint")}
                          className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">{t("email")}</label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">{t("password")}</label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="********"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-10 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                </div>

                {view === "signup" && (
                  <>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        {t("confirmPassword")}
                      </label>
                      <div className="relative">
                        <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="password"
                          placeholder="********"
                          className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>

                    {/* Role Selection */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        {t("selectRole")}
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setRole("worker")}
                          className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                            role === "worker"
                              ? "border-blue-500 bg-blue-50 shadow-sm"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                              role === "worker" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            <FiTool size={22} />
                          </div>
                          <span className={`text-sm font-semibold ${role === "worker" ? "text-blue-700" : "text-gray-600"}`}>
                            {t("worker")}
                          </span>
                          <span className="text-center text-xs text-gray-400">{t("workerDesc")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setRole("employer")}
                          className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                            role === "employer"
                              ? "border-blue-500 bg-blue-50 shadow-sm"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                              role === "employer" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            <FiUsers size={22} />
                          </div>
                          <span className={`text-sm font-semibold ${role === "employer" ? "text-blue-700" : "text-gray-600"}`}>
                            {t("employer")}
                          </span>
                          <span className="text-center text-xs text-gray-400">{t("employerDesc")}</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {view === "login" && (
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">{t("selectRole")}</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRole("worker")}
                        className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-medium transition-all ${
                          role === "worker"
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        <FiTool size={18} />
                        {t("worker")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("employer")}
                        className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-medium transition-all ${
                          role === "employer"
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        <FiUsers size={18} />
                        {t("employer")}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={view === "login" ? handleLogin : handleSignup}
                  className="h-12 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-md shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]"
                >
                  {view === "login" ? t("loginBtn") : t("signupBtn")}
                </button>
              </div>

              <div className="mt-6 text-center">
                <span className="text-sm text-gray-500">
                  {view === "login" ? t("noAccount") : t("haveAccount")}{" "}
                </span>
                <button
                  onClick={() => setView(view === "login" ? "signup" : "login")}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  {view === "login" ? t("signup") : t("login")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  WORKER DASHBOARD
  // ═══════════════════════════════════════════════════════════════════════════
  if (view === "worker-dashboard") {
    const filteredJobs = workerSearch
      ? mockJobs.filter(
          (j) =>
            j.title.toLowerCase().includes(workerSearch.toLowerCase()) ||
            j.type.toLowerCase().includes(workerSearch.toLowerCase()) ||
            j.location.toLowerCase().includes(workerSearch.toLowerCase())
        )
      : mockJobs;

    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        {/* Top Header */}
        <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <FiBriefcase size={18} />
              </div>
              <div>
                <h1 className="text-base font-bold text-gray-900">{t("appName")}</h1>
                <p className="text-xs text-gray-400">{t("welcome")}, {userName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSelector lang={lang} setLang={setLang} />
              <button
                onClick={() => { setView("login"); setWorkerTab("home"); }}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                title={t("logout")}
              >
                <FiLogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-4">
          {/* ── HOME TAB ─────────────────────────────────────────────── */}
          {workerTab === "home" && (
            <div className="space-y-6">
              {/* Profile Summary Card */}
              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl font-bold">
                      {userName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold">{workerProfile.name}</h2>
                        <HiOutlineShieldCheck size={20} className="text-green-300" />
                      </div>
                      <p className="text-sm text-blue-100">{workerProfile.skills}</p>
                      <div className="mt-1 flex items-center gap-1 text-sm text-blue-200">
                        <FiMapPin size={12} />
                        {workerProfile.location}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold">4.5</p>
                    <p className="text-xs text-blue-200">{t("ratings")}</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold">{appliedJobs.length}</p>
                    <p className="text-xs text-blue-200">{t("applied")}</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold">75%</p>
                    <p className="text-xs text-blue-200">{t("profileComplete")}</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">{t("quickActions")}</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <button
                    onClick={() => { setWorkerTab("profile"); setIsEditingProfile(true); }}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <FiEdit2 size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("editProfile")}</span>
                  </button>
                  <button
                    onClick={() => setWorkerTab("search")}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                      <FiSearch size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("searchJobs")}</span>
                  </button>
                  <button
                    onClick={() => setWorkerTab("jobs")}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                      <FiFileText size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("jobs")}</span>
                  </button>
                  <button
                    onClick={() => { setWorkerTab("profile"); setIsEditingProfile(false); }}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <FiAward size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("verifiedBadge")}</span>
                  </button>
                </div>
              </div>

              {/* Recommended Jobs */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t("jobRecommendations")}</h3>
                  <button
                    onClick={() => setWorkerTab("jobs")}
                    className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    View All <FiArrowRight size={12} />
                  </button>
                </div>
                <div className="space-y-3">
                  {mockJobs.slice(0, 3).map((job) => (
                    <div
                      key={job.id}
                      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-gray-900">{job.title}</h4>
                            {job.urgent && (
                              <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-600 uppercase">
                                Urgent
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-sm text-gray-500">{job.employer}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                              <FiMapPin size={11} /> {job.location}
                            </span>
                            <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                              <FiDollarSign size={11} /> {job.budget}
                            </span>
                            <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                              <FiClock size={11} /> {job.duration}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (!appliedJobs.includes(job.id)) {
                              setAppliedJobs([...appliedJobs, job.id]);
                            }
                          }}
                          className={`ml-3 shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                            appliedJobs.includes(job.id)
                              ? "bg-green-50 text-green-600"
                              : "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
                          }`}
                        >
                          {appliedJobs.includes(job.id) ? t("applied") : t("apply")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── PROFILE TAB ──────────────────────────────────────────── */}
          {workerTab === "profile" && (
            <div className="space-y-4">
              {/* Profile Header */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-2xl font-bold text-blue-600">
                      {workerProfile.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold text-gray-900">{workerProfile.name}</h2>
                        <HiOutlineShieldCheck size={20} className="text-green-500" />
                      </div>
                      <StarRating rating={4.5} />
                      <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                        <FiMapPin size={13} /> {workerProfile.location}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => { setIsEditingProfile(!isEditingProfile); setProfileSaved(false); }}
                    className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 transition-all hover:bg-blue-100"
                  >
                    <FiEdit2 size={16} />
                    <span className="hidden sm:inline">{isEditingProfile ? t("cancelEdit") : t("editProfile")}</span>
                  </button>
                </div>
              </div>

              {/* Profile Saved Indicator */}
              {profileSaved && (
                <div className="flex items-center gap-2 rounded-xl bg-green-50 border border-green-200 p-3 text-sm text-green-700">
                  <FiCheckCircle size={16} />
                  {t("profileSaved")}
                </div>
              )}

              {/* Profile Form / Display */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                {isEditingProfile && (
                  <div className="mb-4 flex items-center gap-2 rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
                    <HiOutlineLightBulb size={18} className="shrink-0" />
                    <span>{t("voiceInput")} - Use the microphone button to speak your details</span>
                  </div>
                )}
                <div className="space-y-4">
                  {[
                    { key: "name", label: t("fullName"), icon: <FiUser size={18} />, hint: t("enterNameHint"), value: workerProfile.name },
                    { key: "phone", label: t("phone"), icon: <FiPhone size={18} />, hint: t("enterPhoneHint"), value: workerProfile.phone },
                    { key: "skills", label: t("skills"), icon: <FiTool size={18} />, hint: t("enterSkillsHint"), value: workerProfile.skills },
                    { key: "experience", label: t("experience"), icon: <FiCalendar size={18} />, hint: t("enterExperienceHint"), value: workerProfile.experience },
                    { key: "location", label: t("location"), icon: <FiMapPin size={18} />, hint: t("enterLocationHint"), value: workerProfile.location },
                    { key: "wage", label: t("dailyWage"), icon: <FiDollarSign size={18} />, hint: t("enterWageHint"), value: workerProfile.wage },
                    { key: "availability", label: t("availability"), icon: <FiClock size={18} />, hint: t("enterAvailabilityHint"), value: workerProfile.availability },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
                        <span className="text-gray-400">{field.icon}</span>
                        {field.label}
                      </label>
                      {isEditingProfile ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={field.value}
                            onChange={(e) =>
                              setWorkerProfile({ ...workerProfile, [field.key]: e.target.value })
                            }
                            placeholder={field.hint}
                            className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                          />
                          <VoiceButton
                            field={field.key}
                            onResult={(val) =>
                              setWorkerProfile({ ...workerProfile, [field.key]: val })
                            }
                          />
                        </div>
                      ) : (
                        <p className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-800">
                          {field.value || "-"}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                {isEditingProfile && (
                  <button
                    onClick={() => {
                      setIsEditingProfile(false);
                      setProfileSaved(true);
                      setTimeout(() => setProfileSaved(false), 3000);
                    }}
                    className="mt-6 h-12 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-md shadow-blue-200 transition-all hover:bg-blue-700 active:scale-[0.98]"
                  >
                    {t("saveProfile")}
                  </button>
                )}
              </div>

              {/* Verification Badge */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                  <FiAward size={18} className="text-amber-500" />
                  {t("verifiedBadge")}
                </h3>
                <div className="flex items-center gap-4 rounded-xl bg-green-50 p-4">
                  <HiOutlineShieldCheck size={36} className="shrink-0 text-green-500" />
                  <div>
                    <p className="font-semibold text-green-800">{t("verified")}</p>
                    <p className="text-sm text-green-600">Your identity has been verified. Employers can see your badge.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── SEARCH JOBS TAB ──────────────────────────────────────── */}
          {workerTab === "search" && (
            <div className="space-y-4">
              <div className="sticky top-[60px] z-30 -mx-4 bg-gray-50 px-4 pb-3 pt-1">
                <div className="relative">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    value={workerSearch}
                    onChange={(e) => setWorkerSearch(e.target.value)}
                    placeholder={t("searchPlaceholder")}
                    className="h-12 w-full rounded-2xl border border-gray-200 bg-white pl-11 pr-4 text-sm shadow-sm transition-all focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
              {filteredJobs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                  <FiSearch size={40} className="mb-3" />
                  <p className="font-medium">{t("noResults")}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredJobs.map((job) => (
                    <div
                      key={job.id}
                      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-gray-900">{job.title}</h4>
                            {job.urgent && (
                              <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-600 uppercase">
                                Urgent
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-sm text-gray-500">{job.employer}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                              <FiMapPin size={11} /> {job.location}
                            </span>
                            <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                              <FiDollarSign size={11} /> {job.budget}
                            </span>
                            <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                              <FiClock size={11} /> {job.duration}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (!appliedJobs.includes(job.id)) {
                              setAppliedJobs([...appliedJobs, job.id]);
                            }
                          }}
                          className={`ml-3 shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                            appliedJobs.includes(job.id)
                              ? "bg-green-50 text-green-600"
                              : "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
                          }`}
                        >
                          {appliedJobs.includes(job.id) ? t("applied") : t("apply")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── JOBS TAB (All Recommendations) ───────────────────────── */}
          {workerTab === "jobs" && (
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900">
                <HiOutlineSparkles size={20} className="text-amber-500" />
                {t("jobRecommendations")}
              </h2>
              <div className="space-y-3">
                {mockJobs.map((job) => (
                  <div
                    key={job.id}
                    className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-gray-900">{job.title}</h4>
                          {job.urgent && (
                            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-600 uppercase">
                              Urgent
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm text-gray-500">{job.employer}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                            <FiMapPin size={11} /> {job.location}
                          </span>
                          <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                            <FiDollarSign size={11} /> {job.budget}
                          </span>
                          <span className="flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-600">
                            <FiClock size={11} /> {job.duration}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-gray-400">{job.postedAgo}</p>
                      </div>
                      <button
                        onClick={() => {
                          if (!appliedJobs.includes(job.id)) {
                            setAppliedJobs([...appliedJobs, job.id]);
                          }
                        }}
                        className={`ml-3 shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                          appliedJobs.includes(job.id)
                            ? "bg-green-50 text-green-600"
                            : "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
                        }`}
                      >
                        {appliedJobs.includes(job.id) ? t("applied") : t("apply")}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-around py-2">
            {[
              { tab: "home" as WorkerTab, icon: <FiHome size={22} />, label: t("home") },
              { tab: "profile" as WorkerTab, icon: <FiUser size={22} />, label: t("profile") },
              { tab: "search" as WorkerTab, icon: <FiSearch size={22} />, label: t("search") },
              { tab: "jobs" as WorkerTab, icon: <FiBriefcase size={22} />, label: t("jobs") },
            ].map(({ tab, icon, label }) => (
              <button
                key={tab}
                onClick={() => setWorkerTab(tab)}
                className={`flex flex-col items-center gap-1 rounded-xl px-4 py-2 transition-all ${
                  workerTab === tab
                    ? "text-blue-600"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {icon}
                <span className="text-[10px] font-medium">{label}</span>
                {workerTab === tab && <div className="h-0.5 w-4 rounded-full bg-blue-600" />}
              </button>
            ))}
          </div>
        </nav>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  EMPLOYER DASHBOARD
  // ═══════════════════════════════════════════════════════════════════════════
  if (view === "employer-dashboard") {
    const filteredWorkers = mockWorkers.filter((w) => {
      const matchSkill = !skillFilter || w.skills.toLowerCase().includes(skillFilter.toLowerCase());
      const matchLoc = !locationFilter || w.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchRating = !ratingFilter || w.rating >= parseFloat(ratingFilter);
      const matchSearch = !employerSearch || w.name.toLowerCase().includes(employerSearch.toLowerCase()) || w.skills.toLowerCase().includes(employerSearch.toLowerCase());
      return matchSkill && matchLoc && matchRating && matchSearch;
    });

    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        {/* Top Header */}
        <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <FiBriefcase size={18} />
              </div>
              <div>
                <h1 className="text-base font-bold text-gray-900">{t("appName")}</h1>
                <p className="text-xs text-gray-400">{t("welcome")}, {userName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSelector lang={lang} setLang={setLang} />
              <button
                onClick={() => { setView("login"); setEmployerTab("home"); }}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                title={t("logout")}
              >
                <FiLogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-4">
          {/* ── HOME TAB ─────────────────────────────────────────────── */}
          {employerTab === "home" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl font-bold">
                    {userName.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">{userName}</h2>
                    <p className="text-sm text-blue-200">{t("employer")}</p>
                    <div className="mt-1 flex items-center gap-1 text-sm text-green-300">
                      <HiOutlineShieldCheck size={14} />
                      {t("verified")}
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-xs text-blue-200">{t("myPostings")}</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-blue-200">{t("applications")}</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold">{mockWorkers.length}</p>
                    <p className="text-xs text-blue-200">{t("totalWorkers")}</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">{t("quickActions")}</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <button
                    onClick={() => setEmployerTab("post")}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <FiPlus size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("postJob")}</span>
                  </button>
                  <button
                    onClick={() => setEmployerTab("search")}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                      <FiSearch size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("searchWorkers")}</span>
                  </button>
                  <button
                    onClick={() => setEmployerTab("workers")}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                      <FiUsers size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("workers")}</span>
                  </button>
                  <button
                    className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <FiFileText size={20} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{t("myPostings")}</span>
                  </button>
                </div>
              </div>

              {/* Recommended Workers */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t("recommendedWorkers")}</h3>
                  <button
                    onClick={() => setEmployerTab("workers")}
                    className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    View All <FiArrowRight size={12} />
                  </button>
                </div>
                <div className="space-y-3">
                  {mockWorkers.filter((w) => w.verified && w.available).slice(0, 3).map((worker) => (
                    <div
                      key={worker.id}
                      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-600">
                          {worker.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="truncate font-semibold text-gray-900">{worker.name}</h4>
                            {worker.verified && <HiOutlineShieldCheck size={16} className="shrink-0 text-green-500" />}
                          </div>
                          <p className="text-sm text-gray-500">{worker.skills}</p>
                          <div className="mt-1 flex items-center gap-3">
                            <StarRating rating={worker.rating} size={12} />
                            <span className="text-xs text-gray-400">{worker.experience}</span>
                          </div>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <span className="text-sm font-semibold text-gray-900">{worker.wage}</span>
                          <button className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-blue-700">
                            {t("hire")}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── POST JOB TAB ─────────────────────────────────────────── */}
          {employerTab === "post" && (
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900">
                <FiPlus size={20} className="text-blue-600" />
                {t("postJob")}
              </h2>

              {jobPosted && (
                <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                  <FiCheckCircle size={16} />
                  {t("jobPostedSuccess")}
                </div>
              )}

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
                  <HiOutlineLightBulb size={18} className="shrink-0" />
                  <span>{t("voiceInput")} - Use the microphone button to speak your job details</span>
                </div>

                <div className="space-y-4">
                  {[
                    { key: "jobType", label: t("jobType"), icon: <FiBriefcase size={18} />, hint: t("enterJobTypeHint") },
                    { key: "duration", label: t("duration"), icon: <FiClock size={18} />, hint: t("enterDurationHint") },
                    { key: "budget", label: t("budget"), icon: <FiDollarSign size={18} />, hint: t("enterBudgetHint") },
                    { key: "location", label: t("location"), icon: <FiMapPin size={18} />, hint: t("enterLocationHint") },
                    { key: "requiredSkills", label: t("requiredSkills"), icon: <FiTool size={18} />, hint: t("enterSkillsRequiredHint") },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
                        <span className="text-gray-400">{field.icon}</span>
                        {field.label}
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={(jobPost as Record<string, string>)[field.key] || ""}
                          onChange={(e) =>
                            setJobPost({ ...jobPost, [field.key]: e.target.value })
                          }
                          placeholder={field.hint}
                          className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                        <VoiceButton
                          field={field.key}
                          onResult={(val) =>
                            setJobPost({ ...jobPost, [field.key]: val })
                          }
                        />
                      </div>
                    </div>
                  ))}

                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
                      <span className="text-gray-400"><FiFileText size={18} /></span>
                      {t("description")}
                    </label>
                    <div className="flex gap-2">
                      <textarea
                        value={jobPost.description}
                        onChange={(e) => setJobPost({ ...jobPost, description: e.target.value })}
                        placeholder={t("enterDescriptionHint")}
                        rows={3}
                        className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                      <VoiceButton
                        field="description"
                        onResult={(val) => setJobPost({ ...jobPost, description: val })}
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setJobPosted(true);
                    setJobPost({ jobType: "", duration: "", budget: "", location: "", requiredSkills: "", description: "" });
                    setTimeout(() => setJobPosted(false), 3000);
                  }}
                  className="mt-6 h-12 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-md shadow-blue-200 transition-all hover:bg-blue-700 active:scale-[0.98]"
                >
                  {t("postJobBtn")}
                </button>
              </div>
            </div>
          )}

          {/* ── SEARCH WORKERS TAB ───────────────────────────────────── */}
          {employerTab === "search" && (
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900">
                <FiSearch size={20} className="text-blue-600" />
                {t("searchWorkers")}
              </h2>

              {/* Search */}
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={employerSearch}
                  onChange={(e) => setEmployerSearch(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className="h-12 w-full rounded-2xl border border-gray-200 bg-white pl-11 pr-4 text-sm shadow-sm transition-all focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Filters */}
              <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FiFilter size={16} className="text-blue-500" />
                  Filters
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-500">{t("filterBySkill")}</label>
                    <select
                      value={skillFilter}
                      onChange={(e) => setSkillFilter(e.target.value)}
                      className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:border-blue-400 focus:outline-none"
                    >
                      <option value="">All Skills</option>
                      <option value="plumber">Plumber</option>
                      <option value="electrician">Electrician</option>
                      <option value="painter">Painter</option>
                      <option value="carpenter">Carpenter</option>
                      <option value="ac repair">AC Repair</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-500">{t("filterByLocation")}</label>
                    <select
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:border-blue-400 focus:outline-none"
                    >
                      <option value="">All Locations</option>
                      <option value="hyderabad">Hyderabad</option>
                      <option value="secunderabad">Secunderabad</option>
                      <option value="kukatpally">Kukatpally</option>
                      <option value="banjara hills">Banjara Hills</option>
                      <option value="madhapur">Madhapur</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-500">{t("filterByRating")}</label>
                    <select
                      value={ratingFilter}
                      onChange={(e) => setRatingFilter(e.target.value)}
                      className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:border-blue-400 focus:outline-none"
                    >
                      <option value="">All Ratings</option>
                      <option value="4.5">4.5+</option>
                      <option value="4.0">4.0+</option>
                      <option value="3.5">3.5+</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Results */}
              {filteredWorkers.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                  <FiUsers size={40} className="mb-3" />
                  <p className="font-medium">{t("noResults")}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredWorkers.map((worker) => (
                    <div
                      key={worker.id}
                      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-lg font-bold text-blue-600">
                          {worker.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="truncate font-semibold text-gray-900">{worker.name}</h4>
                            {worker.verified && <HiOutlineShieldCheck size={16} className="shrink-0 text-green-500" />}
                            {worker.available && (
                              <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-600">
                                {t("available")}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{worker.skills}</p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-3">
                            <StarRating rating={worker.rating} size={12} />
                            <span className="flex items-center gap-1 text-xs text-gray-400">
                              <FiCalendar size={11} /> {worker.experience}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-gray-400">
                              <FiMapPin size={11} /> {worker.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <span className="text-sm font-bold text-gray-900">{worker.wage}</span>
                          <div className="flex gap-2">
                            <button className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 transition-all hover:bg-gray-200">
                              {t("contact")}
                            </button>
                            <button className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-blue-700">
                              {t("hire")}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── RECOMMENDED WORKERS TAB ──────────────────────────────── */}
          {employerTab === "workers" && (
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900">
                <HiOutlineSparkles size={20} className="text-amber-500" />
                {t("recommendedWorkers")}
              </h2>
              <div className="space-y-3">
                {mockWorkers.map((worker) => (
                  <div
                    key={worker.id}
                    className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-lg font-bold text-blue-600">
                        {worker.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="truncate font-semibold text-gray-900">{worker.name}</h4>
                          {worker.verified && <HiOutlineShieldCheck size={16} className="shrink-0 text-green-500" />}
                          {worker.available ? (
                            <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-600">
                              {t("available")}
                            </span>
                          ) : (
                            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">
                              Busy
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">{worker.skills}</p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3">
                          <StarRating rating={worker.rating} size={12} />
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <FiCalendar size={11} /> {worker.experience}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <FiMapPin size={11} /> {worker.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="text-sm font-bold text-gray-900">{worker.wage}</span>
                        <div className="flex gap-2">
                          <button className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 transition-all hover:bg-gray-200">
                            {t("viewProfile")}
                          </button>
                          <button
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                              worker.available
                                ? "bg-blue-600 text-white hover:bg-blue-700"
                                : "bg-gray-200 text-gray-400 cursor-not-allowed"
                            }`}
                            disabled={!worker.available}
                          >
                            {t("hire")}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-around py-2">
            {[
              { tab: "home" as EmployerTab, icon: <FiHome size={22} />, label: t("home") },
              { tab: "post" as EmployerTab, icon: <FiPlus size={22} />, label: t("postJob") },
              { tab: "search" as EmployerTab, icon: <FiSearch size={22} />, label: t("search") },
              { tab: "workers" as EmployerTab, icon: <FiUsers size={22} />, label: t("workers") },
            ].map(({ tab, icon, label }) => (
              <button
                key={tab}
                onClick={() => setEmployerTab(tab)}
                className={`flex flex-col items-center gap-1 rounded-xl px-4 py-2 transition-all ${
                  employerTab === tab
                    ? "text-blue-600"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {icon}
                <span className="text-[10px] font-medium">{label}</span>
                {employerTab === tab && <div className="h-0.5 w-4 rounded-full bg-blue-600" />}
              </button>
            ))}
          </div>
        </nav>
      </div>
    );
  }

  return null;
}
