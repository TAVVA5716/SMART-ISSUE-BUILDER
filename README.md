# 💜 Smart Issue Board - Amethyst Edition

A modern, high-performance issue tracking dashboard built with **React 19**, **Vite**, and **Firebase**. This project features a sophisticated "Soft Amethyst" aesthetic and intelligent issue management.

## ✨ Key Features

- **Amethyst UI/UX**: A premium, responsive dashboard with a soft purple palette, glassmorphism effects, and smooth transitions.
- **Intelligent Creation**: Built-in similarity detection that warns users of potential duplicate issues before submission.
- **Full CRUD Management**:
  - **Create**: Instant issue submission with zero-delay redirection.
  - **Read**: Real-time dashboard updates using Firestore snapshots.
  - **Update**: Integrated inline editing for titles, descriptions, and priority levels.
  - **Delete**: One-click removal with confirmation safety.
- **Smart Status Workflow**: Enforced business rules preventing issues from skipping the "In Progress" stage (Open → In Progress → Done).
- **Secure Authentication**: Complete user lifecycle (Signup/Login/Logout) powered by Firebase Auth.

## 🛠️ Technical Stack

- **Frontend**: React 19, Vite, React Router 7.
- **Backend-as-a-Service**: Firebase (Firestore, Authentication).
- **Styling**: Vanilla CSS with modern custom properties and flexbox/grid layouts.
- **State Management**: React Hooks (`useState`, `useEffect`).

## � Getting Started

### Prerequisites

- Node.js (v18+)
- NPM or Yarn
- A Firebase Project

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/smart-issue-board.git
   cd smart-issue-board
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root directory and add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Launch Development Server:**
   ```bash
   npm run dev
   ```

## 📐 Technical Decisions & Challenges

- **Performance Over Fetching**: Optimized the similarity check to query only the most recent 50 issues, ensuring the app stays fast even as data grows.
- **Client-Side Routing**: Implemented a `ProtectedRoute` system and Vercel-specific rewrites to ensure seamless SPA navigation.
- **Real-time Synchronization**: Utilized `onSnapshot` to provide a truly dynamic dashboard experience without requiring manual refreshes.

---
*Created as a technical internship assignment. Focus on UX, performance, and clean code.*
