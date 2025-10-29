# Hostel Management System - Database Setup Guide

## Prerequisites
- MySQL Server installed and running
- Node.js and npm installed
- Next.js project set up

## Database Setup Instructions

### Step 1: Create Database
\`\`\`bash
mysql -u root -p
CREATE DATABASE hostel_management;
USE hostel_management;
\`\`\`

### Step 2: Run SQL Scripts
Execute the SQL scripts in order:

\`\`\`bash
mysql -u root -p hostel_management < scripts/01-create-tables.sql
mysql -u root -p hostel_management < scripts/02-seed-data.sql
\`\`\`

### Step 3: Install MySQL Package
\`\`\`bash
npm install mysql2
\`\`\`

### Step 4: Create Database Connection File
Create `lib/db.ts`:

\`\`\`typescript
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hostel_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
\`\`\`

### Step 5: Add Environment Variables
Create `.env.local`:

\`\`\`
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hostel_management
\`\`\`

### Step 6: Update API Routes
Replace mock data in API routes with actual database queries:

\`\`\`typescript
import pool from '@/lib/db';

export async function GET() {
  const connection = await pool.getConnection();
  const [rows] = await connection.query('SELECT * FROM courses');
  connection.release();
  return NextResponse.json({ success: true, data: rows });
}
\`\`\`

## Database Schema Overview

### Tables
- **users** - Admin and student accounts
- **courses** - Course information
- **rooms** - Hostel room details
- **student_registrations** - Student room bookings
- **complaints** - Student complaints
- **feedback** - Student feedback
- **access_logs** - Login history

## Demo Credentials
- **Admin**: admin@hostel.com / admin123
- **Student**: student@hostel.com / student123

## Backup Database
\`\`\`bash
mysqldump -u root -p hostel_management > backup.sql
\`\`\`

## Restore Database
\`\`\`bash
mysql -u root -p hostel_management < backup.sql
