// ZAYOM v4.0 Hybrid Cloud Engine (Firebase Auth + Firestore + No-Code Admin CMS + DD AI Agent + Tickets + Reviews)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  setDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  updateProfile
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

/**
 * PASTE YOUR FIREBASE WEB APP CONFIG HERE
 * Firebase Console -> Project Settings -> General -> Your apps -> Web App
 */
export const firebaseConfig = {
  apiKey: "AIzaSyC5RIeV8t36RqbebZg1N0yURsw-V926yQE",
  authDomain: "zayom-platform.firebaseapp.com",
  projectId: "zayom-platform",
  storageBucket: "zayom-platform.firebasestorage.app",
  messagingSenderId: "31110238614",
  appId: "1:31110238614:web:352d72eb4789245e038db7"
};

export const isFirebaseConfigured =
  firebaseConfig.apiKey &&
  !firebaseConfig.apiKey.includes("PASTE_YOUR");

let app = null;
let db = null;
let auth = null;
let googleProvider = null;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    console.log("[ZAYOM Cloud v4] Connected to Firebase Firestore & Auth.");
  } catch (err) {
    console.error("[ZAYOM Cloud v4] Firebase initialization error:", err);
  }
} else {
  console.warn("[ZAYOM Cloud v4] Running in Local Mode until firebaseConfig is pasted in js/firebase-config.js.");
}

// Seed Data
export const SEED_COURSES = [
  {
    id: "course-agentic-ai",
    title: "Enterprise Agentic AI & Multi-Agent RAG Systems",
    category: "Agentic AI",
    level: "Intermediate",
    duration: "8 Weeks",
    price: 4999,
    instructor: "Ajith Shanagonda",
    rating: "4.9",
    students: 380,
    liveSchedule: "Tue & Thu • 8:00 PM IST",
    comingSoon: false,
    comingSoonText: "Admissions opening soon! Join the waitlist.",
    modules: [
      "LLM Foundations, Tool Calling & Structured Outputs",
      "Vector Databases (FAISS) & Semantic Document Retrieval",
      "Building Autonomous Agents with Google ADK & MCP Servers",
      "FastAPI Production Microservices & Cloud Deployment"
    ],
    quiz: [
      {
        q: "What is the primary role of an MCP (Model Context Protocol) server in Agentic AI?",
        options: [
          "Standardizing how LLM agents discover and invoke external tools and data sources",
          "Compressing CSS stylesheets",
          "Replacing relational databases with browser cookies"
        ],
        answer: 0
      },
      {
        q: "Which library is widely used for dense vector similarity search in RAG pipelines?",
        options: ["FAISS", "Matplotlib", "Jinja2"],
        answer: 0
      }
    ]
  },
  {
    id: "course-python-backend",
    title: "Production Python, FastAPI & Cloud Architecture",
    category: "Backend & Cloud",
    level: "Beginner to Pro",
    duration: "6 Weeks",
    price: 3499,
    instructor: "Senior Cloud Architect",
    rating: "4.8",
    students: 540,
    liveSchedule: "Sat & Sun • 11:00 AM IST",
    comingSoon: false,
    comingSoonText: "Next cohort launching soon!",
    modules: [
      "Modern Python 3.12, Type Hints & Async Programming",
      "High-Throughput REST APIs with FastAPI & Pydantic",
      "Database Modeling, JWT Security & Rate Limiting",
      "Docker Containerization & Google Cloud Run Deployment"
    ],
    quiz: [
      {
        q: "Which Python framework uses Pydantic for automatic request validation and OpenAPI docs?",
        options: ["FastAPI", "Tkinter", "PyGame"],
        answer: 0
      }
    ]
  },
  {
    id: "course-applied-ds",
    title: "Applied Data Science, ML & Predictive Intelligence",
    category: "Data Science",
    level: "Intermediate",
    duration: "10 Weeks",
    price: 4499,
    instructor: "Lead Data Scientist",
    rating: "4.9",
    students: 315,
    liveSchedule: "Mon & Wed • 7:30 PM IST",
    comingSoon: false,
    comingSoonText: "Batch seats filling fast!",
    modules: [
      "Exploratory Data Analysis with Pandas & NumPy",
      "Supervised & Unsupervised ML with Scikit-Learn",
      "Computer Vision & NLP Production Pipelines",
      "Capstone Industry Project & Hackathon Readiness"
    ],
    quiz: [
      {
        q: "Which metric best evaluates a highly imbalanced binary classification model?",
        options: ["Precision-Recall / F1-Score", "Raw Accuracy alone", "Mean Squared Error"],
        answer: 0
      }
    ]
  },
  {
    id: "course-vertex-ollama",
    title: "Local LLMs with Ollama & Enterprise Vertex AI Agents",
    category: "Agentic AI",
    level: "Advanced",
    duration: "6 Weeks",
    price: 5499,
    instructor: "Ajith Shanagonda",
    rating: "5.0",
    students: 190,
    liveSchedule: "Coming Next Month",
    comingSoon: true,
    comingSoonText: "Launching Next Month! Pre-registrations open soon on zayom.in.",
    modules: [
      "Running Quantized LLMs Locally with Ollama",
      "Connecting Ollama & Vertex AI via Model Context Protocol",
      "Multi-Agent Orchestration & Guardrails",
      "Production Deployment on Google Cloud"
    ],
    quiz: []
  }
];

