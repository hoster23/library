-- ========================================================
-- DATABASE INITIALIZATION
-- ========================================================
DROP DATABASE IF EXISTS library_db;
CREATE DATABASE library_db;
USE library_db;

-- ========================================================
-- 1. CATEGORIES TABLE
-- ========================================================
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================================
-- 2. BOOKS TABLE
-- ========================================================
CREATE TABLE books (
    book_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    publisher VARCHAR(255) DEFAULT NULL,
    publication_year INT DEFAULT NULL,
    isbn VARCHAR(50) DEFAULT NULL UNIQUE,
    category_id INT DEFAULT NULL,
    total_copies INT NOT NULL DEFAULT 1,
    available_copies INT NOT NULL DEFAULT 1,
    CONSTRAINT chk_copies CHECK (available_copies <= total_copies AND available_copies >= 0),
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================================
-- 3. MEMBERS TABLE
-- ========================================================
CREATE TABLE members (
    member_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT DEFAULT NULL,
    phone_number VARCHAR(20) DEFAULT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    membership_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    membership_type ENUM('Regular', 'Premium') NOT NULL DEFAULT 'Regular'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================================
-- 4. STAFF TABLE
-- ========================================================
CREATE TABLE staff (
    staff_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(100) DEFAULT NULL,
    department VARCHAR(100) DEFAULT NULL,
    phone_number VARCHAR(20) DEFAULT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================================
-- 5. BORROWINGS (TRANSACTIONS) TABLE
-- ========================================================
CREATE TABLE borrowings (
    borrowing_id INT AUTO_INCREMENT PRIMARY KEY,
    member_id INT NOT NULL,
    book_id INT NOT NULL,
    borrow_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    due_date DATE NOT NULL,
    return_date DATE DEFAULT NULL,
    fine_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ========================================================
-- SAMPLE DATA SEEDING (CRITICAL FOR LIVE TESTING)
-- ========================================================

-- Seeding Categories
INSERT INTO categories (category_name) VALUES 
('Fiction'), 
('Science & Technology'), 
('History'), 
('Biography'),
('Business & Economics');

-- Seeding Books
INSERT INTO books (title, author, publisher, publication_year, isbn, category_id, total_copies, available_copies) VALUES 
('The Great Gatsby', 'F. Scott Fitzgerald', 'Scribner', 1925, '9780743273565', 1, 5, 4),
('Introduction to Algorithms', 'Thomas H. Cormen', 'MIT Press', 2009, '9780262033848', 2, 3, 3),
('Sapiens: A Brief History of Humankind', 'Yuval Noah Harari', 'Harper', 2011, '9780062316097', 3, 4, 4),
('Clean Code', 'Robert C. Martin', 'Prentice Hall', 2008, '9780132350884', 2, 2, 2);

-- Seeding Members
INSERT INTO members (name, address, phone_number, email, membership_type) VALUES 
('Kevine Uwase', 'Nyarugenge, Kigali', '+250788123456', 'kevine@gmail.com', 'Premium'),
('Patrick Nshuti', 'Kicukiro, Kigali', '+250788654321', 'patrick@gmail.com', 'Regular'),
('Divine Mutoni', 'Gasabo, Kigali', '+250783111222', 'divine@gmail.com', 'Regular');

-- Seeding Staff (Perfect for your Thunder Client verification endpoint)
INSERT INTO staff (name, position, department, phone_number, email) VALUES 
('Tumukunde Ange', 'Head Librarian', 'Administration', '+250788000111', 'ange@library.gov'),
('Jean Luc', 'Archivist Specialist', 'Records', '+250788222333', 'luc@library.gov');

-- Seeding an Active Transaction (Book out on loan)
-- (This links Member 1 to Book 1; sets due date to 14 days from today)
INSERT INTO borrowings (member_id, book_id, borrow_date, due_date, return_date, fine_amount) VALUES 
(1, 1, CURRENT_DATE, DATE_ADD(CURRENT_DATE, INTERVAL 14 DAY), NULL, 0.00);