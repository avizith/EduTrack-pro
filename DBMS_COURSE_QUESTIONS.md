# DBMS Course Questions & Solutions
## EduTrack Pro Project

---

## Table of Contents
1. [Introduction](#introduction)
2. [Level 1: Basic Concepts](#level-1-basic-concepts)
3. [Level 2: Intermediate Questions](#level-2-intermediate-questions)
4. [Level 3: Advanced Questions](#level-3-advanced-questions)
5. [Level 4: Real-World Scenarios](#level-4-real-world-scenarios)
6. [Database Schema](#database-schema)
7. [ER Diagram](#er-diagram)

---

## Introduction

EduTrack Pro is an educational management system that tracks students, courses, grades, and attendance. This document contains DBMS course questions that test your understanding of:
- Database design and normalization
- SQL query writing
- Data integrity and constraints
- Query optimization
- Advanced database concepts

**Project Features:**
- Role-based access (Admin & Student)
- Dynamic student management
- Grade tracking
- Attendance records
- Course management
- Analytics dashboard

---

## Level 1: Basic Concepts

### Question 1.1: Entity-Relationship Diagram Design

**Question:**
Design a complete ER diagram for the EduTrack Pro system. Identify all entities, attributes, primary keys, and relationships. Show cardinality for each relationship.

**Explanation:**
An ER diagram visually represents the database structure. You need to:
- Identify entities (Student, Course, Grade, Attendance, Department)
- List attributes for each entity
- Mark primary keys
- Define relationships and their cardinality (1-to-1, 1-to-Many, Many-to-Many)

**Answer:**

```
┌─────────────────────────────────────────────────────────────────┐
│                    EER DIAGRAM - EduTrack Pro                    │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐                    ┌──────────────────┐
│   DEPARTMENT     │                    │    STUDENT       │
├──────────────────┤                    ├──────────────────┤
│ dept_id (PK)     │◄──────1:N─────────►│ student_id (PK)  │
│ dept_name        │                    │ name (NOT NULL)  │
│ head_name        │                    │ email (UNIQUE)   │
└──────────────────┘                    │ phone            │
                                        │ cgpa             │
                                        │ semester         │
                                        │ status           │
                                        │ dob              │
                                        │ batch_year       │
                                        │ dept_id (FK)     │
                                        │ created_at       │
                                        └──────────────────┘
                                              ▲    │
                                              │    │
                                        N:M   │    │ 1:N
                                              │    ▼
                                        ┌──────────────────┐
                                        │    COURSE        │
                                        ├──────────────────┤
                                        │ course_id (PK)   │
                                        │ course_name      │
                                        │ course_code      │
                                        │ credits          │
                                        │ dept_id (FK)     │
                                        └──────────────────┘
                                              ▲    │
                                              │    │
                                        N:M   │    │ 1:N
                                              │    ▼
┌──────────────────┐        ┌──────────────────────────────┐
│    GRADES        │◄───N:M─┤    ENROLLMENT               │
├──────────────────┤        ├──────────────────────────────┤
│ grade_id (PK)    │        │ enrollment_id (PK)           │
│ student_id (FK)  │        │ student_id (FK)              │
│ course_id (FK)   │        │ course_id (FK)               │
│ grade_letter     │        │ semester                     │
│ marks            │        │ enrolled_date                │
│ created_at       │        └──────────────────────────────┘
└──────────────────┘

┌──────────────────────────────┐
│     ATTENDANCE               │
├──────────────────────────────┤
│ attendance_id (PK)           │
│ student_id (FK)              │
│ course_id (FK)               │
│ date                         │
│ status (Present/Absent)      │
│ remarks                      │
└──────────────────────────────┘
```

**Relationships:**
- Department 1:N Student (One dept has many students)
- Department 1:N Course (One dept offers many courses)
- Student M:N Course (Many students enroll in many courses via ENROLLMENT)
- Enrollment 1:N Grades (One enrollment generates grades)
- Student 1:N Attendance (One student has many attendance records)
- Course 1:N Attendance (One course has many attendance records)

---

### Question 1.2: Primary Key & Foreign Key Definition

**Question:**
Define the primary keys for Student table and foreign keys needed to maintain referential integrity. Explain why each is important.

**Explanation:**
- **Primary Key (PK):** Uniquely identifies each record in a table
- **Foreign Key (FK):** Creates a relationship with another table and maintains referential integrity

**Answer:**

```sql
CREATE TABLE Student (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    cgpa DECIMAL(3,2) CHECK (cgpa >= 0 AND cgpa <= 4.0),
    department_id INT NOT NULL,
    semester INT NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    phone VARCHAR(15),
    dob DATE,
    batch_year YEAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    PRIMARY KEY (student_id),
    FOREIGN KEY (department_id) REFERENCES Department(dept_id) ON DELETE RESTRICT,
    UNIQUE KEY unique_email (email)
);
```

**Explanation:**
- `student_id` (PRIMARY KEY): Uniquely identifies each student, ensures no duplicate records
- `department_id` (FOREIGN KEY): Links student to department, maintains referential integrity
- `ON DELETE RESTRICT`: Prevents deletion of department if students exist in it
- `UNIQUE` constraint on email: Ensures each student has unique email for login
- `CHECK` constraint on cgpa: Ensures CGPA is valid (0-4.0)

---

### Question 1.3: Normalization - First Normal Form

**Question:**
Is the current Student table data structure in 1NF? Analyze and justify your answer with specific examples.

**Explanation:**
**First Normal Form (1NF)** requires:
- No repeating groups (each column should have atomic values)
- No multivalued attributes
- All values should be atomic (indivisible)

**Answer:**

The Student table IS in 1NF because:

1. **No Repeating Groups:**
   ```
   ✓ Good: One student_id, one name, one email per row
   ✗ Bad: Storing multiple courses in one cell like "CS101, CS102, CS103"
   ```

2. **All Values are Atomic:**
   ```
   ✓ Good: 
   - name = "Miftaur Rahman Ome" (single value)
   - cgpa = 4.00 (single numeric value)
   - email = "rajesh@university.edu" (single value)
   
   ✗ Bad: 
   - storing addresses as "123 Main St, City, Country" combined
   - storing phone numbers as "1234567890, 0987654321" (multiple phones in one cell)
   ```

3. **Each Column Contains Same Data Type:**
   ```
   ✓ Good: All emails are VARCHAR, all CGPAs are DECIMAL
   ✗ Bad: Mixing text and numbers in same column
   ```

**Violations if NOT 1NF:**
```
❌ VIOLATION EXAMPLE:
┌────────┬──────────────────────┬─────────────────────────┐
│ ID     │ Name                 │ Courses (REPEATING!)    │
├────────┼──────────────────────┼─────────────────────────┤
│ 1      │ Miftaur Rahman       │ CS101, CS102, CS103     │
│ 2      │ Neymar Junior        │ CS101, CS102            │
└────────┴──────────────────────┴─────────────────────────┘

✓ CORRECT 1NF STRUCTURE:
├─────────────────────────────────┐
│ STUDENT Table                   │
├────────┬──────────────────┬────────┤
│ ID     │ Name             │ CGPA   │
├────────┼──────────────────┼────────┤
│ 1      │ Miftaur Rahman   │ 4.00   │
│ 2      │ Neymar Junior    │ 3.95   │
└────────┴──────────────────┴────────┘

├──────────────────────────────────┐
│ ENROLLMENT Table (M:N)           │
├────────┬──────────┬────────┤
│ Enroll_ID │ Student_ID │ Course_ID  │
├────────┼──────────┼────────┤
│ 1      │ 1        │ CS101  │
│ 2      │ 1        │ CS102  │
│ 3      │ 1        │ CS103  │
│ 4      │ 2        │ CS101  │
│ 5      │ 2        │ CS102  │
└────────┴──────────┴────────┘
```

---

### Question 1.4: Data Types and Constraints

**Question:**
Choose appropriate data types and constraints for each column in the Student table. Justify your choices.

**Answer:**

```sql
CREATE TABLE Student (
    -- PRIMARY KEY: UNIQUE identifier
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    
    -- NAMES: VARCHAR for variable length strings
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    
    -- EMAIL: UNIQUE + NOT NULL for login credentials
    email VARCHAR(100) NOT NULL UNIQUE,
    
    -- PHONE: VARCHAR allows formatting (+1-xxx-xxx-xxxx)
    phone VARCHAR(15) DEFAULT NULL,
    
    -- DATES: DATE type for calendar dates
    dob DATE NOT NULL,
    enrollment_date DATE DEFAULT CURRENT_DATE,
    
    -- ACADEMIC: DECIMAL for precise calculations
    cgpa DECIMAL(3,2) CHECK (cgpa >= 0.0 AND cgpa <= 4.0),
    semester TINYINT CHECK (semester >= 1 AND semester <= 8),
    
    -- STATUS: ENUM for fixed set of values
    status ENUM('active', 'inactive', 'graduated', 'suspended') DEFAULT 'active',
    
    -- BATCH: YEAR type for year only
    batch_year YEAR,
    
    -- TEXT: For longer text descriptions
    bio TEXT,
    address VARCHAR(255),
    
    -- DEPARTMENT: FOREIGN KEY for relationships
    department_id INT NOT NULL,
    
    -- TIMESTAMPS: Track record creation/modification
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- CONSTRAINTS
    FOREIGN KEY (department_id) REFERENCES Department(dept_id) ON DELETE RESTRICT,
    INDEX idx_email (email),
    INDEX idx_department (department_id)
);
```

**Justification:**

| Column | Data Type | Constraint | Reason |
|--------|-----------|-----------|--------|
| student_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier, auto-generated |
| name | VARCHAR(100) | NOT NULL | Student must have a name |
| email | VARCHAR(100) | UNIQUE, NOT NULL | Login credential, must be unique |
| cgpa | DECIMAL(3,2) | CHECK (0-4.0) | Precise GPA calculation, valid range |
| semester | TINYINT | CHECK (1-8) | Limited range, small storage |
| status | ENUM | DEFAULT 'active' | Fixed set of values, saves space |
| dob | DATE | NOT NULL | Date format for age calculation |
| department_id | INT | FK, NOT NULL | Relationship with Department table |

---

## Level 2: Intermediate Questions

### Question 2.1: SQL Query - Basic SELECT with WHERE

**Question:**
Write an SQL query to retrieve all active students with CGPA >= 3.5, sorted by name in ascending order. Display only student_id, name, email, and CGPA.

**Explanation:**
This tests your ability to:
- Use SELECT clause with specific columns
- Use WHERE clause with multiple conditions (AND)
- Use ORDER BY for sorting
- Use comparison operators (>=)

**Answer:**

```sql
SELECT 
    student_id,
    name,
    email,
    cgpa
FROM Student
WHERE status = 'active' 
  AND cgpa >= 3.5
ORDER BY name ASC;
```

**Explanation:**
- `SELECT student_id, name, email, cgpa`: Choose specific columns
- `FROM Student`: From Student table
- `WHERE status = 'active' AND cgpa >= 3.5`: Filter conditions
  - `status = 'active'`: Only active students
  - `AND cgpa >= 3.5`: GPA 3.5 or higher
- `ORDER BY name ASC`: Sort alphabetically by name

**Sample Output:**
```
student_id | name                  | email                    | cgpa
-----------|----------------------|--------------------------|-------
3          | Lionel Messi         | amit@university.edu      | 3.90
1          | Miftaur Rahman Ome   | rajesh@university.edu    | 4.00
4          | Cristiano Ronaldo    | neha@university.edu      | 3.87
```

---

### Question 2.2: SQL Query - JOIN

**Question:**
Write an SQL query to display Student Name, Course Name, Grade, and Department Name for all students. Use appropriate joins to connect the tables.

**Explanation:**
This tests:
- INNER JOIN to combine data from multiple tables
- Understanding of relationships
- Alias usage for readability

**Answer:**

```sql
SELECT 
    s.name AS 'Student Name',
    c.course_name AS 'Course Name',
    g.grade_letter AS 'Grade',
    d.dept_name AS 'Department'
FROM Student s
INNER JOIN Department d ON s.department_id = d.dept_id
INNER JOIN Enrollment e ON s.student_id = e.student_id
INNER JOIN Course c ON e.course_id = c.course_id
LEFT JOIN Grades g ON e.enrollment_id = g.enrollment_id
ORDER BY s.name, c.course_name;
```

**Step-by-step Explanation:**

1. **FROM Student s**: Start with Student table (alias 's')
2. **INNER JOIN Department d**: Link department information
   ```
   Student.department_id = Department.dept_id
   ```
3. **INNER JOIN Enrollment e**: Link enrollment records
   ```
   Student.student_id = Enrollment.student_id
   ```
4. **INNER JOIN Course c**: Link course information
   ```
   Enrollment.course_id = Course.course_id
   ```
5. **LEFT JOIN Grades g**: Link grades (LEFT because not all enrollments may have grades yet)
   ```
   Enrollment.enrollment_id = Grades.enrollment_id
   ```

**Sample Output:**
```
Student Name         | Course Name        | Grade | Department
---------------------|-------------------|-------|------------------
Miftaur Rahman Ome   | Database Systems   | A+    | Engineering
Miftaur Rahman Ome   | Algorithms         | A     | Engineering
Neymar Junior        | Database Systems   | B+    | Science
Lionel Messi         | Data Structures    | A-    | Engineering
```

---

### Question 2.3: SQL Query - Aggregate Functions & GROUP BY

**Question:**
Write a query to find the average CGPA, highest CGPA, and number of students in each department.

**Explanation:**
This tests:
- Aggregate functions (AVG, MAX, COUNT)
- GROUP BY clause
- HAVING clause for filtering groups

**Answer:**

```sql
SELECT 
    d.dept_name AS 'Department',
    COUNT(s.student_id) AS 'Total Students',
    AVG(s.cgpa) AS 'Average CGPA',
    MAX(s.cgpa) AS 'Highest CGPA',
    MIN(s.cgpa) AS 'Lowest CGPA'
FROM Student s
INNER JOIN Department d ON s.department_id = d.dept_id
WHERE s.status = 'active'
GROUP BY d.dept_id, d.dept_name
HAVING COUNT(s.student_id) > 0
ORDER BY AVG(s.cgpa) DESC;
```

**Step-by-step Explanation:**

1. **SELECT with Aggregate Functions:**
   - `COUNT(s.student_id)`: How many students
   - `AVG(s.cgpa)`: Average GPA
   - `MAX(s.cgpa)`: Highest GPA
   - `MIN(s.cgpa)`: Lowest GPA

2. **GROUP BY d.dept_id, d.dept_name**: Group by department

3. **WHERE s.status = 'active'**: Only active students

4. **HAVING COUNT(s.student_id) > 0**: Only departments with students

5. **ORDER BY AVG(s.cgpa) DESC**: Sort by average CGPA (highest first)

**Sample Output:**
```
Department   | Total Students | Average CGPA | Highest CGPA | Lowest CGPA
-------------|----------------|--------------|--------------|------------
Engineering  | 4              | 3.93         | 4.00         | 3.85
Science      | 2              | 3.77         | 3.95         | 3.60
Arts         | 1              | 3.87         | 3.87         | 3.87
```

---

### Question 2.4: Constraints - PRIMARY KEY, UNIQUE, CHECK, DEFAULT

**Question:**
Create a Student table with appropriate constraints. Explain each constraint and its purpose.

**Answer:**

```sql
CREATE TABLE Student (
    -- PRIMARY KEY: Unique identifier, NOT NULL, AUTO_INCREMENT
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    
    -- NOT NULL: Field is mandatory
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    
    -- UNIQUE: No duplicate values allowed
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15) UNIQUE,
    
    -- CHECK: Validate data range
    cgpa DECIMAL(3,2) CHECK (cgpa >= 0.0 AND cgpa <= 4.0),
    age INT CHECK (age >= 15 AND age <= 60),
    
    -- DEFAULT: Automatic value if not provided
    status VARCHAR(20) DEFAULT 'active',
    enrollment_date DATE DEFAULT CURRENT_DATE,
    
    -- FOREIGN KEY: Relationship with Department table
    department_id INT NOT NULL,
    FOREIGN KEY (department_id) REFERENCES Department(dept_id),
    
    -- INDEX: Speed up searches on frequently queried columns
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_department (department_id)
);
```

**Constraint Explanations:**

| Constraint | Purpose | Example |
|-----------|---------|---------|
| PRIMARY KEY | Unique identifier for each record | student_id |
| UNIQUE | Ensures no duplicate values | email, phone |
| NOT NULL | Field must have a value | name, email |
| CHECK | Validates data within a range | CGPA between 0-4, age 15-60 |
| DEFAULT | Automatic value if not provided | status='active', today's date |
| FOREIGN KEY | Creates relationship with another table | department_id references Department |
| INDEX | Improves query performance | Faster search on email |

---

### Question 2.5: CREATE VIEW

**Question:**
Create a view called "active_high_performers" that shows only active students with CGPA >= 3.8. Include student_id, name, email, cgpa, and department_name.

**Explanation:**
Views are virtual tables that simplify complex queries and provide security by restricting access to specific columns.

**Answer:**

```sql
CREATE VIEW active_high_performers AS
SELECT 
    s.student_id,
    s.name,
    s.email,
    s.cgpa,
    d.dept_name
FROM Student s
INNER JOIN Department d ON s.department_id = d.dept_id
WHERE s.status = 'active' 
  AND s.cgpa >= 3.8
ORDER BY s.cgpa DESC;
```

**Usage:**
```sql
-- Query the view like a regular table
SELECT * FROM active_high_performers;

-- Filter the view
SELECT name, cgpa FROM active_high_performers WHERE cgpa = 4.0;

-- Count high performers by department
SELECT dept_name, COUNT(*) 
FROM active_high_performers 
GROUP BY dept_name;
```

**Benefits:**
- Simplifies complex queries
- Provides security (restrict sensitive columns)
- Improves consistency (same logic everywhere)
- Easy to maintain and update

---

## Level 3: Advanced Questions

### Question 3.1: Normalization - Third Normal Form

**Question:**
Analyze the current Student table. Is it in 3NF (Third Normal Form)? If not, normalize it to 3NF by decomposing it into multiple tables. Show the process.

**Explanation:**
**Normalization Levels:**
- **1NF (First Normal Form):** No repeating groups, atomic values
- **2NF (Second Normal Form):** Must be in 1NF + All non-key attributes depend on ENTIRE primary key
- **3NF (Third Normal Form):** Must be in 2NF + No transitive dependencies

**Answer:**

**Current (Potentially Denormalized) Student Table:**
```
Student (student_id, name, email, dept_id, dept_name, dept_head, city, city_code)
                     ↓
Transitive Dependency: city_code depends on city (not on student_id)
Transitive Dependency: dept_head depends on dept_id (not on student_id)
```

**Violation:**
- `city_code` depends on `city`, not on student_id
- `dept_head` depends on `dept_id`, not on student_id

**3NF Decomposition:**

```
1. STUDENT Table
┌─────────────────────────────────────────┐
│ student_id (PK)                         │
│ name                                    │
│ email                                   │
│ cgpa                                    │
│ department_id (FK)                      │
│ city_id (FK)                            │
└─────────────────────────────────────────┘

2. DEPARTMENT Table
┌─────────────────────────────────────────┐
│ dept_id (PK)                            │
│ dept_name                               │
│ dept_head                               │
└─────────────────────────────────────────┘

3. CITY Table
┌─────────────────────────────────────────┐
│ city_id (PK)                            │
│ city_name                               │
│ city_code                               │
│ state                                   │
└─────────────────────────────────────────┘
```

**SQL Implementation:**

```sql
-- 3NF Compliant Tables

CREATE TABLE City (
    city_id INT PRIMARY KEY AUTO_INCREMENT,
    city_name VARCHAR(100) NOT NULL UNIQUE,
    city_code VARCHAR(10) NOT NULL UNIQUE,
    state VARCHAR(50)
);

CREATE TABLE Department (
    dept_id INT PRIMARY KEY AUTO_INCREMENT,
    dept_name VARCHAR(100) NOT NULL UNIQUE,
    dept_head VARCHAR(100)
);

CREATE TABLE Student (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    cgpa DECIMAL(3,2) CHECK (cgpa >= 0 AND cgpa <= 4.0),
    department_id INT NOT NULL,
    city_id INT NOT NULL,
    FOREIGN KEY (department_id) REFERENCES Department(dept_id),
    FOREIGN KEY (city_id) REFERENCES City(city_id)
);
```

**Verification of 3NF:**

✓ **No Repeating Groups** (1NF satisfied)
- Each column has atomic values

✓ **All Non-key Attributes Depend on Entire PK** (2NF satisfied)
- name, email, cgpa depend on student_id
- dept_id, city_id are FK references

✓ **No Transitive Dependencies** (3NF satisfied)
- dept_name doesn't appear in Student (moved to Department)
- city_code doesn't appear in Student (moved to City)
- No non-key attribute depends on another non-key attribute

---

### Question 3.2: STORED PROCEDURE

**Question:**
Write a stored procedure that calculates and updates a student's CGPA from all their course grades. The procedure should:
1. Accept student_id as input
2. Calculate average of all grades for that student
3. Update the student's CGPA in the Student table
4. Return the new CGPA

**Explanation:**
Stored procedures are pre-compiled SQL code that runs on the database server, providing:
- Better performance
- Reduced network traffic
- Code reusability
- Better security

**Answer:**

```sql
DELIMITER //

CREATE PROCEDURE CalculateStudentGPA(
    IN p_student_id INT,
    OUT p_new_cgpa DECIMAL(3,2)
)
BEGIN
    DECLARE v_avg_grade INT;
    DECLARE v_total_credits INT;
    DECLARE v_weighted_sum INT;
    
    -- Calculate average grade marks for the student
    SELECT AVG(g.marks) INTO v_avg_grade
    FROM Grades g
    INNER JOIN Enrollment e ON g.enrollment_id = e.enrollment_id
    WHERE e.student_id = p_student_id;
    
    -- Convert marks (0-100) to CGPA (0-4.0)
    -- Formula: CGPA = (Marks / 100) * 4.0
    SET p_new_cgpa = (v_avg_grade / 100.0) * 4.0;
    
    -- Update student's CGPA
    UPDATE Student
    SET cgpa = p_new_cgpa
    WHERE student_id = p_student_id;
    
    -- Log the update
    INSERT INTO GPA_Update_Log (student_id, old_cgpa, new_cgpa, updated_at)
    SELECT student_id, cgpa - (p_new_cgpa - cgpa), p_new_cgpa, CURRENT_TIMESTAMP
    FROM Student WHERE student_id = p_student_id;
    
END //

DELIMITER ;
```

**Usage:**

```sql
-- Call the procedure
CALL CalculateStudentGPA(1, @new_cgpa);

-- View the result
SELECT @new_cgpa AS 'Updated CGPA for Student 1';

-- Verify in Student table
SELECT student_id, name, cgpa FROM Student WHERE student_id = 1;
```

**Step-by-step Explanation:**

1. **Parameters:**
   - `IN p_student_id`: Student ID to process
   - `OUT p_new_cgpa`: Returns calculated CGPA

2. **Local Variables:**
   - `v_avg_grade`: Stores average marks
   - `v_total_credits`: For weighted calculation
   - `v_weighted_sum`: For weighted CGPA

3. **Calculation:**
   - `SELECT AVG(g.marks)`: Calculate average marks
   - `SET p_new_cgpa = (avg_marks / 100) * 4.0`: Convert to CGPA scale

4. **Update:**
   - `UPDATE Student SET cgpa`: Update in Student table
   - `INSERT INTO Log`: Record the change for audit

---

### Question 3.3: TRIGGER

**Question:**
Create a trigger that automatically updates the `updated_at` timestamp whenever a student's record is modified. Also create a trigger that prevents deletion of a student if they have active grades.

**Explanation:**
Triggers are automatic actions that run in response to events (INSERT, UPDATE, DELETE) on a specific table.

**Answer:**

```sql
-- TRIGGER 1: Auto-update timestamp on modification
DELIMITER //

CREATE TRIGGER update_student_timestamp
BEFORE UPDATE ON Student
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

DELIMITER ;
```

**Usage:**
```sql
-- When you update a student, the timestamp updates automatically
UPDATE Student 
SET cgpa = 3.95 
WHERE student_id = 1;

-- Query shows updated_at has changed
SELECT student_id, name, cgpa, updated_at FROM Student WHERE student_id = 1;
```

**Trigger 2: Prevent deletion if active grades exist**

```sql
DELIMITER //

CREATE TRIGGER prevent_student_deletion
BEFORE DELETE ON Student
FOR EACH ROW
BEGIN
    DECLARE v_active_grades INT;
    
    -- Count active grades for the student
    SELECT COUNT(*) INTO v_active_grades
    FROM Grades g
    INNER JOIN Enrollment e ON g.enrollment_id = e.enrollment_id
    WHERE e.student_id = OLD.student_id
      AND e.semester = YEAR(CURRENT_DATE);
    
    -- If active grades exist, raise error
    IF v_active_grades > 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Cannot delete student with active grades in current semester';
    END IF;
END //

DELIMITER ;
```

**Usage:**
```sql
-- This will fail if student has active grades
DELETE FROM Student WHERE student_id = 1;
-- Error: Cannot delete student with active grades in current semester

-- First, delete the grades
DELETE FROM Grades WHERE enrollment_id IN (
    SELECT enrollment_id FROM Enrollment 
    WHERE student_id = 1
);

-- Now deletion succeeds
DELETE FROM Student WHERE student_id = 1;
```

---

### Question 3.4: Query Optimization

**Question:**
The following query runs slowly. Analyze it, identify the performance issue, and optimize it:

```sql
SELECT * FROM students 
WHERE YEAR(enrollment_date) = 2024 
  OR department_id IN (SELECT dept_id FROM department WHERE dept_name LIKE '%Engineering%');
```

**Explanation:**
Query optimization involves:
- Using appropriate indexes
- Avoiding unnecessary functions
- Rewriting subqueries as JOINs
- Analyzing execution plans

**Answer:**

**Problems with Original Query:**

1. **SELECT \*:** Retrieves all columns (wasteful)
2. **YEAR() function:** Cannot use index on enrollment_date
3. **Subquery in WHERE:** Executed repeatedly
4. **LIKE with wildcard:** Slower than exact match
5. **No indexes:** Table scans entire table

**Optimized Query:**

```sql
SELECT 
    s.student_id,
    s.name,
    s.email,
    s.cgpa,
    d.dept_name
FROM students s
INNER JOIN department d ON s.department_id = d.dept_id
WHERE s.enrollment_date >= '2024-01-01' 
  AND s.enrollment_date < '2025-01-01'
  AND d.dept_name = 'Engineering'
ORDER BY s.enrollment_date DESC;
```

**Optimizations Made:**

1. **SELECT specific columns:** Instead of \*
2. **Date range instead of YEAR():** Allows index usage
   ```
   ❌ WHERE YEAR(enrollment_date) = 2024
   ✓ WHERE enrollment_date >= '2024-01-01' 
     AND enrollment_date < '2025-01-01'
   ```

3. **JOIN instead of subquery:** More efficient
   ```
   ❌ WHERE dept_id IN (SELECT dept_id FROM department WHERE ...)
   ✓ INNER JOIN department d ON s.department_id = d.dept_id 
     WHERE d.dept_name = 'Engineering'
   ```

4. **Exact match instead of LIKE:** Faster
   ```
   ❌ WHERE dept_name LIKE '%Engineering%'
   ✓ WHERE dept_name = 'Engineering'
   ```

**Create Indexes:**

```sql
-- Index on enrollment_date for range queries
CREATE INDEX idx_enrollment_date ON students(enrollment_date);

-- Index on department_id for JOIN
CREATE INDEX idx_department_id ON students(department_id);

-- Index on department_name for filtering
CREATE INDEX idx_department_name ON department(dept_name);

-- Composite index for complex queries
CREATE INDEX idx_student_dept_date ON students(department_id, enrollment_date);
```

**Execution Plan Comparison:**

```
ORIGINAL QUERY:
┌──────────────────────────────────┐
│ Full Table Scan: students (slow) │
│ Full Table Scan: department      │
│ Function execution: YEAR()       │
│ Estimated rows: 1000             │
└──────────────────────────────────┘

OPTIMIZED QUERY:
┌──────────────────────────────────┐
│ Index Range Scan (fast)          │
│ Index Seek: idx_enrollment_date  │
│ Nested Loop Join                 │
│ Estimated rows: 50               │
└──────────────────────────────────┘
```

---

## Level 4: Real-World Scenarios

### Question 4.1: Concurrent Update Problem & Locking

**Question:**
Two admins try to update the same student's email simultaneously. What concurrency issues might occur? How would you prevent them using database locks?

**Explanation:**
Concurrent access can cause:
- **Dirty Read:** Reading uncommitted changes
- **Lost Update:** One update overwrites another
- **Phantom Read:** Results change between queries

**Answer:**

**Scenario:**

```
Admin 1 at 10:00:00 → SELECT email FROM Student WHERE student_id = 1
                      Result: rajesh@university.edu

Admin 2 at 10:00:01 → SELECT email FROM Student WHERE student_id = 1
                      Result: rajesh@university.edu

Admin 1 at 10:00:02 → UPDATE Student SET email = 'newemail1@uni.edu' WHERE student_id = 1
                      ✓ Committed

Admin 2 at 10:00:03 → UPDATE Student SET email = 'newemail2@uni.edu' WHERE student_id = 1
                      ✗ Lost Update: Admin 1's change is overwritten!
```

**Solution 1: Pessimistic Locking (Row-Level Lock)**

```sql
START TRANSACTION;

-- Lock the row exclusively
SELECT * FROM Student WHERE student_id = 1 FOR UPDATE;

-- Now only this transaction can modify this row
UPDATE Student SET email = 'newemail@university.edu' WHERE student_id = 1;

COMMIT;
```

**How it works:**
1. FOR UPDATE acquires write lock on the row
2. Other transactions cannot modify this row until COMMIT
3. Prevents lost updates

```
Timeline with Lock:
─────────────────────────────────────
10:00:00 Admin 1: SELECT FOR UPDATE (✓ Lock acquired)
10:00:01 Admin 2: SELECT FOR UPDATE (⏳ Waiting for lock...)
10:00:02 Admin 1: UPDATE ... COMMIT (✓ Lock released)
10:00:03 Admin 2: SELECT FOR UPDATE (✓ Lock acquired)
10:00:04 Admin 2: UPDATE ... COMMIT (✓ Success)
─────────────────────────────────────
```

**Solution 2: Optimistic Locking (Version Control)**

```sql
ALTER TABLE Student ADD COLUMN version INT DEFAULT 1;

-- UPDATE with version check
UPDATE Student 
SET email = 'newemail@university.edu', 
    version = version + 1
WHERE student_id = 1 AND version = 1;

-- If 0 rows affected, concurrent update detected
IF ROW_COUNT() = 0 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Concurrent modification detected. Please refresh and retry.';
END IF;
```

**Solution 3: Using Isolation Levels**

```sql
-- Set transaction isolation level
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;

START TRANSACTION;
-- Complex query with multiple tables
SELECT * FROM Student s
JOIN Grades g ON s.student_id = g.student_id
WHERE s.student_id = 1;

UPDATE Student SET email = 'newemail@university.edu' WHERE student_id = 1;

COMMIT;
```

**Isolation Levels Comparison:**

| Level | Dirty Read | Non-Repeatable Read | Phantom Read | Performance |
|-------|-----------|-------------------|-------------|-------------|
| READ UNCOMMITTED | ✓ Yes | ✓ Yes | ✓ Yes | ⚡ Very Fast |
| READ COMMITTED | ✗ No | ✓ Yes | ✓ Yes | ⚡ Fast |
| REPEATABLE READ | ✗ No | ✗ No | ✓ Yes | 🟡 Medium |
| SERIALIZABLE | ✗ No | ✗ No | ✗ No | 🔴 Slow |

**Recommendation for Student Updates:**
```sql
-- Use REPEATABLE READ or SERIALIZABLE for student data
-- Use pessimistic locking (FOR UPDATE) for critical updates

START TRANSACTION;
SELECT * FROM Student WHERE student_id = 1 FOR UPDATE;
UPDATE Student SET email = 'new@uni.edu' WHERE student_id = 1;
COMMIT;
```

---

### Question 4.2: Database Backup & Recovery Strategy

**Question:**
Design a comprehensive backup and recovery strategy for EduTrack Pro database. How would you handle a crash during a grade update?

**Answer:**

**Backup Strategy:**

```
1. FULL BACKUP (Weekly - Sunday 2:00 AM)
   ├─ Complete copy of all tables
   └─ Size: ~500 MB
   
2. INCREMENTAL BACKUP (Daily - 3:00 AM)
   ├─ Only changed data since last full backup
   └─ Size: ~50 MB
   
3. TRANSACTION LOG BACKUP (Every 15 minutes)
   ├─ Records all transactions
   └─ Size: ~10 MB
```

**Backup Implementation:**

```sql
-- Full Backup
BACKUP DATABASE EduTrackPro
TO DISK = '/backups/full_backup_2024-01-07.bak'
WITH INIT, COMPRESSION;

-- Transaction Log Backup (every 15 min)
BACKUP LOG EduTrackPro
TO DISK = '/backups/log_backup_2024-01-07_1500.bak'
WITH INIT, COMPRESSION;

-- Verify backup integrity
RESTORE VERIFYONLY
FROM DISK = '/backups/full_backup_2024-01-07.bak';
```

**Recovery Scenario: Crash During Grade Update**

**Situation:**
```
10:00:00 ─ Admin starts grade update transaction
10:00:01 ─ UPDATE grades WHERE student_id = 1 (In Progress)
10:00:02 ─ [SYSTEM CRASH] 💥
10:00:03 ─ Database comes back online
         ─ Incomplete transaction needs recovery
```

**Recovery Process:**

**Step 1: Check Transaction Logs**
```sql
-- Identify uncommitted transactions
SELECT * FROM sys.dm_tran_active_transactions;

-- View transaction log
DBCC OPENTRAN;
```

**Step 2: Rollback Incomplete Transaction**
```sql
-- Database automatically rolls back incomplete transactions
-- WAL (Write-Ahead Logging) ensures atomicity
-- If crash happened mid-transaction, it's rolled back completely

-- Verify data integrity
DBCC CHECKDB (EduTrackPro);
```

**Step 3: Recovery Options**

**Option A: Use Full Backup (if data lost)**
```sql
-- Restore from latest full backup
RESTORE DATABASE EduTrackPro
FROM DISK = '/backups/full_backup_2024-01-07.bak'
WITH REPLACE;

-- Restore transaction logs after full backup
RESTORE LOG EduTrackPro
FROM DISK = '/backups/log_backup_2024-01-07_1500.bak'
WITH RECOVERY;
```

**Option B: Use Point-in-Time Recovery**
```sql
-- Recover to specific time (before crash)
RESTORE DATABASE EduTrackPro
FROM DISK = '/backups/full_backup_2024-01-07.bak'
WITH NORECOVERY;

RESTORE LOG EduTrackPro
FROM DISK = '/backups/log_backup_2024-01-07_1500.bak'
WITH STOPATMARK = 'tlog_2024-01-07 09:59:50.000';
```

**Backup Retention Policy:**

```
Full Backups: Keep last 12 (monthly)
Incremental: Keep last 7 (weekly)
Transaction Log: Keep last 3 days
Offsite: Upload daily to cloud (AWS S3, Azure Blob)
```

**Automated Backup Script:**

```sql
-- Schedule via SQL Agent Job
EXEC sp_add_job @job_name = 'Daily_EduTrack_Backup'

EXEC sp_add_jobstep
    @job_name = 'Daily_EduTrack_Backup',
    @step_name = 'Backup_Database',
    @command = 'BACKUP DATABASE EduTrackPro 
                TO DISK = ''/backups/daily_${DATE}.bak''
                WITH COMPRESSION, CHECKSUM';

EXEC sp_add_schedule
    @schedule_name = 'Daily_3AM',
    @freq_type = 4, -- Daily
    @freq_interval = 1,
    @active_start_time = 030000; -- 3:00 AM
```

---

### Question 4.3: Role-Based Access Control (RBAC) at Database Level

**Question:**
Implement role-based access control at the database level so that:
- Students can only view their own data
- Admins can view all student data
- No one can bypass these restrictions

**Answer:**

**Step 1: Create Database Roles**

```sql
-- Create roles
CREATE ROLE StudentRole;
CREATE ROLE AdminRole;
CREATE ROLE TeacherRole;
```

**Step 2: Create Users**

```sql
-- Create database users
CREATE USER student_user FOR LOGIN [domain\student1];
CREATE USER admin_user FOR LOGIN [domain\admin1];
CREATE USER teacher_user FOR LOGIN [domain\teacher1];

-- Add users to roles
ALTER ROLE StudentRole ADD MEMBER student_user;
ALTER ROLE AdminRole ADD MEMBER admin_user;
ALTER ROLE TeacherRole ADD MEMBER teacher_user;
```

**Step 3: Grant Specific Permissions**

```sql
-- Admin Role: Full access
GRANT SELECT, INSERT, UPDATE, DELETE ON Student TO AdminRole;
GRANT SELECT, INSERT, UPDATE, DELETE ON Grades TO AdminRole;
GRANT SELECT, INSERT, UPDATE, DELETE ON Enrollment TO AdminRole;

-- Teacher Role: Read only + Update grades
GRANT SELECT ON Student TO TeacherRole;
GRANT SELECT, UPDATE ON Grades TO TeacherRole;
GRANT SELECT ON Enrollment TO TeacherRole;

-- Student Role: Limited access
GRANT SELECT ON Attendance TO StudentRole;
GRANT SELECT ON Grades TO StudentRole;

-- Deny direct access to sensitive admin tables
DENY DELETE ON Student TO StudentRole;
DENY INSERT ON Grades TO StudentRole;
DENY UPDATE ON Student TO StudentRole;
```

**Step 4: Create Row-Level Security Policy**

```sql
-- Create security policy function
CREATE FUNCTION fn_student_rls(@student_id INT) RETURNS TABLE
WITH SCHEMABINDING
AS
RETURN
    SELECT 1 AS result
    WHERE @student_id = CONVERT(INT, SESSION_CONTEXT(N'student_id'))
        OR IS_ROLEMEMBER('AdminRole') = 1;

-- Create security policy
CREATE SECURITY POLICY student_rls
ADD FILTER PREDICATE fn_student_rls(student_id) ON Student;

-- Enable RLS on Student table
ALTER TABLE Student ENABLE RLS;
```

**Step 5: Application-Level Enforcement**

```typescript
// In application code (EduTrack Pro)
async function getStudentData(currentUser: User) {
  if (currentUser.role === 'admin') {
    // Admins see all students
    return await db.query('SELECT * FROM Student');
  } else if (currentUser.role === 'student') {
    // Students see only their own data
    return await db.query(
      'SELECT * FROM Student WHERE student_id = ?',
      [currentUser.id]
    );
  }
}
```

**Step 6: Verify RBAC Implementation**

```sql
-- Test as Student
EXECUTE AS USER = 'student_user';
SELECT * FROM Student; -- Only their own record
SELECT * FROM Enrollment; -- Only their enrollments
REVERT;

-- Test as Admin
EXECUTE AS USER = 'admin_user';
SELECT COUNT(*) FROM Student; -- All records (e.g., 1000)
REVERT;

-- Test Denials
EXECUTE AS USER = 'student_user';
DELETE FROM Student WHERE student_id = 1; -- Permission Denied ✓
REVERT;
```

---

## Database Schema

### Complete SQL Schema

```sql
-- Create Database
CREATE DATABASE EduTrackPro;
USE EduTrackPro;

-- DEPARTMENT Table
CREATE TABLE Department (
    dept_id INT PRIMARY KEY AUTO_INCREMENT,
    dept_name VARCHAR(100) NOT NULL UNIQUE,
    dept_head VARCHAR(100),
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- STUDENT Table
CREATE TABLE Student (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    cgpa DECIMAL(3,2) CHECK (cgpa >= 0.0 AND cgpa <= 4.0),
    semester TINYINT CHECK (semester >= 1 AND semester <= 8),
    status ENUM('active', 'inactive', 'graduated') DEFAULT 'active',
    dob DATE,
    batch_year YEAR,
    department_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES Department(dept_id) ON DELETE RESTRICT,
    INDEX idx_email (email),
    INDEX idx_department (department_id),
    INDEX idx_status (status)
);

-- COURSE Table
CREATE TABLE Course (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_name VARCHAR(100) NOT NULL,
    credits INT CHECK (credits >= 1 AND credits <= 4),
    department_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES Department(dept_id) ON DELETE CASCADE,
    INDEX idx_course_code (course_code),
    INDEX idx_department (department_id)
);

-- ENROLLMENT Table
CREATE TABLE Enrollment (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    semester INT NOT NULL,
    enrolled_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(20) DEFAULT 'active',
    FOREIGN KEY (student_id) REFERENCES Student(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES Course(course_id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (student_id, course_id, semester),
    INDEX idx_student (student_id),
    INDEX idx_course (course_id)
);

-- GRADES Table
CREATE TABLE Grades (
    grade_id INT PRIMARY KEY AUTO_INCREMENT,
    enrollment_id INT NOT NULL,
    marks INT CHECK (marks >= 0 AND marks <= 100),
    grade_letter ENUM('A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (enrollment_id) REFERENCES Enrollment(enrollment_id) ON DELETE CASCADE,
    INDEX idx_enrollment (enrollment_id)
);

-- ATTENDANCE Table
CREATE TABLE Attendance (
    attendance_id INT PRIMARY KEY AUTO_INCREMENT,
    enrollment_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('present', 'absent', 'leave') DEFAULT 'present',
    remarks VARCHAR(255),
    FOREIGN KEY (enrollment_id) REFERENCES Enrollment(enrollment_id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (enrollment_id, attendance_date),
    INDEX idx_enrollment (enrollment_id),
    INDEX idx_date (attendance_date)
);

-- AUDIT_LOG Table (for tracking changes)
CREATE TABLE Audit_Log (
    log_id INT PRIMARY KEY AUTO_INCREMENT,
    table_name VARCHAR(100),
    record_id INT,
    action VARCHAR(20),
    old_value TEXT,
    new_value TEXT,
    changed_by VARCHAR(100),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_table_date (table_name, changed_at)
);
```

---

## ER Diagram (Complete)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    EduTrack Pro - Entity Relationship Diagram             │
└─────────────────────────────────────────────────────────────────────────┘

                              ┌──────────────────┐
                              │   DEPARTMENT     │
                              ├──────────────────┤
                              │ dept_id (PK)     │
                              │ dept_name        │
                              │ dept_head        │
                              │ location         │
                              └──────────────────┘
                                     ▲ │
                          1:N         │ │         1:N
                                     │ └────────────────┐
                                     │                  │
                    ┌────────────────┴──────┐    ┌──────────────────┐
                    │                       │    │    COURSE        │
                    ▼                       ▼    └──────────────────┤
        ┌──────────────────┐     ┌──────────────────┐ │ course_id (PK)   │
        │    STUDENT       │     │   DEPARTMENT (2) │ │ course_code      │
        ├──────────────────┤     └──────────────────┘ │ course_name      │
        │ student_id (PK)  │                         │ credits          │
        │ name             │◄────────M:N─────────────┤ department_id(FK)│
        │ email            │ ENROLLMENT              └──────────────────┘
        │ phone            │
        │ cgpa             │
        │ semester         │
        │ status           │
        │ dob              │
        │ dept_id (FK)     │
        └──────────────────┘
               ▲ │
               │ │ 1:N
         1:N   │ │
               │ └─────────────────┐
               │                   │
        ┌──────────────────┐  ┌────────────────┐
        │   GRADES         │  │  ENROLLMENT    │
        ├──────────────────┤  ├────────────────┤
        │ grade_id (PK)    │  │ enrollment_id(PK)
        │ enrollment_id(FK)│  │ student_id (FK)
        │ marks            │  │ course_id (FK) 
        │ grade_letter     │  │ semester       
        │ created_at       │  │ enrolled_date  
        └──────────────────┘  │ status         
                              └────────────────┘
                                     ▲
                                     │ 1:N
                                     │
                         ┌───────────┴─────────────┐
                         │                         │
                  ┌──────────────────┐    ┌──────────────────┐
                  │   ATTENDANCE     │    │   AUDIT_LOG      │
                  ├──────────────────┤    ├──────────────────┤
                  │ attendance_id(PK)│    │ log_id (PK)      │
                  │ enrollment_id(FK)│    │ table_name       │
                  │ date             │    │ record_id        │
                  │ status           │    │ action           │
                  │ remarks          │    │ old_value        │
                  └──────────────────┘    │ new_value        │
                                         │ changed_by       │
                                         │ changed_at       │
                                         └──────────────────┘

RELATIONSHIPS:
─────────────
Department 1:N Student       (One dept has many students)
Department 1:N Course        (One dept offers many courses)
Student M:N Course           (Many students, many courses via ENROLLMENT)
Enrollment 1:N Grades        (One enrollment generates grades)
Enrollment 1:N Attendance    (One enrollment has many attendance records)
```

---

## Key Takeaways

### Important DBMS Concepts Covered

1. **Data Modeling:** ER diagrams, entity relationships, cardinality
2. **Normalization:** 1NF, 2NF, 3NF decomposition, removing redundancy
3. **Constraints:** PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, DEFAULT
4. **SQL:** SELECT, JOIN, GROUP BY, aggregate functions, subqueries
5. **Advanced Features:** Views, Stored Procedures, Triggers
6. **Performance:** Indexing, query optimization, execution plans
7. **Concurrency:** Locking, isolation levels, transaction management
8. **Security:** RBAC, row-level security, encryption
9. **Backup & Recovery:** Strategies, point-in-time recovery
10. **Real-World Issues:** Handling crashes, concurrent updates, data consistency

---

## Study Tips

1. **Practice SQL:** Write queries for all scenarios
2. **Understand Relationships:** Draw ER diagrams
3. **Normalization:** Practice decomposing unnormalized tables
4. **Optimization:** Analyze query execution plans
5. **Security:** Think about data access control
6. **Backup:** Design recovery strategies

---

**End of Document**

*EduTrack Pro - DBMS Course Question Bank*
*For educational purposes only*