export const SEED_EVENTS = [
  {
    id: "evt-1",
    title: "ZAYOM National Agentic AI & Cloud Hackathon 2026",
    date: "Dec 20, 2026 • 10:00 AM IST",
    location: "Live Online (zayom.in)",
    tag: "FEATURED EVENT",
    description: "Build and deploy an autonomous multi-agent workflow using Python, FastAPI, Ollama, and Vertex AI. Top teams win direct internship referrals and merit scholarships.",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    ctaText: "Register via Student Portal"
  },
  {
    id: "evt-2",
    title: "Tier-2 & Tier-3 Tech Career & MNC Referral Summit",
    date: "Dec 28, 2026 • 6:00 PM IST",
    location: "Live Virtual Auditorium",
    tag: "CAREER WORKSHOP",
    description: "Learn resume engineering, GitHub portfolio building, and live system design directly from industry mentors without leaving your hometown.",
    imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80",
    ctaText: "Explore Career Tracks"
  }
];

export const SEED_JOBS = [
  {
    id: "job-ai-intern",
    title: "Junior Agentic AI Engineer (Internship)",
    company: "ZAYOM Innovation Labs",
    location: "Remote / Work From Home",
    type: "Paid Internship",
    stipend: "₹15,000 – ₹22,000 / mo",
    skills: ["Python", "FastAPI", "RAG", "Ollama"],
    posted: "2 days ago"
  },
  {
    id: "job-backend-sde",
    title: "Associate Backend Developer (Python / Cloud)",
    company: "Partner FinTech MNC (Referral Track)",
    location: "Bengaluru / Hybrid",
    type: "Full-Time Fresher",
    stipend: "₹6.5 – ₹9.0 LPA",
    skills: ["Python", "REST APIs", "SQL", "Docker"],
    posted: "4 days ago"
  },
  {
    id: "job-ds-fellow",
    title: "Sustainability & Agri-AI Research Fellow",
    company: "Project DD & AI Crop Care Initiative",
    location: "Remote (India)",
    type: "Live Project",
    stipend: "₹12,000 / mo + Certificate",
    skills: ["Machine Learning", "Data Analysis", "Flutter"],
    posted: "1 week ago"
  }
];

export const SEED_COUPONS = [
  { id: "cp-1", code: "ZAYOM20", discountPercent: 20, label: "20% Launch Scholarship", active: true },
  { id: "cp-2", code: "STUDENT50", discountPercent: 50, label: "50% Merit Grant", active: true }
];

export const SEED_REVIEWS = [
  {
    id: "rev-1",
    name: "Akshith Shanagonda",
    role: "Student Learner",
    rating: 5,
    comment: "ZAYOM made enterprise AI and Python backend engineering accessible right from home. The live mentorship and project reviews are unmatched!",
    date: "Dec 04, 2026"
  },
  {
    id: "rev-2",
    name: "Sneha Reddy",
    role: "Aspiring Data Scientist",
    rating: 5,
    comment: "Affordable cohorts, real cloud projects, and direct internship support without needing to spend ₹50,000+ in metro cities.",
    date: "Dec 02, 2026"
  }
];

