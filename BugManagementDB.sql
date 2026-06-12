CREATE DATABASE IF NOT EXISTS BugManagementDB;
USE BugManagementDB;

CREATE TABLE IF NOT EXISTS Bugs (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(200) NOT NULL,
    Description TEXT NOT NULL,
    Status VARCHAR(50) NOT NULL,
    CreatedDate DATETIME NOT NULL,
    UpdatedDate DATETIME NOT NULL
);

-- Seed data (optional)
INSERT INTO Bugs (Title, Description, Status, CreatedDate, UpdatedDate) VALUES
('Initial Bug', 'This is a sample bug for testing.', 'Open', NOW(), NOW()),
('UI Glitch', 'The dashboard sidebar is overlapping.', 'WorkInProgress', NOW(), NOW());
