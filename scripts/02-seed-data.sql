-- Insert sample admin user
INSERT INTO users (email, password, name, role, phone, address) VALUES
('admin@hostel.com', 'admin123', 'Admin User', 'admin', '9876543210', 'Hostel Office');

-- Insert sample courses
INSERT INTO courses (course_name, course_code, description, duration) VALUES
('Bachelor of Technology', 'B.TECH', 'Engineering Degree Program', 48),
('Bachelor of Science', 'B.SC', 'Science Degree Program', 36),
('Bachelor of Commerce', 'B.COM', 'Commerce Degree Program', 36),
('Master of Technology', 'M.TECH', 'Advanced Engineering Program', 24);

-- Insert sample rooms
INSERT INTO rooms (room_number, capacity, seater_type, monthly_fees, status) VALUES
('101', 1, 'single', 5000, 'available'),
('102', 2, 'double', 8000, 'available'),
('103', 3, 'triple', 10000, 'available'),
('104', 4, 'quad', 12000, 'available'),
('201', 1, 'single', 5000, 'available'),
('202', 2, 'double', 8000, 'full'),
('203', 3, 'triple', 10000, 'available'),
('204', 4, 'quad', 12000, 'available');

-- Insert sample student users
INSERT INTO users (email, password, name, role, phone, address) VALUES
('student1@hostel.com', 'student123', 'John Doe', 'student', '9876543211', 'City A'),
('student2@hostel.com', 'student123', 'Jane Smith', 'student', '9876543212', 'City B'),
('student3@hostel.com', 'student123', 'Mike Johnson', 'student', '9876543213', 'City C');
