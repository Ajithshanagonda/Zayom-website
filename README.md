# ZAYOM v7.0 — Complete Real-Time Multi-Page Website (`zayom.in`)
**Tagline:** LEARN. INNOVATE. EVOLVE.

## Everything Included (16 Separate Files)
- **Visual Design (`css/styles.css`, `js/layout.js`)**: Aurora gradient borders, glassmorphism surfaces, subtle dot-grid background, floating ambient orbs, pill-framed navigation, scrolling **Flash News** bar, and bottom-right **DD AI Agent** launcher.
- **100% Real-Time Firebase Engine (`js/firebase-config.js`)**: Uses live Firestore `onSnapshot` listeners with zero dummy data.
- **Separate Dedicated Pages**:
  - `index.html` — Hero + Bento KPI Matrix + Live Courses & Events showcase.
  - `courses.html` — Real-time catalogue, coupons, Coming Soon toggle, Credit/Debit Card & UPI/QR screenshot upload checkout.
  - `careers.html` — Real-time job & internship portal.
  - `events.html` — Dedicated events & image gallery page.
  - `reviews.html` — Dedicated star ratings & community reviews page.
  - `ai-assistant.html` — Full-screen **DD AI Agent** connected to local Ollama (`ollama_agent.py`) or Google Vertex AI.
  - `support.html` — Dedicated support ticket submission & live tracking page.
  - `login.html` — Unified Firebase Authentication page (Student / Admin switcher, Google Sign-In, Email/Password).
  - `student-dashboard.html` — Real-time enrolled cohorts & transaction tracking.
  - `trainer-portal.html` — Dedicated trainer onboarding & profile submission.
  - `admin-studio.html` — Real-time No-Code Admin CMS.
- **Local Ollama FastAPI Bridge (`ollama_agent.py`)**: Connects `DD` on `zayom.in` directly to your local Ollama models (`http://127.0.0.1:8000/chat`).

## Quick Deployment
1. Extract this ZIP into `C:\Users\ajith\Downloads\Zayom_website` (overwriting older files).
2. Paste your Firebase Web App credentials in `js/firebase-config.js`.
3. Push to GitHub:
   ```powershell
   git add .
   git commit -m "Deploy complete ZAYOM v7.0 real-time website"
   git push origin main
   ```
4. Start the local Ollama bridge for **DD**:
   ```powershell
   pip install fastapi uvicorn requests pydantic
   ollama pull llama3.2
   python ollama_agent.py
   ```
