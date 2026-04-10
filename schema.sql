-- ═══════════════════════════════════════════════════════════════════════
-- CulinaryConnect Database Schema
-- Run ONCE before starting the backend for the first time
-- ═══════════════════════════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS culinaryconnect
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE culinaryconnect;

-- ─── Users ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  username     VARCHAR(50)  UNIQUE NOT NULL,
  email        VARCHAR(100) UNIQUE NOT NULL,
  password     VARCHAR(255) NOT NULL,
  role         ENUM('FOODIE','CHEF','ADMIN') NOT NULL DEFAULT 'FOODIE',
  bio          VARCHAR(500),
  avatar_url   VARCHAR(1000),
  total_likes  INT NOT NULL DEFAULT 0,
  recipe_count INT NOT NULL DEFAULT 0
);

-- ─── Recipes ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS recipes (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(200) NOT NULL,
  description TEXT,
  ingredients TEXT NOT NULL,
  steps       TEXT NOT NULL,
  cuisine     VARCHAR(50),
  difficulty  ENUM('EASY','MEDIUM','HARD') DEFAULT 'EASY',
  cook_time   INT,
  image_url   VARCHAR(1000),
  like_count  INT NOT NULL DEFAULT 0,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  chef_id     BIGINT NOT NULL,
  FOREIGN KEY (chef_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ─── Likes ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS likes (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT NOT NULL,
  recipe_id  BIGINT NOT NULL,
  UNIQUE KEY uq_like (user_id, recipe_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);

-- ─── Bookmarks ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookmarks (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT NOT NULL,
  recipe_id  BIGINT NOT NULL,
  UNIQUE KEY uq_bookmark (user_id, recipe_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);

-- ─── NOTE ─────────────────────────────────────────────────────────────
-- Seed users are created automatically by Spring Boot on first startup.
-- The app uses BCrypt to encode passwords so they are GUARANTEED correct.
-- No manual password hashing needed!
--
-- After running the backend, these accounts will be ready:
--   Admin  → admin@culinaryconnect.com  / admin123
--   Chef   → mario@culinaryconnect.com  / chef123
--   Foodie → foodie@culinaryconnect.com / foodie123

SELECT '✅ CulinaryConnect schema ready! Start the backend to create seed users.' AS status;
