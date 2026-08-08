import { mysqlTable, int, text, varchar, timestamp, decimal, boolean } from 'drizzle-orm/mysql-core'

// Better Auth tables (if using authentication)
export const user = mysqlTable('user', {
  id: text('id').primaryKey(),
  name: text('name'),
  email: varchar('email', { length: 255 }).unique(),
  emailVerified: boolean('emailVerified'),
  image: text('image'),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
})

export const session = mysqlTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt'),
  token: text('token').unique(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId').notNull(),
})

export const account = mysqlTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId'),
  providerId: varchar('providerId', { length: 255 }),
  userId: text('userId').notNull(),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  expiresAt: timestamp('expiresAt'),
  password: text('password'),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
})

export const verification = mysqlTable('verification', {
  id: text('id').primaryKey(),
  identifier: varchar('identifier', { length: 255 }),
  value: text('value'),
  expiresAt: timestamp('expiresAt'),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
})



export const students = mysqlTable('students', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  department: varchar('department', { length: 100 }).notNull(),
  batch: varchar('batch', { length: 20 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  gpa: decimal('gpa', { precision: 3, scale: 2 }).default('0.00'),
  enrollmentDate: timestamp('enrollmentDate').defaultNow(),
  status: varchar('status', { length: 50 }).notNull().default('active'),
  password: text('password'),
  profileImage: text('profileImage'),
  bio: text('bio'),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
})

// Courses table
export const courses = mysqlTable('courses', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  courseName: varchar('courseName', { length: 255 }).notNull(),
  courseCode: varchar('courseCode', { length: 50 }).notNull().unique(),
  credits: int('credits').notNull(),
  semester: varchar('semester', { length: 20 }).notNull(),
  department: varchar('department', { length: 100 }).notNull(),
  instructor: varchar('instructor', { length: 255 }),
  description: text('description'),
  capacity: int('capacity'),
  enrolled: int('enrolled').default(0),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
})

// Grades table
export const grades = mysqlTable('grades', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  studentId: int('studentId').notNull(),
  courseId: int('courseId').notNull(),
  semester: varchar('semester', { length: 20 }).notNull(),
  academicYear: varchar('academicYear', { length: 20 }).notNull(),
  marks: decimal('marks', { precision: 5, scale: 2 }),
  grade: varchar('grade', { length: 5 }).notNull(),
  gradePoints: decimal('gradePoints', { precision: 3, scale: 2 }),
  gpa: decimal('gpa', { precision: 3, scale: 2 }),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
})

// Activities table
export const activities = mysqlTable('activities', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  activityName: varchar('activityName', { length: 255 }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  date: timestamp('date').notNull(),
  description: text('description'),
  image: text('image'),
  createdAt: timestamp('createdAt').defaultNow(),
})

// StudentActivity table
export const studentActivities = mysqlTable('studentActivities', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  studentId: int('studentId').notNull(),
  activityId: int('activityId').notNull(),
  achievement: text('achievement'),
  participationDate: timestamp('participationDate').defaultNow(),
  hoursLogged: decimal('hoursLogged', { precision: 5, scale: 2 }).default('0'),
  createdAt: timestamp('createdAt').defaultNow(),
})

// Badges table
export const badges = mysqlTable('badges', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  badgeName: varchar('badgeName', { length: 255 }).notNull(),
  badgeDescription: text('badgeDescription'),
  level: varchar('level', { length: 50 }).notNull(),
  icon: text('icon'),
  criteria: text('criteria'),
  createdAt: timestamp('createdAt').defaultNow(),
})

// StudentBadge table
export const studentBadges = mysqlTable('studentBadges', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  studentId: int('studentId').notNull(),
  badgeId: int('badgeId').notNull(),
  earnedDate: timestamp('earnedDate').defaultNow(),
  certificateUrl: text('certificateUrl'),
  createdAt: timestamp('createdAt').defaultNow(),
})

// AchievementTimeline table
export const achievementTimeline = mysqlTable('achievementTimeline', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  studentId: int('studentId').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  category: varchar('category', { length: 100 }).notNull(),
  date: timestamp('date').defaultNow(),
  proof: text('proof'),
  visibility: varchar('visibility', { length: 50 }).notNull().default('private'),
  createdAt: timestamp('createdAt').defaultNow(),
})

// Attendance table
export const attendance = mysqlTable('attendance', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  studentId: int('studentId').notNull(),
  courseId: int('courseId').notNull(),
  date: timestamp('date').notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  remarks: text('remarks'),
  createdAt: timestamp('createdAt').defaultNow(),
})

// Certificate table
export const certificates = mysqlTable('certificates', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  studentId: int('studentId').notNull(),
  badgeId: int('badgeId'),
  issuedDate: timestamp('issuedDate').defaultNow(),
  expiryDate: timestamp('expiryDate'),
  certificateUrl: text('certificateUrl').notNull(),
  certificateNumber: varchar('certificateNumber', { length: 100 }).notNull().unique(),
  isVerified: boolean('isVerified').default(false),
  createdAt: timestamp('createdAt').defaultNow(),
})

// GpaTrend table
export const gpaTrend = mysqlTable('gpaTrend', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  studentId: int('studentId').notNull(),
  semester: varchar('semester', { length: 20 }).notNull(),
  academicYear: varchar('academicYear', { length: 20 }).notNull(),
  gpa: decimal('gpa', { precision: 3, scale: 2 }).notNull(),
  cumulativeGpa: decimal('cumulativeGpa', { precision: 3, scale: 2 }),
  createdAt: timestamp('createdAt').defaultNow(),
})

// Teachers table
export const teachers = mysqlTable('teachers', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  department: varchar('department', { length: 100 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  designation: varchar('designation', { length: 100 }).notNull(),
  specialization: varchar('specialization', { length: 255 }),
  qualification: varchar('qualification', { length: 255 }),
  hireDate: timestamp('hireDate').defaultNow(),
  status: varchar('status', { length: 50 }).notNull().default('active'),
  password: text('password'),
  profileImage: text('profileImage'),
  bio: text('bio'),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow(),
})
