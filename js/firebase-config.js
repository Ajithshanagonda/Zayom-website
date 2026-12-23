// ZAYOM v5.0 REAL-TIME FIREBASE ENGINE (Zero Dummy Data — 100% Live Firestore + onSnapshot)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

/**
 * PASTE YOUR REAL FIREBASE WEB APP CREDENTIALS HERE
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
  Boolean(firebaseConfig.apiKey) &&
  !firebaseConfig.apiKey.includes("PASTE_YOUR");

export let app = null;
export let db = null;
export let auth = null;
let googleProvider = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
  console.log("[ZAYOM v5 Real-Time] Connected to Firebase Firestore & Auth.");
} else {
  console.warn("[ZAYOM v5 Real-Time] Firebase credentials not yet pasted in js/firebase-config.js.");
}

function ensureConfigured() {
  if (!isFirebaseConfigured || !db || !auth) {
    throw new Error("Firebase is not configured yet. Please paste your real firebaseConfig in js/firebase-config.js.");
  }
}

export const DEFAULT_SETTINGS = {
  flashNews: "Welcome to ZAYOM.IN — LEARN. INNOVATE. EVOLVE. Configure this flash news banner live inside Admin Studio.",
  paymentQrUrl: "",
  upiId: "",
  botName: "DD",
  botSubtitle: "ZAYOM AI Agent (Ollama / Vertex AI)",
  botWelcome: "Hi! I am DD, your real-time ZAYOM AI Assistant. Connect your local Ollama backend (ollama_agent.py) in Admin Studio for live LLM answers, or raise a support ticket anytime.",
  botProvider: "ollama", // "ollama" | "vertex-ai" | "built-in"
  botEndpoint: "http://127.0.0.1:8000/chat",
  botModel: "llama3.2",
  botLogoUrl: ""
};

export const ZayomDB = {
  isCloud: () => Boolean(isFirebaseConfigured && db),

  // --- REAL-TIME AUTH LISTENER ---
  onAuthChange(callback) {
    if (!auth) {
      callback(null);
      return () => {};
    }
    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        callback(null);
        return;
      }
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
          callback({ uid: user.uid, ...snap.data() });
        } else {
          const fallback = {
            uid: user.uid,
            name: user.displayName || user.email.split("@")[0],
            email: user.email,
            role: "student",
            xp: 0,
            streak: 1
          };
          callback(fallback);
        }
      } catch (e) {
        callback({
          uid: user.uid,
          name: user.displayName || user.email.split("@")[0],
          email: user.email,
          role: "student"
        });
      }
    });
  },

  async registerAccount({ name, email, password, role = "student", phone = "", track = "", domain = "", experience = "", profileUrl = "" }) {
    ensureConfigured();
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    const profile = {
      uid: cred.user.uid,
      name,
      email: email.toLowerCase().trim(),
      role,
      phone,
      track,
      domain,
      experience,
      profileUrl,
      xp: 0,
      streak: 1,
      createdAt: new Date().toISOString()
    };
    await setDoc(doc(db, "users", cred.user.uid), profile);
    return profile;
  },

  async loginAccount(email, password) {
    ensureConfigured();
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const snap = await getDoc(doc(db, "users", cred.user.uid));
    if (snap.exists()) {
      return { uid: cred.user.uid, ...snap.data() };
    }
    return {
      uid: cred.user.uid,
      name: cred.user.displayName || email.split("@")[0],
      email: cred.user.email,
      role: "student"
    };
  },

  async loginWithGoogle(defaultRole = "student") {
    ensureConfigured();
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return { uid: user.uid, ...snap.data() };
    }
    const profile = {
      uid: user.uid,
      name: user.displayName || "ZAYOM User",
      email: user.email.toLowerCase().trim(),
      photoURL: user.photoURL || "",
      role: defaultRole,
      xp: 0,
      streak: 1,
      createdAt: new Date().toISOString()
    };
    await setDoc(ref, profile);
    return profile;
  },

  async resetPassword(email) {
    ensureConfigured();
    await sendPasswordResetEmail(auth, email);
  },

  async logout() {
    if (auth) await signOut(auth);
  },

  // --- REAL-TIME SITE SETTINGS (Flash News, QR, DD Bot) ---
  subscribeSettings(callback) {
    if (!this.isCloud()) {
      callback(DEFAULT_SETTINGS);
      return () => {};
    }
    return onSnapshot(doc(db, "settings", "global"), (snap) => {
      callback(snap.exists() ? { ...DEFAULT_SETTINGS, ...snap.data() } : DEFAULT_SETTINGS);
    }, () => callback(DEFAULT_SETTINGS));
  },

  async saveSettings(updates) {
    ensureConfigured();
    await setDoc(doc(db, "settings", "global"), updates, { merge: true });
  },

  // --- REAL-TIME COLLECTION SUBSCRIBER (Zero Dummy Data) ---
  subscribeCollection(colName, callback) {
    if (!this.isCloud()) {
      callback([]);
      return () => {};
    }
    return onSnapshot(collection(db, colName), (snap) => {
      const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      callback(items);
    }, (err) => {
      console.error(`[ZAYOM] Firestore listener error on ${colName}:`, err);
      callback([]);
    });
  },

  // --- COURSES ---
  async addCourse(data) {
    ensureConfigured();
    const id = "course-" + Date.now();
    await setDoc(doc(db, "courses", id), {
      id,
      ...data,
      price: Number(data.price || 0),
      rating: data.rating || "5.0",
      comingSoon: Boolean(data.comingSoon),
      comingSoonText: data.comingSoonText || "",
      modules: Array.isArray(data.modules) ? data.modules : [],
      createdAt: new Date().toISOString()
    });
    return id;
  },

  async updateCourse(id, updates) {
    ensureConfigured();
    await updateDoc(doc(db, "courses", id), updates);
  },

  async deleteCourse(id) {
    ensureConfigured();
    await deleteDoc(doc(db, "courses", id));
  },

  // --- EVENTS ---
  async addEvent(data) {
    ensureConfigured();
    const id = "evt-" + Date.now();
    await setDoc(doc(db, "events", id), {
      id,
      ...data,
      createdAt: new Date().toISOString()
    });
    return id;
  },

  async deleteEvent(id) {
    ensureConfigured();
    await deleteDoc(doc(db, "events", id));
  },

  // --- JOBS / CAREERS ---
  async addJob(data) {
    ensureConfigured();
    const id = "job-" + Date.now();
    await setDoc(doc(db, "jobs", id), {
      id,
      ...data,
      postedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      createdAt: new Date().toISOString()
    });
    return id;
  },

  async deleteJob(id) {
    ensureConfigured();
    await deleteDoc(doc(db, "jobs", id));
  },

  async applyForJob({ user, job, portfolioUrl }) {
    ensureConfigured();
    const id = `${user.uid}_${job.id}`;
    await setDoc(doc(db, "applications", id), {
      id,
      studentUid: user.uid,
      studentEmail: user.email,
      studentName: user.name,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      portfolioUrl,
      status: "Under Review",
      appliedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    });
  },

  async updateApplicationStatus(id, status) {
    ensureConfigured();
    await updateDoc(doc(db, "applications", id), { status });
  },

  // --- COUPONS ---
  async saveCoupon(data) {
    ensureConfigured();
    const code = data.code.toUpperCase().trim();
    await setDoc(doc(db, "coupons", code), {
      id: code,
      code,
      discountPercent: Number(data.discountPercent),
      label: data.label || `${data.discountPercent}% OFF`,
      active: true,
      createdAt: new Date().toISOString()
    });
  },

  async deleteCoupon(id) {
    ensureConfigured();
    await deleteDoc(doc(db, "coupons", id));
  },

  // --- ENROLLMENTS & PAYMENTS ---
  async enrollAndPay({ user, course, paymentMethod, finalAmount, couponUsed = "", paymentMeta = "" }) {
    ensureConfigured();
    const txnId = "PAY_" + Date.now();
    const dateStr = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

    await setDoc(doc(db, "payments", txnId), {
      id: txnId,
      studentUid: user.uid,
      studentEmail: user.email,
      studentName: user.name,
      courseId: course.id,
      courseTitle: course.title,
      amount: Number(finalAmount),
      couponUsed,
      method: paymentMethod,
      paymentMeta,
      status: "Submitted",
      date: dateStr
    });

    const enrId = `${user.uid}_${course.id}`;
    await setDoc(doc(db, "enrollments", enrId), {
      id: enrId,
      studentUid: user.uid,
      studentEmail: user.email,
      studentName: user.name,
      courseId: course.id,
      courseTitle: course.title,
      completedModules: [],
      enrolledAt: dateStr,
      txnId
    });
    return txnId;
  },

  async updateEnrollment(id, updates) {
    ensureConfigured();
    await updateDoc(doc(db, "enrollments", id), updates);
  },

  async updatePaymentStatus(id, status) {
    ensureConfigured();
    await updateDoc(doc(db, "payments", id), { status });
  },

  // --- TRAINERS ---
  async submitTrainerProfile(data) {
    ensureConfigured();
    const id = data.uid || "tr-" + Date.now();
    await setDoc(doc(db, "trainers", id), {
      id,
      ...data,
      status: "Pending Review",
      submittedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    }, { merge: true });
  },

  async updateTrainerStatus(id, status) {
    ensureConfigured();
    await updateDoc(doc(db, "trainers", id), { status });
  },

  // --- SUPPORT TICKETS ---
  async raiseTicket({ name, email, category, subject, message }) {
    ensureConfigured();
    const id = "TKT-" + Math.floor(100000 + Math.random() * 900000);
    await setDoc(doc(db, "tickets", id), {
      id,
      name,
      email: email.toLowerCase().trim(),
      category,
      subject,
      message,
      status: "Open",
      adminReply: "",
      createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    });
    return id;
  },

  async updateTicket(id, updates) {
    ensureConfigured();
    await updateDoc(doc(db, "tickets", id), updates);
  },

  // --- REVIEWS ---
  async submitReview({ name, role, rating, comment }) {
    ensureConfigured();
    const id = "rev-" + Date.now();
    await setDoc(doc(db, "reviews", id), {
      id,
      name,
      role,
      rating: Number(rating),
      comment,
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    });
  },

  async updateReview(id, updates) {
    ensureConfigured();
    await updateDoc(doc(db, "reviews", id), updates);
  },

  async deleteReview(id) {
    ensureConfigured();
    await deleteDoc(doc(db, "reviews", id));
  },

  // --- AI CHAT CALLER (Ollama FastAPI Server OR Vertex AI) ---
  async askAIAgent(promptText, settings) {
    const endpoint = (settings.botEndpoint || "http://127.0.0.1:8000/chat").trim();
    const model = (settings.botModel || "llama3.2").trim();

    if (settings.botProvider === "ollama" || settings.botProvider === "vertex-ai") {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: promptText,
          model,
          provider: settings.botProvider,
          agent_name: settings.botName || "DD"
        })
      });
      if (!res.ok) throw new Error(`AI server returned HTTP ${res.status}`);
      const data = await res.json();
      return data.reply || data.response || "No response text received from AI agent.";
    }
    throw new Error("Configure Ollama (ollama_agent.py) or Vertex AI endpoint in Admin Studio to enable live AI replies.");
  }
};
