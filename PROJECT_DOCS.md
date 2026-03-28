# 🧠 Mnemosyne: Adaptive Memory System
*Master any topic with science-backed study scheduling.*

---

## 1. Project Overview
**Mnemosyne** is a professional study companion designed to help students retain knowledge forever. By using the science of the **Ebbinghaus Forgetting Curve**, the app predicts exactly when you are about to forget a topic and reminds you to review it at the perfect moment.

**The Problem:** Students often study hard once but forget 80% of the material within days. Traditional "cramming" doesn't work for long-term memory.

---

## 2. Motivation
- **Why we forget:** Our brains are designed to filter out information that isn't used frequently. Without review, new knowledge decays rapidly.
- **The Student Struggle:** Students spend hours learning but lose that effort because they don't know *when* to review.
- **The Solution:** A smart system that manages your study schedule for you, turning short-term learning into long-term mastery.

---

## 3. Concept: The Science of Memory
### The Forgetting Curve
Created by Hermann Ebbinghaus, this curve shows that memory of new information drops significantly within the first 24 hours.

### Spaced Repetition
The most effective way to "hack" this curve is **Spaced Repetition**. By reviewing a topic just as you are about to forget it, you reinforce the memory. Each time you review, the time between the next review gets longer (1 min → 3 mins → 10 mins). Eventually, the knowledge is permanently stored.

---

## 4. System Features
- **✨ Simple Lesson Capture:** Quickly add a topic name and optional notes.
- **🚀 Smart Reminders:** The system automatically calculates your next review time based on your current "Memory Strength."
- **📊 Progress Dashboard:** A clean, student-friendly view separating lessons into "Ready for Review," "Coming Up Soon," and "Mastered."
- **⚡ Fast Study Mode:** A unique "Demo Mode" that compresses real-world days into minutes, allowing judges and users to see the memory cycle working in real-time.
- **🔔 Real-time Alerts:** Instant notifications (via the Header Bell and Popups) the moment a topic is ready for reinforcement.

---

## 5. System Workflow
1. **Capture:** User adds a new lesson (e.g., "Psychology 101").
2. **Store:** The system records the start time and sets "Memory Strength" to Level 1.
3. **Schedule:** The scheduler calculates the first review interval (e.g., 1 minute later).
4. **Remind:** A "Study Alert" appears in the app when the time is up.
5. **Review:** User clicks "Done" after reviewing. The system increases the strength and schedules the *next* review further out.

---

## 6. Technical Overview
Our system is built with modern, reliable technologies for a smooth experience:
- **Frontend:** **React** for a fast, responsive interface and **Tailwind CSS** for a clean, professional design.
- **Backend:** **Node.js + Express** to handle calculations and API requests.
- **Database:** **SQLite** for lightweight, high-performance data storage.
- **Automation:** A background **polling engine** that constantly monitors your library to trigger alerts exactly on time.

---

## 7. Demo Mode: Time Compression
Since real-world learning takes days or weeks, we implemented a **Fast Study Mode** for testing:
- **The Concept:** We map "days" onto "minutes."
- **Example:** A 1-day interval becomes **1 minute**; a 3-day interval becomes **3 minutes**.
- **The Goal:** This allows users to experience a full week of learning and mastery in just a 15-minute session.

---

## 8. Key Strengths
- **Simple & Friendly:** No complex jargon or technical setup; it just works.
- **Science-Backed:** Built entirely on proven psychological principles of memory.
- **Highly Scalable:** The lightweight SQLite backend can easily handle hundreds of active study tracks.
- **Real-World Impact:** Solves a genuine problem faced by every student globally.

---

## 9. Challenges Faced
- **Logic Design:** Precise scheduling was required to ensure reminders trigger exactly at the 1/3/10/15 minute marks.
- **UI/UX Refinement:** Simplifying complex AI-sounding concepts into "student-friendly" English required careful design thought.
- **Real-time Syncing:** Ensuring all open pages (Dashboard, Library) update instantly when a topic is reviewed.

---

## 10. Future Improvements
- **🤖 AI Personalization:** Use machine learning to adjust intervals based on *how* a specific user learns.
- **📱 Mobile App:** Native iOS and Android versions for push notifications on the go.
- **📧 Email integration:** Send daily study digests via email or SMS.
- **🤝 Study Groups:** Allow classrooms to share "Study Tracks" and master topics together.

---

## 11. Conclusion
Mnemosyne is more than just a task list; it is a **Neural OS for Learning**. By combining a beautiful, simple interface with the power of spaced repetition science, we have built a tool that ensures effort spent studying is never wasted. 

**Mnemosyne makes learning permanent, one review at a time 👋.**

---

## 12. System Robustness & Exception Handling
Our platform is built for stability during high-stakes study sessions:
- **🛠️ Global Catch-Alls:** The backend features a centralized middleware to catch all unexpected server-side crashes, preventing the system from going offline.
- **📡 API Interceptors:** The frontend uses professional Axios interceptors to detect network failures or server errors instantly, providing the user with clear, actionable feedback instead of empty screens.
- **🔄 State Recovery:** If the neural uplink fails, the system is designed to "fail safe" and re-sync your latest study progress once the connection is restored.
- **🛡️ Validation:** Every incoming lesson is validated before being stored, ensuring the database remains clean and accurate.
