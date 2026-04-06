# 🎓 Smart Internship Matcher

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-Styling-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![SIH](https://img.shields.io/badge/Smart_India_Hackathon-Project-FF6B00?style=for-the-badge)

**An AI-powered platform connecting talented students with industry opportunities — built for Smart India Hackathon 🇮🇳**

[🌐 Live Demo](https://smart-internship-matcher.vercel.app/) · [✨ Features](#-features) · [🚀 Getting Started](#-getting-started) · [📁 Project Structure](#-project-structure)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [How It Works](#️-how-it-works)
- [User Roles](#-user-roles)
- [Getting Started](#-getting-started)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🧠 Overview

**Smart Internship Matcher** is a full-stack AI-powered web platform that bridges the gap between students seeking internships and companies looking for fresh talent. Using advanced matching algorithms based on skills, location, and preferences, the platform connects the right student with the right opportunity — intelligently and instantly.

> 🏆 Built as part of **Smart India Hackathon (SIH)**

---

## 🌐 Live Demo

🔗 **[https://smart-internship-matcher.vercel.app/](https://smart-internship-matcher.vercel.app/)**

### 🏠 Landing Page
![Landing Page](screenshots/sih1.jpg)
> AI-powered platform home — students and employers can sign up separately with dedicated onboarding flows.

---

### 💡 Why Smart Internship Matcher?
![Features Section](screenshots/sih2.jpg)
> Four core pillars — **AI-Powered Matching**, **Quality Connections**, **Industry Partners**, and **Success Tracking** — all driven by smart algorithms.

---

### ⚙️ How It Works
![How It Works](screenshots/sih3.jpg)
> A simple 3-step process: **Create Profile → Get AI Matches → Start Your Journey**. Students connect with verified companies instantly.

---

## ✨ Features

### 👨‍🎓 For Students
- 📝 **Profile Creation** — Add skills, qualifications, location & career interests
- 🤖 **AI-Powered Matching** — Get ranked internship recommendations based on your profile
- 📊 **Student Dashboard** — Track applications, matches, and progress
- 🔐 **Secure Auth** — Student authentication via Supabase
- 📋 **Complete Profile Flow** — Guided onboarding to capture full preferences

### 🏢 For Employers / Industry
- 🏭 **Industry Dashboard** — Manage internship postings and applicants
- 🔍 **Talent Discovery** — Find matching students based on required skills
- ✅ **Verified Listings** — Post genuine internship opportunities
- 📈 **Success Tracking** — Real-time analytics on applicant performance

### ⚙️ Platform-Wide
- 🛡️ **Admin Panel** — Full platform management and oversight
- 💬 **Feedback System** — Students and companies can submit feedback
- 📱 **Mobile Responsive** — Optimized for all screen sizes
- 🔔 **Toast Notifications** — Real-time user feedback on actions

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend Framework** | React 18 |
| **Language** | TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS + PostCSS |
| **Backend & Auth** | Supabase (PostgreSQL + Auth + Storage) |
| **State Management** | React Hooks + Custom Hooks |
| **Routing** | React Router DOM |
| **Deployment** | Vercel |
| **UI Components** | Custom components + shadcn/ui |

---

## 📁 Project Structure

```
smart-internship-matcher/
│
├── src/
│   ├── components/
│   │   ├── ui/                       # Reusable UI components
│   │   ├── FeedbackDialog.tsx         # Feedback modal component
│   │   ├── InternshipCard.tsx         # Internship listing card
│   │   └── UserChoiceModal.tsx        # Student / Employer choice modal
│   │
│   ├── hooks/
│   │   ├── use-mobile.tsx             # Mobile detection hook
│   │   ├── use-toast.ts               # Toast notification hook
│   │   └── useAuth.tsx                # Authentication hook
│   │
│   ├── integrations/
│   │   └── supabase/                  # Supabase client & config
│   │       └── client.ts
│   │
│   ├── lib/
│   │   └── utils.ts                   # Utility functions
│   │
│   ├── pages/
│   │   ├── Home.tsx                   # Landing page
│   │   ├── Index.tsx                  # App entry/routing
│   │   ├── StudentAuth.tsx            # Student login/register
│   │   ├── StudentDashboard.tsx       # Student main dashboard
│   │   ├── CompleteProfile.tsx        # Student profile completion
│   │   ├── IndustryAuth.tsx           # Employer login/register
│   │   ├── IndustryDashboard.tsx      # Employer main dashboard
│   │   ├── AdminPanel.tsx             # Admin control panel
│   │   └── NotFound.tsx               # 404 page
│   │
│   ├── App.tsx                        # Root component & routes
│   ├── App.css                        # Global app styles
│   ├── main.tsx                       # React entry point
│   ├── index.css                      # Base styles
│   └── vite-env.d.ts                  # Vite type declarations
│
├── supabase/                          # Supabase configuration
├── components.json                    # shadcn/ui config
├── index.html                         # HTML entry point
├── package.json                       # Dependencies
├── postcss.config.js                  # PostCSS config
├── tailwind.config.js                 # Tailwind config
├── vite.config.ts                     # Vite config
├── TODO.md                            # Project roadmap
└── README.md
```

---

## ⚙️ How It Works

```
        Student                              Employer
           │                                    │
           ▼                                    ▼
  ┌─────────────────┐                ┌─────────────────────┐
  │  StudentAuth.tsx│                │  IndustryAuth.tsx   │
  │  Sign Up / Login│                │  Sign Up / Login    │
  └────────┬────────┘                └──────────┬──────────┘
           │                                    │
           ▼                                    ▼
  ┌─────────────────┐                ┌─────────────────────┐
  │ CompleteProfile │                │ IndustryDashboard   │
  │ Skills/Location │                │ Post Internships    │
  └────────┬────────┘                └──────────┬──────────┘
           │                                    │
           └──────────────┬─────────────────────┘
                          │
                          ▼
               ┌─────────────────────┐
               │   Supabase Backend  │
               │  PostgreSQL + Auth  │
               └──────────┬──────────┘
                          │
                          ▼
               ┌─────────────────────┐
               │   AI Matching       │
               │ Skills · Location · │
               │ Preferences         │
               └──────────┬──────────┘
                          │
                          ▼
               ┌─────────────────────┐
               │  StudentDashboard   │
               │  Ranked Matches     │
               │  + Success Tracking │
               └─────────────────────┘
```

---

## 👥 User Roles

| Role | Access | Key Pages |
|------|--------|-----------|
| 🎓 **Student** | Register, complete profile, view AI matches, track applications | `StudentAuth`, `CompleteProfile`, `StudentDashboard` |
| 🏢 **Employer** | Post internships, browse matched students, track applicants | `IndustryAuth`, `IndustryDashboard` |
| 🛡️ **Admin** | Full platform oversight, manage users & listings | `AdminPanel` |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- **npm** or **yarn**
- A **Supabase** project (for backend/auth)

---

### 1. Clone the Repository

```bash
git clone https://github.com/prajwal5065/smart-internship-matcher.git
cd smart-internship-matcher
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> Get these from your [Supabase Dashboard](https://supabase.com) → Project Settings → API

---

### 4. Start Development Server

```bash
npm run dev
```

App will run at `http://localhost:5173`

---

### 5. Build for Production

```bash
npm run build
```

---

### 6. Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo directly to [Vercel](https://vercel.com) for auto-deployments.

---

## 🤝 Contributing

Contributions are welcome!

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "feat: describe your change"
git push origin feature/your-feature-name
# Open a Pull Request
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

🇮🇳 Built with passion for **Smart India Hackathon**

Made with ❤️ by [prajwal5065](https://github.com/prajwal5065)

⭐ Star this repo if you found it helpful!

**🔗 [Live Demo → smart-internship-matcher.vercel.app](https://smart-internship-matcher.vercel.app/)**

</div>
