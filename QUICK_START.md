# EduTrack Pro - Quick Start with MySQL (XAMPP)

## 5-Minute Setup

### 1. Start XAMPP MySQL
- Open XAMPP Control Panel
- Click **Start** next to MySQL
- Wait for it to start (port 3306)

### 2. Setup Environment
```bash
cd /vercel/share/v0-project

# Copy example env
cp .env.example .env.local

# For XAMPP defaults, the .env.local should be:
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASSWORD=
# DB_NAME=edutrack_pro
# BETTER_AUTH_SECRET=<generate-one>
```

### 3. Initialize Database
```bash
pnpm tsx scripts/init-db.ts
```

You should see:
```
✓ Database created successfully
✓ All tables created successfully
✓ Database initialization complete!
```

### 4. Start Development Server
```bash
pnpm dev
```

Visit: `http://localhost:3000`

## Features

✅ 14+ Pages
- Dashboard with analytics
- Student management
- Course management  
- Grade tracking & GPA analysis
- Activity management
- Badge & certificate system
- Attendance tracking
- Achievement leaderboard
- Performance analytics
- Advanced search

✅ MySQL Database
- 15 tables
- User authentication
- Complete CRUD operations
- Data persistence

## Database Tables

| Table | Purpose |
|-------|---------|
| students | Student profiles & GPA |
| courses | Course catalog |
| grades | Grade tracking & calculations |
| activities | Events and activities |
| studentActivities | Participation tracking |
| badges | Achievement badges |
| studentBadges | Badge awards |
| achievementTimeline | Achievement history |
| attendance | Class attendance |
| certificates | Certificate management |
| gpaTrend | GPA trends by semester |
| user, session, account, verification | Better Auth |

## Access Data

**phpMyAdmin:**
- Visit: `http://localhost/phpmyadmin`
- Username: `root`
- Password: (leave empty)
- Select `edutrack_pro` database

## Common Issues

**MySQL won't start?**
- Make sure XAMPP Control Panel shows MySQL as running
- Check port 3306 is available
- Restart XAMPP

**Connection refused?**
- Verify DB_HOST=localhost in .env.local
- Make sure MySQL service is running
- Check DB_PORT=3306

**Tables not created?**
- Run: `pnpm tsx scripts/init-db.ts` again
- Check .env.local has correct credentials

## Next Steps

1. Add sample data via the UI
2. Explore all 14 pages
3. Check phpMyAdmin to see data being saved
4. Customize colors/styling in Design Mode (v0 UI)
5. Deploy to Vercel or host on your server

## Database Schema

All tables use:
- **userId** for user isolation
- **createdAt/updatedAt** for timestamps
- Proper data types (INT, VARCHAR, DECIMAL, TIMESTAMP)
- Indexes on frequently queried fields

Refer to `SETUP_MYSQL.md` for detailed documentation.
