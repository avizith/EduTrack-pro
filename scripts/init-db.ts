import mysql from 'mysql2/promise'

async function initializeDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: parseInt(process.env.DB_PORT || '3306'),
  })

  try {
    // Create database
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'edutrack_pro'}`
    )
    console.log('✓ Database created successfully')

    // Use the database
    await connection.query(
      `USE ${process.env.DB_NAME || 'edutrack_pro'}`
    )

    // Create tables
    const tables = [
      `CREATE TABLE IF NOT EXISTS user (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255) UNIQUE,
        emailVerified BOOLEAN,
        image LONGTEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS session (
        id VARCHAR(255) PRIMARY KEY,
        expiresAt TIMESTAMP NULL DEFAULT NULL,
        token VARCHAR(255) UNIQUE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        ipAddress TEXT,
        userAgent TEXT,
        userId VARCHAR(255) NOT NULL
      )`,

      `CREATE TABLE IF NOT EXISTS account (
        id VARCHAR(255) PRIMARY KEY,
        accountId VARCHAR(255),
        providerId VARCHAR(255),
        userId VARCHAR(255) NOT NULL,
        accessToken LONGTEXT,
        refreshToken LONGTEXT,
        idToken LONGTEXT,
        expiresAt TIMESTAMP NULL DEFAULT NULL,
        password TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS verification (
        id VARCHAR(255) PRIMARY KEY,
        identifier VARCHAR(255),
        value TEXT,
        expiresAt TIMESTAMP NULL DEFAULT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS students (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        department VARCHAR(100) NOT NULL,
        batch VARCHAR(20) NOT NULL,
        phone VARCHAR(20),
        gpa DECIMAL(3,2) DEFAULT 0.00,
        enrollmentDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(50) NOT NULL DEFAULT 'active',
        profileImage LONGTEXT,
        bio LONGTEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS courses (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        courseName VARCHAR(255) NOT NULL,
        courseCode VARCHAR(50) NOT NULL UNIQUE,
        credits INT NOT NULL,
        semester VARCHAR(20) NOT NULL,
        department VARCHAR(100) NOT NULL,
        instructor VARCHAR(255),
        description LONGTEXT,
        capacity INT,
        enrolled INT DEFAULT 0,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS grades (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        studentId INT NOT NULL,
        courseId INT NOT NULL,
        semester VARCHAR(20) NOT NULL,
        academicYear VARCHAR(20) NOT NULL,
        marks DECIMAL(5,2),
        grade VARCHAR(5) NOT NULL,
        gradePoints DECIMAL(3,2),
        gpa DECIMAL(3,2),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS activities (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        activityName VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        date TIMESTAMP NOT NULL,
        description LONGTEXT,
        image LONGTEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS studentActivities (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        studentId INT NOT NULL,
        activityId INT NOT NULL,
        achievement LONGTEXT,
        participationDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        hoursLogged DECIMAL(5,2) DEFAULT 0,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS badges (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        badgeName VARCHAR(255) NOT NULL,
        badgeDescription LONGTEXT,
        level VARCHAR(50) NOT NULL,
        icon LONGTEXT,
        criteria LONGTEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS studentBadges (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        studentId INT NOT NULL,
        badgeId INT NOT NULL,
        earnedDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        certificateUrl LONGTEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS teachers (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        department VARCHAR(100) NOT NULL,
        phone VARCHAR(20),
        designation VARCHAR(100) NOT NULL,
        specialization VARCHAR(255),
        qualification VARCHAR(255),
        hireDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(50) NOT NULL DEFAULT 'active',
        profileImage LONGTEXT,
        bio LONGTEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,


      `CREATE TABLE IF NOT EXISTS achievementTimeline (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        studentId INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        description LONGTEXT,
        category VARCHAR(100) NOT NULL,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        proof LONGTEXT,
        visibility VARCHAR(50) NOT NULL DEFAULT 'private',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS attendance (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        studentId INT NOT NULL,
        courseId INT NOT NULL,
        date TIMESTAMP NOT NULL,
        status VARCHAR(50) NOT NULL,
        remarks LONGTEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS certificates (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        studentId INT NOT NULL,
        badgeId INT,
        issuedDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        expiryDate TIMESTAMP NULL DEFAULT NULL,
        certificateUrl LONGTEXT NOT NULL,
        certificateNumber VARCHAR(100) NOT NULL UNIQUE,
        isVerified BOOLEAN DEFAULT FALSE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      `CREATE TABLE IF NOT EXISTS gpaTrend (
        id INT PRIMARY KEY AUTO_INCREMENT,
        userId VARCHAR(255) NOT NULL,
        studentId INT NOT NULL,
        semester VARCHAR(20) NOT NULL,
        academicYear VARCHAR(20) NOT NULL,
        gpa DECIMAL(3,2) NOT NULL,
        cumulativeGpa DECIMAL(3,2),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,
    ]

    for (const table of tables) {
      await connection.query(table)
    }

    console.log('✓ All tables created successfully')
  } catch (error) {
    console.error('Error initializing database:', error)
    throw error
  } finally {
    await connection.end()
  }
}

initializeDatabase()
  .then(() => {
    console.log('\n✓ Database initialization complete!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n✗ Database initialization failed:', error)
    process.exit(1)
  })
