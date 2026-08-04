-- ============================================================
-- Migration: delivery address + order tracking support
-- Run this against your REAL, already-running e_commerce database
-- (the one described in schema.sql's warning comment).
--
--   mysql -u root -p e_commerce < migrations/001_orders_address_tracking.sql
--
-- Requires MySQL 8.0.29+ / MariaDB 10.5+ for "ADD COLUMN IF NOT EXISTS".
-- If your server is older, remove the "IF NOT EXISTS" keywords and run
-- this once only (re-running will then error on duplicate columns).
-- ============================================================

USE e_commerce;

-- 1. Extra columns on `orders`: who placed it, and the delivery address
--    (name, house number, area, place, city, mobile number, pincode).
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS user_id         INT           NULL AFTER order_ref,
  ADD COLUMN IF NOT EXISTS recipient_name  VARCHAR(150)  NULL AFTER coupon_code,
  ADD COLUMN IF NOT EXISTS mobile_number   VARCHAR(20)   NULL AFTER recipient_name,
  ADD COLUMN IF NOT EXISTS house_no        VARCHAR(100)  NULL AFTER mobile_number,
  ADD COLUMN IF NOT EXISTS area            VARCHAR(150)  NULL AFTER house_no,
  ADD COLUMN IF NOT EXISTS place           VARCHAR(150)  NULL AFTER area,
  ADD COLUMN IF NOT EXISTS city            VARCHAR(100)  NULL AFTER place,
  ADD COLUMN IF NOT EXISTS pincode         VARCHAR(10)   NULL AFTER city,
  ADD COLUMN IF NOT EXISTS payment_id      VARCHAR(100)  NULL AFTER pincode,
  ADD COLUMN IF NOT EXISTS updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- 2. Widen the status enum so tracking has finer-grained steps.
ALTER TABLE orders
  MODIFY COLUMN status ENUM('pending','confirmed','processing','shipped','out_for_delivery','delivered','cancelled')
  DEFAULT 'confirmed';

-- 3. Index to make "my orders" lookups fast.
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);

-- 4. Tracking timeline events for each order (one row per status change).
CREATE TABLE IF NOT EXISTS order_tracking_events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  status VARCHAR(40) NOT NULL,
  note VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Optional: uncomment if your `users` table's primary key is exactly
-- `user_id` (matches what AuthController/server.js already assumes).
-- ALTER TABLE orders
--   ADD CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(user_id);
