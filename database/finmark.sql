CREATE DATABASE finmark;

USE finmark;

CREATE TABLE users (

    id INT AUTO_INCREMENT PRIMARY KEY,

    fullname VARCHAR(100),

    email VARCHAR(100) UNIQUE,

    password VARCHAR(100),

    role VARCHAR(50)

);

INSERT INTO users(fullname,email,password,role)

VALUES

('Antonio Reyes','ceo@finmark.com','CEO123','CEO'),
('Maria Santos','finance@finmark.com','FIN123','Finance'),
('John Cruz','marketing@finmark.com','MKT123','Marketing'),
('James Lopez','analytics@finmark.com','DATA123','Data Analyst'),
('Joshua Ramos','it@finmark.com','IT123','IT Administrator'),
('Juan Dela Cruz','employee@finmark.com','EMP123','Employee');