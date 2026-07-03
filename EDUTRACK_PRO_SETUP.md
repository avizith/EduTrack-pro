# EduTrack Pro - Complete Setup Guide

## 📦 Project Overview

**EduTrack Pro** is a comprehensive educational management system built with Next.js 16, featuring role-based access control, student profile management, grade tracking, analytics, and premium UI design.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or higher
- npm, yarn, pnpm, or bun package manager

### Installation Steps

1. **Extract the archive:**
   ```bash
   tar -xzf edutrack-pro-complete.tar.gz
   cd v0-project
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   # or npm install / yarn install
   ```

3. **Run development server:**
   ```bash
   pnpm dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 🔐 Login Credentials

### Admin Account
- Email: admin@university.edu
- Password: admin123

### Student Accounts
- rajesh@university.edu / student123
- priya@university.edu / student123
- amit@university.edu / student123
- neha@university.edu / student123
- vikram@university.edu / student123
- rikthosaha@gmail.com / student123
- avizith@gmail.com / student123

## 🎯 Key Features

1. **Role-Based Access Control** - Students see only their data, admins see all
2. **Dynamic Student Management** - Add students via admin panel
3. **Premium UI Design** - Glassmorphism, smooth animations, responsive
4. **Data Persistence** - localStorage for all student data
5. **Auto-Login for New Students** - Added students can login immediately
6. **Admin Dashboard** - Grade assignments, DBMS visualization, analytics

## 📋 Project Structure

```
app/
├── dashboard/          # Main dashboard
├── admin/students/     # Admin student management
├── grades/             # Grade tracking (role-based)
├── courses/            # Courses
├── activities/         # Activities
├── attendance/         # Attendance
├── analytics/          # Analytics
├── dbms-showcase/      # Database visualization (admin only)
└── login/              # Authentication

components/
├── layout/
│   ├── sidebar.tsx     # Navigation (role-aware)
│   ├── header.tsx
│   └── dashboard-layout.tsx
├── dashboard/
│   ├── stat-card.tsx   # Premium stat cards
│   └── charts.tsx
└── ui/

lib/
├── students-data.ts    # All student data
└── utils.ts
```

## 🔄 Data Flow

1. Admin adds student → Saved to localStorage
2. Student logins → Checks localStorage first
3. Student data updates → Auto-syncs across pages
4. All pages fetch from localStorage → Falls back to defaults

## 🚀 Deployment

### Deploy to Vercel
```bash
vercel
```

### Add Custom Domain
1. Go to Vercel Settings → Domains
2. Add "edutrack.com"
3. Configure DNS at domain registrar
4. Done!

## 🐛 Troubleshooting

- **Students not appearing:** Check localStorage in DevTools
- **Login not working:** Verify email in admin panel
- **Edit not saving:** Ensure localStorage enabled
- **Need to reset:** Clear localStorage in browser DevTools

## 📝 Main Pages

- `/login` - Login page
- `/dashboard` - Main dashboard
- `/admin/students` - Admin student management
- `/grades` - Grades (role-based view)
- `/courses` - Course listings
- `/activities` - Activities feed
- `/attendance` - Attendance records
- `/analytics` - Analytics (admin)
- `/dbms-showcase` - Database visualization (admin only)

---

**EduTrack Pro v1.0** - Built with Next.js 16, React 19, Tailwind CSS v4
