-- Run against the database selected by your MySQL connection.
-- Existing tables and data are preserved. Check DESCRIBE against this schema.
CREATE TABLE IF NOT EXISTS shelters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    region VARCHAR(100) NOT NULL,
    contactPhone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS animals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    age INT NOT NULL,
    activityLevel VARCHAR(50) NOT NULL,
    environment VARCHAR(100) NOT NULL,
    shelter VARCHAR(100) NOT NULL,
    costEstimate VARCHAR(30) NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
