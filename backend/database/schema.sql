CREATE DATABASE student_analytics;

USE student_analytics;

-- Students table
CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(15),
    department_name VARCHAR(100),
    performance_score DECIMAL(5,2),
    progress_status VARCHAR(50),
    active_status BOOLEAN,
    completed_courses INT,
    skills TEXT
);

-- Departments table
CREATE TABLE departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(100)
);

-- Skills table
CREATE TABLE skills (
    id INT PRIMARY KEY AUTO_INCREMENT,
    skill_name VARCHAR(100)
);

-- Sample data
INSERT INTO students VALUES
INSERT INTO students VALUES
(1,'Aarav Sharma','aarav@gmail.com','9876543210','Computer Science',88.50,'Completed',1,5,'React, Node.js'),
(2,'Priya Reddy','priya@gmail.com','9876543211','Information Technology',91.20,'Completed',1,6,'Java, SQL'),
(3,'Rahul Kumar','rahul@gmail.com','9876543212','Electronics',76.80,'In Progress',1,3,'Python, ML'),
(4,'Sneha Patel','sneha@gmail.com','9876543213','Computer Science',85.00,'Completed',1,4,'React, MongoDB'),
(5,'Vikram Singh','vikram@gmail.com','9876543214','Artificial Intelligence',79.60,'In Progress',1,3,'TensorFlow, Python'),
(6,'Ananya Rao','ananya@gmail.com','9876543215','Data Science',94.50,'Completed',1,6,'Power BI, SQL'),
(7,'Rohan Gupta','rohan@gmail.com','9876543216','Information Technology',81.30,'In Progress',1,4,'Node.js, Express.js'),
(8,'Divya Nair','divya@gmail.com','9876543217','Artificial Intelligence',90.10,'Completed',1,5,'JavaScript, React'),
(9,'Kiran Verma','kiran@gmail.com','9876543218','Electronics',72.40,'In Progress',1,3,'C++, SQL'),
(10,'Meera Joshi','meera@gmail.com','9876543219','Data Science',96.00,'Completed',1,7,'Python, Data Analysis');