export const DEFAULT_SITE_SETTINGS = {
  flashNews: "🚀 Welcome to ZAYOM.IN (LEARN. INNOVATE. EVOLVE.) • Use promo code ZAYOM20 for 20% Scholarship Discount • New Agentic AI & Ollama/Vertex AI cohorts now open!",
  paymentQrUrl: "",
  upiId: "zayom@upi",
  botName: "DD",
  botSubtitle: "ZAYOM AI Guide & Support Agent",
  botWelcome: "Hi! I am DD, the ZAYOM Guide & Support Agent. Ask how to enroll in courses, apply coupon codes, access trainer portals, raise a support ticket, or switch to My Tickets to track responses.",
  botProvider: "built-in", // 'built-in' | 'ollama' | 'vertex-ai'
  botEndpoint: "http://localhost:11434/api/generate",
  botModel: "llama3.2",
  botLogoUrl: ""
};

const LOCAL_KEYS = {
  COURSES: "zayom_v4_courses",
  EVENTS: "zayom_v4_events",
  JOBS: "zayom_v4_jobs",
  COUPONS: "zayom_v4_coupons",
  ENROLLMENTS: "zayom_v4_enrollments",
  APPLICATIONS: "zayom_v4_applications",
  TRAINERS: "zayom_v4_trainers",
  PAYMENTS: "zayom_v4_payments",
  TICKETS: "zayom_v4_tickets",
  REVIEWS: "zayom_v4_reviews",
  SETTINGS: "zayom_v4_settings",
  USERS_DIR: "zayom_v4_users_dir",
  NOTES: "zayom_v4_student_notes",
  USER: "zayom_v4_current_user"
};

