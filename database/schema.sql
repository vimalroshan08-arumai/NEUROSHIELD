CREATE DATABASE IF NOT EXISTS neuroshield;

USE neuroshield;


-- ==========================================
-- USERS
-- ==========================================

CREATE TABLE users (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(150) NOT NULL UNIQUE,

    password_hash VARCHAR(255) NOT NULL,

    role ENUM(
        'admin',
        'analyst',
        'user'
    ) DEFAULT 'user',

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- DEVICES
-- ==========================================

CREATE TABLE devices (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT,

    device_name VARCHAR(150),

    ip_address VARCHAR(45),

    mac_address VARCHAR(50),

    operating_system VARCHAR(100),

    location VARCHAR(150),

    trust_score DECIMAL(5,2)
        DEFAULT 50,

    status ENUM(
        'online',
        'offline',
        'blocked'
    ) DEFAULT 'online',

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (
        user_id
    )
    REFERENCES users(id)
    ON DELETE SET NULL
);


-- ==========================================
-- THREATS
-- ==========================================

CREATE TABLE threats (

    id INT AUTO_INCREMENT PRIMARY KEY,

    device_id INT,

    source_ip VARCHAR(45),

    destination_ip VARCHAR(45),

    threat_type VARCHAR(100),

    current_stage VARCHAR(100),

    predicted_stage VARCHAR(100),

    threat_score DECIMAL(5,2),

    severity ENUM(
        'low',
        'medium',
        'high',
        'critical'
    ),

    status ENUM(
        'detected',
        'investigating',
        'contained',
        'resolved'
    ) DEFAULT 'detected',

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (
        device_id
    )
    REFERENCES devices(id)
    ON DELETE SET NULL
);


-- ==========================================
-- FIREWALL RULES
-- ==========================================

CREATE TABLE firewall_rules (

    id INT AUTO_INCREMENT PRIMARY KEY,

    rule_name VARCHAR(150),

    source_ip VARCHAR(45),

    destination_ip VARCHAR(45),

    port VARCHAR(20),

    protocol VARCHAR(20),

    action ENUM(
        'allow',
        'deny',
        'monitor'
    ),

    priority INT DEFAULT 100,

    enabled BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- TRUST EVALUATIONS
-- ==========================================

CREATE TABLE trust_evaluations (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT,

    device_id INT,

    identity_verified BOOLEAN,

    device_trusted BOOLEAN,

    context_risk VARCHAR(50),

    threat_score DECIMAL(5,2),

    trust_score DECIMAL(5,2),

    decision ENUM(
        'ALLOW',
        'MONITOR',
        'DENY'
    ),

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- INCIDENTS
-- ==========================================

CREATE TABLE incidents (

    id INT AUTO_INCREMENT PRIMARY KEY,

    threat_id INT,

    device_id INT,

    title VARCHAR(200),

    description TEXT,

    severity VARCHAR(30),

    automated_response VARCHAR(100),

    status ENUM(
        'open',
        'investigating',
        'contained',
        'resolved'
    ) DEFAULT 'open',

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (
        threat_id
    )
    REFERENCES threats(id)
    ON DELETE SET NULL,

    FOREIGN KEY (
        device_id
    )
    REFERENCES devices(id)
    ON DELETE SET NULL
);


-- ==========================================
-- SECURITY EVENTS
-- ==========================================

CREATE TABLE security_events (

    id INT AUTO_INCREMENT PRIMARY KEY,

    device_id INT,

    event_type VARCHAR(100),

    source_ip VARCHAR(45),

    destination_ip VARCHAR(45),

    failed_logins INT DEFAULT 0,

    traffic_volume DECIMAL(12,2),

    connection_count INT,

    packet_rate DECIMAL(10,2),

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);