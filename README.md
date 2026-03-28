# Adaptive Memory System (Spaced Repetition)

A production-ready web application designed for intelligent knowledge retention based on the **Ebbinghaus Forgetting Curve**.

## 🚀 Key Features

- **Lesson Capture**: Capture topics and initial strength.
- **Forgetting Curve Scheduler**: Automated spaced repetition (1min, 3min, 10min, 15min, 30min).
- **Demo Mode**: Real-time intervals compressed for rapid testing (1 day → 1 min).
- **Reminder Engine**: Background database polling (every 10-15s) with Socket.io real-time notifications.
- **Premium UI**: Modern Glassmorphism layout with Tailwind CSS.
- **Categorized Dashboard**: Due Now, Upcoming, and Mastered lessons.

## 🏗️ Technical Stack

- **Frontend**: React 19 (Vite), Tailwind CSS, Lucide icons.
- **Backend**: Node.js, Express, Mongoose.
- **Database**: MongoDB (Local).
- **Communication**: Socket.io for live alerts.

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally at `mongodb://localhost:27017`

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
*Backend will run on port 5000*

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend will run on port 5173* (or as suggested by Vite)

## 🧩 Intervals (Demo Mode)
- **Strength 1**: Review in **1 min**
- **Strength 2**: Review in **3 min**
- **Strength 3**: Review in **10 min**
- **Strength 4**: Review in **15 min**
- **Strength 5+**: Review in **30 min**

## 📂 Architecture
- **Controllers**: Logic for API requests.
- **Services**: Automated scheduler and interval calculations.
- **Models**: MongoDB schema definitions.
- **Components**: Atomic and modular React components.
