# EduTrack Pro - MySQL Setup Guide

## Prerequisites

1. **XAMPP Installation**
   - Download XAMPP from: https://www.apachefriends.org/
   - Install it on your system
   - Start Apache and MySQL from XAMPP Control Panel

2. **Node.js**
   - Node.js v16+ installed
   - pnpm package manager

## Setup Instructions

### Step 1: Start MySQL (XAMPP)

1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Verify MySQL is running (port 3306)

### Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Update `.env.local` with your MySQL credentials (defaults work for XAMPP):
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=edutrack_pro
   BETTER_AUTH_SECRET=your_secret_here
   ```

### Step 3: Initialize Database

Run the database initialization script:

```bash
pnpm tsx scripts/init-db.ts
```

This will:
- Create the `edutrack_pro` database
- Create all 11 required tables
- Set up indexes and relationships

### Step 4: Install Dependencies

```bash
pnpm install
```

### Step 5: Run Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Database Schema

The application uses 11 MySQL tables:

1. **user** - Better Auth user table
2. **session** - Better Auth session management
3. **account** - Better Auth account linking
4. **verification** - Better Auth email verification
5. **students** - Student information and profiles
6. **courses** - Course catalog and details
7. **grades** - Student grades and GPA tracking
8. **activities** - Extracurricular activities and events
9. **studentActivities** - Student participation tracking
10. **badges** - Achievement badges
11. **studentBadges** - Student badge awards
12. **achievementTimeline** - Student achievement history
13. **attendance** - Class attendance records
14. **certificates** - Certificate management
15. **gpaTrend** - GPA trend analysis by semester

## Troubleshooting

### MySQL Connection Error
- Verify MySQL is running in XAMPP Control Panel
- Check `.env.local` has correct DB_HOST, DB_USER, DB_PASSWORD
- Ensure port 3306 is accessible

### Database Already Exists
- To reset the database, manually delete it in phpMyAdmin
- Or modify `scripts/init-db.ts` and remove the `IF NOT EXISTS` clauses

### Port Already in Use
- Change `DB_PORT` in `.env.local` if MySQL is running on a different port
- Or stop other MySQL instances

## Access phpMyAdmin

1. Open browser to: http://localhost/phpmyadmin
2. Login with username: `root` and leave password empty
3. View/manage `edutrack_pro` database

## Build for Production

```bash
pnpm build
pnpm start
```

## Switching Between Databases

To switch back to PostgreSQL (Neon), revert to the original schema files or use git.

For production deployment, consider using managed MySQL services like AWS RDS or PlanetScale.
