-- 1. 新闻表
DROP TABLE IF EXISTS news;
CREATE TABLE news (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    publish_date VARCHAR(20),
    title VARCHAR(255),
    description TEXT,
    img_url VARCHAR(255)
);

-- 2. 团队表
DROP TABLE IF EXISTS team;
CREATE TABLE team (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    display_id VARCHAR(10),
    name VARCHAR(100),
    role VARCHAR(100),
    img_url VARCHAR(255),
    description TEXT
);

-- 3. 职位表
DROP TABLE IF EXISTS job;
CREATE TABLE job (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    location VARCHAR(100),
    type VARCHAR(50),
    description TEXT,
    apply_url VARCHAR(255)
);