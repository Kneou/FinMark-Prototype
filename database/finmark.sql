CREATE DATABASE IF NOT EXISTS finmark;

USE finmark;


-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (

    user_id INT AUTO_INCREMENT PRIMARY KEY,

    fullname VARCHAR(100),

    email VARCHAR(100) UNIQUE,

    password VARCHAR(100),

    role VARCHAR(50),

    mfa_code VARCHAR(10)

);



-- INSERT SAMPLE USERS

INSERT INTO users
(fullname,email,password,role,mfa_code)

VALUES

('Antonio CEO',
'ceo@finmark.com',
'CEO123',
'CEO',
'111111'),


('Finance Manager',
'finance@finmark.com',
'FIN123',
'Finance',
'222222'),


('IT Administrator',
'it@finmark.com',
'IT123',
'IT Administrator',
'555555'),


('Data Analyst',
'analytics@finmark.com',
'DATA123',
'Data Analyst',
'444444'),

('Marketing Manager',
'marketing@finmark.com',
'MKT123',
'Marketing',
'333333'),

('Employee User',
'employee@finmark.com',
'EMP123',
'Employee',
'666666');





-- CEO DATA TABLE

CREATE TABLE IF NOT EXISTS company_metrics(

id INT AUTO_INCREMENT PRIMARY KEY,

revenue DECIMAL(12,2),

active_clients INT,

orders_today INT,

system_uptime DECIMAL(5,2)

);



INSERT INTO company_metrics

(revenue,active_clients,orders_today,system_uptime)

VALUES

(18500000,347,2865,99.8);



-- NOTIFICATION TABLE

CREATE TABLE IF NOT EXISTS notifications(

id INT AUTO_INCREMENT PRIMARY KEY,

message VARCHAR(255),

status VARCHAR(50)

);



INSERT INTO notifications(message,status)

VALUES

('Revenue increased by 12% this month','Success'),

('Database server reached 85% usage','Warning'),

('Security audit completed successfully','Success');


-- ORDERS TABLE

CREATE TABLE IF NOT EXISTS orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    order_total DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE RESTRICT
);


INSERT INTO orders (user_id, order_total, status)
VALUES
    (6, 199.99, 'completed'),
    (2, 1290.00, 'pending');


-- SERVICE PACKAGES TABLE

CREATE TABLE IF NOT EXISTS service_packages (
    package_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    service_type VARCHAR(100) NOT NULL,
    industry VARCHAR(100) NOT NULL,
    description TEXT,
    key_features TEXT,
    price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    duration VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- TRANSACTIONS TABLE

CREATE TABLE IF NOT EXISTS transactions (
    transaction_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    method VARCHAR(50) DEFAULT 'card',
    status VARCHAR(50) DEFAULT 'processed',
    processed_at TIMESTAMP NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
);

INSERT INTO transactions (order_id, amount, method, status, processed_at)
VALUES
    (1, 199.99, 'card', 'processed', NOW()),
    (2, 1290.00, 'bank_transfer', 'pending', NULL);