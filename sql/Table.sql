
CREATE DATABASE IF NOT EXISTS pawmatch
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE pawmatch;

CREATE TABLE IF NOT EXISTS shelters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    region VARCHAR(100) NOT NULL,
    contactPhone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS animals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    age INT NOT NULL,
    activityLevel VARCHAR(50) NOT NULL,
    environment VARCHAR(100) NOT NULL,
    shelter VARCHAR(100) NOT NULL,
    costEstimate VARCHAR(30) NOT NULL
);


INSERT INTO shelters
(id, name, region, contactPhone, email)
VALUES
(101, 'כפות קרובות', 'אזור המרכז',
 '050-1111111', 'contact@karov.org'),

(102, 'שביל לחיים', 'שפלה',
 '050-2222222', 'info@shvil.org');



INSERT INTO animals
(id, name, type, age, activityLevel,
 environment, shelter, costEstimate)
VALUES
(1, 'לונה', 'חתולה', 3, 'נמוכה',
 'מתאימה לדירה', 'כפות קרובות', '250-500'),

(2, 'טופי', 'כלב', 4, 'בינונית',
 'שביל לחיים', 'שביל לחיים', '350-650'),

(3, 'נורי', 'חתול', 1, 'גבוהה',
 'מתאים לדירה', 'כפות קרובות', '250-500'),

(4, 'מיקה', 'כלבה', 2, 'גבוהה',
 'שפלה', 'שביל לחיים', '450-800');


SHOW TABLES;

DESCRIBE shelters;
DESCRIBE animals;

SELECT * FROM shelters;
SELECT * FROM animals;

SELECT COUNT(*) AS totalShelters FROM shelters;
SELECT COUNT(*) AS totalAnimals FROM animals;