function getLocal(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setLocal(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

if (!localStorage.getItem(LOCAL_KEYS.COURSES)) setLocal(LOCAL_KEYS.COURSES, SEED_COURSES);
if (!localStorage.getItem(LOCAL_KEYS.EVENTS)) setLocal(LOCAL_KEYS.EVENTS, SEED_EVENTS);
if (!localStorage.getItem(LOCAL_KEYS.JOBS)) setLocal(LOCAL_KEYS.JOBS, SEED_JOBS);
if (!localStorage.getItem(LOCAL_KEYS.COUPONS)) setLocal(LOCAL_KEYS.COUPONS, SEED_COUPONS);
if (!localStorage.getItem(LOCAL_KEYS.REVIEWS)) setLocal(LOCAL_KEYS.REVIEWS, SEED_REVIEWS);
if (!localStorage.getItem(LOCAL_KEYS.SETTINGS)) setLocal(LOCAL_KEYS.SETTINGS, DEFAULT_SITE_SETTINGS);

export const ZayomDB = {
  isCloud: () => Boolean(isFirebaseConfigured && db),

  // --- SITE SETTINGS (Flash News, QR Code, DD Chatbot Config) ---
  async getSiteSettings() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "settings"));
      const found = snap.docs.find(d => d.id === "global");
      if (found) {
        const merged = { ...DEFAULT_SITE_SETTINGS, ...found.data() };
        setLocal(LOCAL_KEYS.SETTINGS, merged);
        return merged;
      }
    }
    return { ...DEFAULT_SITE_SETTINGS, ...getLocal(LOCAL_KEYS.SETTINGS, DEFAULT_SITE_SETTINGS) };
  },

  async saveSiteSettings(updates) {
    const current = await this.getSiteSettings();
    const merged = { ...current, ...updates };
    if (this.isCloud()) {
      await setDoc(doc(db, "settings", "global"), merged, { merge: true });
    }
    setLocal(LOCAL_KEYS.SETTINGS, merged);
    return merged;
  },

  // --- UNIFIED AUTHENTICATION (Student, Trainer, Admin) ---
  async registerAccount({ name, email, password, role = "student", phone = "", track = "Agentic AI & Cloud", domain = "Agentic AI & LLMs", experience = "2 Years", profileUrl = "" }) {
    let profile;
    if (isFirebaseConfigured && auth && db) {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      profile = {
        uid: cred.user.uid,
        name,
        email,
        role,
        phone,
        track,
        domain,
        experience,
        profileUrl,
        xp: 100,
        streak: 1,
        createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      };
      await setDoc(doc(db, "users", cred.user.uid), profile);
    } else {
      profile = {
        uid: role + "-" + Date.now(),
        name,
        email,
        role,
        phone,
        track,
        domain,
        experience,
        profileUrl,
        xp: 100,
        streak: 1,
        createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      };
    }
    this._saveUserDirectory(profile);
    setLocal(LOCAL_KEYS.USER, profile);
    return profile;
  },

  async loginAccount(email, password, selectedRole = "student") {
    let profile;
    if (isFirebaseConfigured && auth && db) {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const allUsers = await this.getAllUsers();
      const stored = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      profile = {
        uid: cred.user.uid,
        name: cred.user.displayName || (stored && stored.name) || email.split("@")[0],
        email: cred.user.email,
        role: selectedRole || (stored && stored.role) || "student",
        track: (stored && stored.track) || "Enterprise AI & Cloud",
        domain: (stored && stored.domain) || "Agentic AI & LLMs",
        xp: (stored && stored.xp) || 250,
        streak: (stored && stored.streak) || 4
      };
    } else {
      const existing = getLocal(LOCAL_KEYS.USERS_DIR, []).find(u => u.email.toLowerCase() === email.toLowerCase());
      profile = existing
        ? { ...existing, role: selectedRole }
        : {
            uid: "user-" + Date.now(),
            name: email === "aarav@zayom.in" ? "Aarav Sharma" : email.split("@")[0],
            email,
            role: selectedRole,
            track: "Enterprise Agentic AI",
            domain: "Agentic AI & LLMs",
            xp: 450,
            streak: 7,
            createdAt: "05 Dec 2026"
          };
    }
    this._saveUserDirectory(profile);
    setLocal(LOCAL_KEYS.USER, profile);
    return profile;
  },

  async loginWithGoogle(selectedRole = "student") {
    if (isFirebaseConfigured && auth && googleProvider && db) {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const profile = {
        uid: user.uid,
        name: user.displayName || "ZAYOM Member",
        email: user.email,
        photoURL: user.photoURL || "",
        role: selectedRole,
        track: "AI & Cloud Engineering",
        domain: "Agentic AI & LLMs",
        xp: 200,
        streak: 3,
        createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      };
      await setDoc(doc(db, "users", user.uid), profile, { merge: true });
      this._saveUserDirectory(profile);
      setLocal(LOCAL_KEYS.USER, profile);
      return profile;
    } else {
      const profile = {
        uid: "google-demo-user",
        name: selectedRole === "admin" ? "Ajith Admin" : selectedRole === "trainer" ? "Mentor Ajith" : "Ajith Learner",
        email: "ajith@zayom.in",
        role: selectedRole,
        track: "Enterprise Agentic AI",
        domain: "Agentic AI & LLMs",
        xp: 350,
        streak: 5,
        createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      };
      this._saveUserDirectory(profile);
      setLocal(LOCAL_KEYS.USER, profile);
      return profile;
    }
  },

  async resetPassword(email) {
    if (isFirebaseConfigured && auth) {
      await sendPasswordResetEmail(auth, email);
    }
    return true;
  },

  _saveUserDirectory(profile) {
    const dir = getLocal(LOCAL_KEYS.USERS_DIR, []);
    const idx = dir.findIndex(u => u.email.toLowerCase() === profile.email.toLowerCase());
    if (idx === -1) dir.unshift(profile);
    else dir[idx] = { ...dir[idx], ...profile };
    setLocal(LOCAL_KEYS.USERS_DIR, dir);
  },

  async getAllUsers() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "users"));
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.USERS_DIR, []);
  },

  async logout() {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    localStorage.removeItem(LOCAL_KEYS.USER);
  },

  getCurrentUser() {
    return getLocal(LOCAL_KEYS.USER, null);
  },

  updateCurrentUser(updates) {
    const cur = this.getCurrentUser();
    if (!cur) return null;
    const updated = { ...cur, ...updates };
    setLocal(LOCAL_KEYS.USER, updated);
    this._saveUserDirectory(updated);
    return updated;
  },

  // --- COURSES (Add, Edit Money/Rating/Trainer/ComingSoon, Delete) ---
  async getCourses() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "courses"));
      if (snap.empty) {
        for (const c of SEED_COURSES) {
          await setDoc(doc(db, "courses", c.id), c);
        }
        return SEED_COURSES;
      }
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.COURSES, SEED_COURSES);
  },

  async addCourse(courseData) {
    const newCourse = {
      id: "course-" + Date.now(),
      rating: courseData.rating || "5.0",
      students: 1,
      comingSoon: Boolean(courseData.comingSoon),
      comingSoonText: courseData.comingSoonText || "Admissions opening soon on zayom.in!",
      quiz: [
        {
          q: `Core architectural principle covered in ${courseData.title}?`,
          options: ["Modular, scalable & production-tested design", "Hardcoding secrets in client HTML", "Skipping validation"],
          answer: 0
        }
      ],
      ...courseData
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "courses", newCourse.id), newCourse);
    }
    const list = getLocal(LOCAL_KEYS.COURSES, SEED_COURSES);
    list.unshift(newCourse);
    setLocal(LOCAL_KEYS.COURSES, list);
    return newCourse;
  },

  async updateCourse(courseId, updates) {
    if (this.isCloud()) {
      await updateDoc(doc(db, "courses", courseId), updates);
    }
    const list = getLocal(LOCAL_KEYS.COURSES, SEED_COURSES);
    const idx = list.findIndex(c => c.id === courseId);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      setLocal(LOCAL_KEYS.COURSES, list);
    }
  },

  async deleteCourse(courseId) {
    if (this.isCloud()) {
      await deleteDoc(doc(db, "courses", courseId));
    }
    const list = getLocal(LOCAL_KEYS.COURSES, SEED_COURSES).filter(c => c.id !== courseId);
    setLocal(LOCAL_KEYS.COURSES, list);
  },

  // --- EVENTS & GALLERY (Admin Managed with Image + Description) ---
  async getEvents() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "events"));
      if (snap.empty) {
        for (const ev of SEED_EVENTS) {
          await setDoc(doc(db, "events", ev.id), ev);
        }
        return SEED_EVENTS;
      }
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.EVENTS, SEED_EVENTS);
  },

  async addEvent(eventData) {
    const newEvt = {
      id: "evt-" + Date.now(),
      ...eventData
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "events", newEvt.id), newEvt);
    }
    const list = getLocal(LOCAL_KEYS.EVENTS, SEED_EVENTS);
    list.unshift(newEvt);
    setLocal(LOCAL_KEYS.EVENTS, list);
    return newEvt;
  },

  async deleteEvent(eventId) {
    if (this.isCloud()) {
      await deleteDoc(doc(db, "events", eventId));
    }
    const list = getLocal(LOCAL_KEYS.EVENTS, SEED_EVENTS).filter(e => e.id !== eventId);
    setLocal(LOCAL_KEYS.EVENTS, list);
  },

  // --- COUPONS (Admin Editable) ---
  async getCoupons() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "coupons"));
      if (snap.empty) {
        for (const cp of SEED_COUPONS) {
          await setDoc(doc(db, "coupons", cp.id), cp);
        }
        return SEED_COUPONS;
      }
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.COUPONS, SEED_COUPONS);
  },

  async saveCoupon(couponData) {
    const item = {
      id: couponData.id || "cp-" + Date.now(),
      active: true,
      ...couponData,
      code: couponData.code.toUpperCase().trim()
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "coupons", item.id), item, { merge: true });
    }
    const list = getLocal(LOCAL_KEYS.COUPONS, SEED_COUPONS);
    const idx = list.findIndex(c => c.id === item.id || c.code === item.code);
    if (idx === -1) list.unshift(item);
    else list[idx] = { ...list[idx], ...item };
    setLocal(LOCAL_KEYS.COUPONS, list);
    return item;
  },

  async deleteCoupon(id) {
    if (this.isCloud()) {
      await deleteDoc(doc(db, "coupons", id));
    }
    const list = getLocal(LOCAL_KEYS.COUPONS, SEED_COUPONS).filter(c => c.id !== id);
    setLocal(LOCAL_KEYS.COUPONS, list);
  },

  // --- ENROLLMENTS & PAYMENTS (Card Details + QR Upload Receipt) ---
  async enrollAndPay({ user, course, paymentMethod, finalAmount, couponUsed = "", paymentMeta = "" }) {
    const txnId = "PAY_" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const paidAmount = finalAmount !== undefined ? finalAmount : course.price;
    const paymentRecord = {
      id: txnId,
      studentEmail: user.email,
      studentName: user.name,
      courseId: course.id,
      courseTitle: course.title,
      amount: paidAmount,
      couponUsed,
      method: paymentMethod,
      paymentMeta,
      status: "Verified / Captured",
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };

    const enrollmentRecord = {
      id: `${user.email}_${course.id}`,
      studentEmail: user.email,
      studentName: user.name,
      courseId: course.id,
      courseTitle: course.title,
      completedModules: [0],
      quizPassed: false,
      quizScore: null,
      totalModules: course.modules ? course.modules.length : 4,
      enrolledAt: paymentRecord.date,
      txnId
    };

    if (this.isCloud()) {
      await setDoc(doc(db, "payments", txnId), paymentRecord);
      await setDoc(doc(db, "enrollments", enrollmentRecord.id), enrollmentRecord);
    }

    const payments = getLocal(LOCAL_KEYS.PAYMENTS, []);
    payments.unshift(paymentRecord);
    setLocal(LOCAL_KEYS.PAYMENTS, payments);

    const enrollments = getLocal(LOCAL_KEYS.ENROLLMENTS, []);
    const existsIdx = enrollments.findIndex(e => e.id === enrollmentRecord.id);
    if (existsIdx === -1) {
      enrollments.unshift(enrollmentRecord);
      setLocal(LOCAL_KEYS.ENROLLMENTS, enrollments);
    }

    this.updateCurrentUser({ xp: (user.xp || 100) + 150 });
    return { paymentRecord, enrollmentRecord };
  },

  async getStudentEnrollments(email) {
    if (this.isCloud()) {
      const q = query(collection(db, "enrollments"), where("studentEmail", "==", email));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.ENROLLMENTS, []).filter(e => e.studentEmail === email);
  },

  async updateModuleProgress(enrollmentId, completedModules) {
    if (this.isCloud()) {
      await updateDoc(doc(db, "enrollments", enrollmentId), { completedModules });
    }
    const enrollments = getLocal(LOCAL_KEYS.ENROLLMENTS, []);
    const item = enrollments.find(e => e.id === enrollmentId);
    if (item) {
      item.completedModules = completedModules;
      setLocal(LOCAL_KEYS.ENROLLMENTS, enrollments);
    }
  },

  async saveQuizResult(enrollmentId, scorePct, passed) {
    if (this.isCloud()) {
      await updateDoc(doc(db, "enrollments", enrollmentId), { quizScore: scorePct, quizPassed: passed });
    }
    const enrollments = getLocal(LOCAL_KEYS.ENROLLMENTS, []);
    const item = enrollments.find(e => e.id === enrollmentId);
    if (item) {
      item.quizScore = scorePct;
      item.quizPassed = passed;
      setLocal(LOCAL_KEYS.ENROLLMENTS, enrollments);
    }
  },

  async getAllPayments() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "payments"));
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.PAYMENTS, []);
  },

  // --- CAREERS & APPLICATIONS ---
  async getJobs() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "jobs"));
      if (snap.empty) {
        for (const j of SEED_JOBS) {
          await setDoc(doc(db, "jobs", j.id), j);
        }
        return SEED_JOBS;
      }
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.JOBS, SEED_JOBS);
  },

  async addJob(jobData) {
    const newJob = {
      id: "job-" + Date.now(),
      posted: "Just now",
      ...jobData
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "jobs", newJob.id), newJob);
    }
    const jobs = getLocal(LOCAL_KEYS.JOBS, SEED_JOBS);
    jobs.unshift(newJob);
    setLocal(LOCAL_KEYS.JOBS, jobs);
    return newJob;
  },

  async applyForJob({ user, job, portfolioUrl }) {
    const appId = `${user.email}_${job.id}`;
    const application = {
      id: appId,
      studentEmail: user.email,
      studentName: user.name,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      portfolioUrl: portfolioUrl || "https://github.com",
      status: "Under Review",
      appliedDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "applications", appId), application);
    }
    const apps = getLocal(LOCAL_KEYS.APPLICATIONS, []);
    if (!apps.some(a => a.id === appId)) {
      apps.unshift(application);
      setLocal(LOCAL_KEYS.APPLICATIONS, apps);
    }
    return application;
  },

  async getApplications(studentEmail = null) {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "applications"));
      const all = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      return studentEmail ? all.filter(a => a.studentEmail === studentEmail) : all;
    }
    const all = getLocal(LOCAL_KEYS.APPLICATIONS, []);
    return studentEmail ? all.filter(a => a.studentEmail === studentEmail) : all;
  },

  async updateApplicationStatus(appId, status) {
    if (this.isCloud()) {
      await updateDoc(doc(db, "applications", appId), { status });
    }
    const apps = getLocal(LOCAL_KEYS.APPLICATIONS, []);
    const target = apps.find(a => a.id === appId);
    if (target) {
      target.status = status;
      setLocal(LOCAL_KEYS.APPLICATIONS, apps);
    }
  },

  // --- TRAINER APPLICATIONS & PROFILES ---
  async submitTrainerApplication(trainerData) {
    const id = "trainer-" + Date.now();
    const record = {
      id,
      status: "Pending Review",
      submittedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      ...trainerData
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "trainers", id), record);
    }
    const list = getLocal(LOCAL_KEYS.TRAINERS, []);
    list.unshift(record);
    setLocal(LOCAL_KEYS.TRAINERS, list);
    return record;
  },

  async getTrainers() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "trainers"));
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.TRAINERS, []);
  },

  async updateTrainerStatus(id, status) {
    if (this.isCloud()) {
      await updateDoc(doc(db, "trainers", id), { status });
    }
    const list = getLocal(LOCAL_KEYS.TRAINERS, []);
    const target = list.find(t => t.id === id);
    if (target) {
      target.status = status;
      setLocal(LOCAL_KEYS.TRAINERS, list);
    }
  },

  // --- SUPPORT TICKETS (Raise Ticket & My Tickets) ---
  async raiseTicket({ name, email, category, subject, message }) {
    const id = "TKT-" + Math.floor(100000 + Math.random() * 900000);
    const ticket = {
      id,
      name,
      email: email.toLowerCase().trim(),
      category: category || "General Support",
      subject,
      message,
      status: "Open",
      adminReply: "Our team has received your ticket and will respond shortly.",
      createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "tickets", id), ticket);
    }
    const list = getLocal(LOCAL_KEYS.TICKETS, []);
    list.unshift(ticket);
    setLocal(LOCAL_KEYS.TICKETS, list);
    return ticket;
  },

  async getTickets(email = null) {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "tickets"));
      const all = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      return email ? all.filter(t => t.email.toLowerCase() === email.toLowerCase()) : all;
    }
    const all = getLocal(LOCAL_KEYS.TICKETS, []);
    return email ? all.filter(t => t.email.toLowerCase() === email.toLowerCase()) : all;
  },

  async updateTicket(id, updates) {
    if (this.isCloud()) {
      await updateDoc(doc(db, "tickets", id), updates);
    }
    const list = getLocal(LOCAL_KEYS.TICKETS, []);
    const idx = list.findIndex(t => t.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      setLocal(LOCAL_KEYS.TICKETS, list);
    }
  },

  // --- RATINGS & REVIEWS ---
  async submitReview({ name, role, rating, comment }) {
    const id = "rev-" + Date.now();
    const rev = {
      id,
      name,
      role,
      rating: Number(rating) || 5,
      comment,
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };
    if (this.isCloud()) {
      await setDoc(doc(db, "reviews", id), rev);
    }
    const list = getLocal(LOCAL_KEYS.REVIEWS, SEED_REVIEWS);
    list.unshift(rev);
    setLocal(LOCAL_KEYS.REVIEWS, list);
    return rev;
  },

  async getReviews() {
    if (this.isCloud()) {
      const snap = await getDocs(collection(db, "reviews"));
      if (snap.empty) return SEED_REVIEWS;
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return getLocal(LOCAL_KEYS.REVIEWS, SEED_REVIEWS);
  },

  async updateReview(id, updates) {
    if (this.isCloud()) {
      await updateDoc(doc(db, "reviews", id), updates);
    }
    const list = getLocal(LOCAL_KEYS.REVIEWS, SEED_REVIEWS);
    const idx = list.findIndex(r => r.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      setLocal(LOCAL_KEYS.REVIEWS, list);
    }
  },

  // --- STUDENT STUDY NOTES ---
  getStudentNotes(email) {
    const all = getLocal(LOCAL_KEYS.NOTES, {});
    return all[email] || "";
  },

  saveStudentNotes(email, text) {
    const all = getLocal(LOCAL_KEYS.NOTES, {});
    all[email] = text;
    setLocal(LOCAL_KEYS.NOTES, all);
  }
};
