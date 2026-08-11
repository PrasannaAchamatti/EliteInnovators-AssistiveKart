-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: e_commerce
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `addresses`
--

DROP TABLE IF EXISTS `addresses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `addresses` (
  `address_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `address_line1` varchar(255) NOT NULL,
  `address_line2` varchar(255) DEFAULT NULL,
  `city` varchar(100) NOT NULL,
  `state` varchar(100) NOT NULL,
  `postal_code` varchar(20) NOT NULL,
  `country` varchar(100) NOT NULL DEFAULT 'India',
  `address_type` enum('HOME','WORK','OTHER') NOT NULL DEFAULT 'HOME',
  `is_default` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`address_id`),
  KEY `fk_address_user` (`user_id`),
  CONSTRAINT `fk_address_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `addresses`
--

LOCK TABLES `addresses` WRITE;
/*!40000 ALTER TABLE `addresses` DISABLE KEYS */;
INSERT INTO `addresses` VALUES (1,5,'Test User','9876543210','123 Main St',NULL,'Bengaluru','Karnataka','560001','India','HOME',1,'2026-07-31 05:34:44','2026-07-31 05:34:44'),(2,6,'Test User','9876543210','123 Main St',NULL,'Bengaluru','Karnataka','560001','India','HOME',1,'2026-07-31 06:57:48','2026-07-31 06:57:48'),(3,9,'Pay User','9999999999','456 Pay St',NULL,'Delhi','Delhi','110001','India','HOME',1,'2026-07-31 07:02:24','2026-07-31 07:02:24'),(4,10,'Pay User','9999999999','456 Pay St',NULL,'Delhi','Delhi','110001','India','HOME',1,'2026-07-31 07:02:45','2026-07-31 07:02:45'),(5,11,'Pay User','9999999999','456 Pay St',NULL,'Delhi','Delhi','110001','India','HOME',1,'2026-07-31 07:03:14','2026-07-31 07:03:14');
/*!40000 ALTER TABLE `addresses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cart_items`
--

DROP TABLE IF EXISTS `cart_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id_idx_idx` (`user_id`),
  KEY `product_id_idx` (`product_id`),
  CONSTRAINT `fk_cart_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`),
  CONSTRAINT `user_id_idx` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart_items`
--

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
INSERT INTO `cart_items` VALUES (3,7,101,1);
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `category_id` int NOT NULL AUTO_INCREMENT,
  `category_name` varchar(255) NOT NULL,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `category_name_UNIQUE` (`category_name`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (6,'Bathroom Safty'),(7,'Bedroom And Patient Care'),(9,'Cushions And Comforts'),(5,'Daily Living Aids'),(8,'Exercise And Rehabilitation'),(3,'Hearing Assistance'),(11,'Kids Assistive Products'),(12,'Medical Supplies'),(1,'Mobility Aids'),(2,'Prosthetics And Orthotics'),(10,'Smart Assistive Devices'),(13,'Test Category'),(4,'Vision Assistance');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `coupon_usages`
--

DROP TABLE IF EXISTS `coupon_usages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `coupon_usages` (
  `usage_id` int NOT NULL AUTO_INCREMENT,
  `coupon_id` int NOT NULL,
  `user_id` int NOT NULL,
  `order_id` varchar(255) DEFAULT NULL,
  `used_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`usage_id`),
  KEY `fk_usage_coupon` (`coupon_id`),
  KEY `fk_usage_user` (`user_id`),
  CONSTRAINT `fk_usage_coupon` FOREIGN KEY (`coupon_id`) REFERENCES `coupons` (`coupon_id`),
  CONSTRAINT `fk_usage_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `coupon_usages`
--

LOCK TABLES `coupon_usages` WRITE;
/*!40000 ALTER TABLE `coupon_usages` DISABLE KEYS */;
/*!40000 ALTER TABLE `coupon_usages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `coupons`
--

DROP TABLE IF EXISTS `coupons`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `coupons` (
  `coupon_id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(50) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `discount_type` enum('PERCENT','FIXED') NOT NULL DEFAULT 'PERCENT',
  `discount_value` decimal(10,2) NOT NULL,
  `min_order_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `max_discount` decimal(10,2) DEFAULT NULL,
  `valid_from` timestamp NULL DEFAULT NULL,
  `valid_until` timestamp NULL DEFAULT NULL,
  `usage_limit` int DEFAULT NULL,
  `used_count` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`coupon_id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `coupons`
--

LOCK TABLES `coupons` WRITE;
/*!40000 ALTER TABLE `coupons` DISABLE KEYS */;
INSERT INTO `coupons` VALUES (1,'WELCOME10','10% off on your first order','PERCENT',10.00,500.00,500.00,'2019-12-31 18:30:00','2027-07-31 04:56:13',1000,0,1,'2026-07-31 04:56:13','2026-07-31 07:01:13'),(2,'SAVE500','Flat Rs. 500 off on orders above Rs. 5000','FIXED',500.00,5000.00,500.00,'2019-12-31 18:30:00','2027-07-31 04:56:13',500,0,1,'2026-07-31 04:56:13','2026-07-31 07:01:13'),(3,'ASSISTKART','Rs. 200 off on orders above Rs. 2000','FIXED',200.00,2000.00,200.00,'2019-12-31 18:30:00','2027-07-31 04:56:13',1000,0,1,'2026-07-31 04:56:13','2026-07-31 07:01:13'),(4,'TEST20','Test 20% off','PERCENT',20.00,1000.00,500.00,NULL,NULL,100,0,1,'2026-07-31 07:03:30','2026-07-31 07:03:30');
/*!40000 ALTER TABLE `coupons` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jwt_tokens`
--

DROP TABLE IF EXISTS `jwt_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jwt_tokens` (
  `token_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NOT NULL,
  PRIMARY KEY (`token_id`),
  KEY `user_id_idx` (`user_id`),
  CONSTRAINT `user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jwt_tokens`
--

LOCK TABLES `jwt_tokens` WRITE;
/*!40000 ALTER TABLE `jwt_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `jwt_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `notification_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text,
  `type` varchar(50) NOT NULL DEFAULT 'INFO',
  `is_read` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`notification_id`),
  KEY `fk_notification_user` (`user_id`),
  CONSTRAINT `fk_notification_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES (1,5,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 05:34:43'),(2,5,'Order Placed','Your order AK-20260731110444-AB1C5E has been placed successfully.','ORDER',0,'2026-07-31 05:34:44'),(3,6,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 06:57:47'),(4,6,'Order Placed','Your order AK-20260731122748-79F651 has been placed successfully.','ORDER',0,'2026-07-31 06:57:48'),(5,7,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 06:58:42'),(6,8,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 07:02:02'),(7,9,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 07:02:24'),(8,10,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 07:02:45'),(9,11,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 07:03:13'),(10,11,'Order Placed','Your order AK-20260731123314-FC480B has been placed successfully.','ORDER',0,'2026-07-31 07:03:14'),(11,11,'Payment Successful','Your payment for order AK-20260731123314-FC480B was successful.','PAYMENT',0,'2026-07-31 07:03:14'),(12,12,'Welcome to AssistiveKart','Your account has been created. Please verify your email to continue.','INFO',0,'2026-07-31 15:40:33');
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_details`
--

DROP TABLE IF EXISTS `order_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_details` (
  `order_id` varchar(255) NOT NULL,
  `user_id` int NOT NULL,
  `subtotal` decimal(10,2) NOT NULL DEFAULT '0.00',
  `discount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `shipping` decimal(10,2) NOT NULL DEFAULT '0.00',
  `tax` decimal(10,2) NOT NULL DEFAULT '0.00',
  `total` decimal(10,2) NOT NULL DEFAULT '0.00',
  `coupon_code` varchar(50) DEFAULT NULL,
  `delivery_slot` varchar(255) DEFAULT NULL,
  `payment_method` varchar(50) NOT NULL,
  `payment_status` varchar(50) NOT NULL DEFAULT 'PENDING',
  `razorpay_order_id` varchar(255) DEFAULT NULL,
  `razorpay_payment_id` varchar(255) DEFAULT NULL,
  `shipping_address_id` int DEFAULT NULL,
  `shipping_address_snapshot` text,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `tracking_status` varchar(50) NOT NULL DEFAULT 'PLACED',
  `is_cancelled` tinyint(1) NOT NULL DEFAULT '0',
  `cancel_reason` varchar(255) DEFAULT NULL,
  `cancelled_at` timestamp NULL DEFAULT NULL,
  `return_reason` varchar(255) DEFAULT NULL,
  `exchange_reason` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  KEY `fk_order_details_user` (`user_id`),
  CONSTRAINT `fk_order_details_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_details`
--

LOCK TABLES `order_details` WRITE;
/*!40000 ALTER TABLE `order_details` DISABLE KEYS */;
INSERT INTO `order_details` VALUES ('AK-20260731110444-AB1C5E',5,19998.00,0.00,0.00,0.00,19998.00,NULL,'Morning (9 AM - 12 PM)','COD','PENDING',NULL,NULL,1,'Test User, 9876543210, 123 Main St, Bengaluru, Karnataka - 560001, India','2026-07-31 05:34:44','2026-07-31 05:34:44','PLACED',0,NULL,NULL,NULL,NULL),('AK-20260731122748-79F651',6,19998.00,0.00,0.00,0.00,19998.00,NULL,'Morning (9 AM - 12 PM)','COD','PENDING',NULL,NULL,2,'Test User, 9876543210, 123 Main St, Bengaluru, Karnataka - 560001, India','2026-07-31 06:57:48','2026-07-31 06:57:48','PLACED',0,NULL,NULL,NULL,NULL),('AK-20260731123314-FC480B',11,9999.00,0.00,0.00,0.00,9999.00,NULL,'Evening','RAZORPAY','PAID','rzp_test_AK-20260731123314-FC480B','pay_test123',5,'Pay User, 9999999999, 456 Pay St, Delhi, Delhi - 110001, India','2026-07-31 07:03:14','2026-07-31 07:03:14','PLACED',0,NULL,NULL,NULL,NULL),('ORD-1785821767930-1',13,999.00,0.00,0.00,0.00,999.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TLZya8xZrPiQlL',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216422\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\"}','2026-08-04 05:36:08','2026-08-04 05:36:08','PLACED',0,NULL,NULL,NULL,NULL),('ORD-1785824618538-619',13,5999.00,0.00,0.00,0.00,5999.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TLakDCH3nDtFxI',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216422\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\"}','2026-08-04 06:23:38','2026-08-11 10:42:30','RETURN_REQUESTED',0,NULL,NULL,NULL,NULL),('ORD-1785859507369-882',13,8999.00,0.00,0.00,0.00,8999.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TLkgzsKsdUhJqw',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216422\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\"}','2026-08-04 16:05:07','2026-08-11 10:44:05','EXCHANGE_REQUESTED',0,NULL,NULL,NULL,NULL),('ORD-1786021722258-761',13,9999.00,0.00,0.00,0.00,9999.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TMUkmHzfgMj87h',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216422\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\"}','2026-08-06 13:08:42','2026-08-06 13:08:42','DELIVERED',0,NULL,NULL,NULL,NULL),('ORD-1786432875314-428',13,1799.00,0.00,0.00,0.00,1799.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TONVSTHoD3CnoM',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216422\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\"}','2026-08-11 07:21:15','2026-08-11 10:43:04','EXCHANGE_REQUESTED',0,NULL,NULL,NULL,NULL),('ORD-1786433542418-699',13,599.00,0.00,0.00,0.00,599.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TONh5xMeTbU4FR',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216422\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\"}','2026-08-11 07:32:22','2026-08-11 07:32:22','DELIVERED',0,NULL,NULL,NULL,NULL),('ORD-1786433754643-227',13,999.00,0.00,0.00,0.00,999.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TONkv7Nv7be379',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216422\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\",\"deliveryOtp\":\"2229\"}','2026-08-11 07:35:54','2026-08-11 10:36:33','RETURN_REQUESTED',0,NULL,NULL,NULL,NULL),('ORD-1786440800422-997',13,799.00,0.00,0.00,0.00,799.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_TOPkwJROlkw9HZ',NULL,'{\"name\":\"Pacchu\",\"mobile\":\"9686216420\",\"houseNo\":\"novel stay\",\"area\":\"btm \",\"place\":\"1st stage\",\"city\":\"bengaluru\",\"pincode\":\"500001\",\"deliveryOtp\":\"5969\"}','2026-08-11 09:33:20','2026-08-11 10:36:11','CANCELLED',0,NULL,NULL,NULL,NULL),('ORD-TEST-1785821283195',1,100.00,0.00,15.00,0.00,115.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_test',NULL,'{\"name\":\"Test User\",\"mobile\":\"9999999999\",\"houseNo\":\"1\",\"area\":\"Main\",\"place\":\"City\",\"city\":\"City\",\"pincode\":\"123456\"}','2026-08-04 05:28:03','2026-08-04 05:28:03','PLACED',0,NULL,NULL,NULL,NULL),('ORD-TEST-1785821342954',1,100.00,0.00,15.00,0.00,115.00,NULL,NULL,'Razorpay','SUCCESS',NULL,'pay_test',NULL,'{\"name\":\"Test User\",\"mobile\":\"9999999999\",\"houseNo\":\"1\",\"area\":\"Main\",\"place\":\"City\",\"city\":\"City\",\"pincode\":\"123456\"}','2026-08-04 05:29:03','2026-08-04 05:29:03','PLACED',0,NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `order_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` varchar(255) NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `price_per_unit` decimal(10,2) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id_idx` (`order_id`),
  KEY `product_id_idx` (`product_id`),
  KEY `fk_product_id_idx` (`product_id`),
  CONSTRAINT `fk_product_id` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`),
  CONSTRAINT `order_id` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,'AK-20260731110444-AB1C5E',101,2,9999.00,19998.00),(2,'AK-20260731122748-79F651',101,2,9999.00,19998.00),(3,'AK-20260731123314-FC480B',101,1,9999.00,9999.00),(5,'ORD-TEST-1785821342954',101,1,100.00,100.00),(6,'ORD-1785821767930-1',128,1,999.00,999.00),(7,'ORD-1785824618538-619',164,1,5999.00,5999.00),(8,'ORD-1785859507369-882',221,1,8999.00,8999.00),(9,'ORD-1786021722258-761',101,1,9999.00,9999.00),(10,'ORD-1786432875314-428',105,1,1799.00,1799.00),(11,'ORD-1786433542418-699',108,1,599.00,599.00),(12,'ORD-1786433754643-227',106,1,999.00,999.00),(13,'ORD-1786440800422-997',110,1,799.00,799.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `order_id` varchar(255) NOT NULL,
  `user_id` int NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `status` enum('PENDING','SUCCESS','FAILED') NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  KEY `fk_user_id_idx` (`user_id`),
  CONSTRAINT `fk_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES ('AK-20260731110444-AB1C5E',5,19998.00,'PENDING',NULL,NULL),('AK-20260731122748-79F651',6,19998.00,'SUCCESS',NULL,NULL),('AK-20260731123314-FC480B',11,9999.00,'SUCCESS',NULL,NULL),('ORD-1785821767930-1',13,999.00,'SUCCESS',NULL,NULL),('ORD-1785824618538-619',13,5999.00,'SUCCESS',NULL,NULL),('ORD-1785859507369-882',13,8999.00,'SUCCESS',NULL,NULL),('ORD-1786021722258-761',13,9999.00,'SUCCESS',NULL,NULL),('ORD-1786432875314-428',13,1799.00,'SUCCESS',NULL,NULL),('ORD-1786433542418-699',13,599.00,'SUCCESS',NULL,NULL),('ORD-1786433754643-227',13,999.00,'SUCCESS','2026-08-11 07:35:54',NULL),('ORD-1786440800422-997',13,799.00,'FAILED','2026-08-11 09:33:20',NULL),('ORD-TEST-1785821283195',1,115.00,'SUCCESS',NULL,NULL),('ORD-TEST-1785821342954',1,115.00,'SUCCESS',NULL,NULL);
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `otp_verifications`
--

DROP TABLE IF EXISTS `otp_verifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `otp_verifications` (
  `otp_id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `otp_code` varchar(6) NOT NULL,
  `purpose` varchar(50) NOT NULL,
  `is_used` tinyint(1) NOT NULL DEFAULT '0',
  `expires_at` timestamp NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`otp_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `otp_verifications`
--

LOCK TABLES `otp_verifications` WRITE;
/*!40000 ALTER TABLE `otp_verifications` DISABLE KEYS */;
INSERT INTO `otp_verifications` VALUES (1,'tu1785476083016@mail.com','083061','EMAIL_VERIFICATION',0,'2026-07-31 00:09:44','2026-07-31 05:34:43'),(2,'tu1785481066923@mail.com','311592','EMAIL_VERIFICATION',0,'2026-07-31 01:32:47','2026-07-31 06:57:47'),(3,'u1785481121723@mail.com','368330','EMAIL_VERIFICATION',0,'2026-07-31 01:33:42','2026-07-31 06:58:42'),(4,'r1785481322172@mail.com','564560','EMAIL_VERIFICATION',0,'2026-07-31 01:37:02','2026-07-31 07:02:02'),(5,'p1785481343856@mail.com','766969','EMAIL_VERIFICATION',0,'2026-07-31 01:37:24','2026-07-31 07:02:24'),(6,'p1785481365594@mail.com','848078','EMAIL_VERIFICATION',0,'2026-07-31 01:37:46','2026-07-31 07:02:45'),(7,'p1785481393693@mail.com','929944','EMAIL_VERIFICATION',0,'2026-07-31 01:38:14','2026-07-31 07:03:13'),(8,'pacchu0077@gmail.com','333636','EMAIL_VERIFICATION',0,'2026-07-31 10:15:33','2026-07-31 15:40:33');
/*!40000 ALTER TABLE `otp_verifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_details`
--

DROP TABLE IF EXISTS `product_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_details` (
  `product_id` int NOT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `mrp` decimal(10,2) DEFAULT NULL,
  `discount` decimal(5,2) NOT NULL DEFAULT '0.00',
  `rating` decimal(3,1) NOT NULL DEFAULT '0.0',
  `rating_count` int NOT NULL DEFAULT '0',
  `sales_count` int NOT NULL DEFAULT '0',
  `is_trending` tinyint(1) NOT NULL DEFAULT '0',
  `is_new` tinyint(1) NOT NULL DEFAULT '0',
  `is_bestseller` tinyint(1) NOT NULL DEFAULT '0',
  `warranty` varchar(255) DEFAULT NULL,
  `return_policy` varchar(255) DEFAULT NULL,
  `delivery_info` varchar(255) DEFAULT NULL,
  `keywords` text,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`product_id`),
  CONSTRAINT `fk_product_details` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_details`
--

LOCK TABLES `product_details` WRITE;
/*!40000 ALTER TABLE `product_details` DISABLE KEYS */;
INSERT INTO `product_details` VALUES (101,'VitalMotion',10598.94,6.00,4.6,106,101,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Lightweight Manual Wheelchair Manual Wheel Chairs Mobility Aids','2026-07-31 04:56:13'),(102,'AssistiveKart',106998.93,7.00,4.7,107,102,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Premium Electric Wheelchair Electric Wheel Chairs Mobility Aids','2026-07-31 04:56:13'),(103,'MediMobility',2698.92,8.00,4.8,108,103,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Folding Walker Walkers Mobility Aids','2026-07-31 04:56:13'),(104,'CareCraft',8718.91,9.00,4.9,109,104,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Rollator with Seat Rollators Mobility Aids','2026-07-31 04:56:13'),(105,'ComfortPlus',1888.95,5.00,3.5,110,105,0,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Crutches (Pair) Crutches Mobility Aids','2026-07-31 04:56:13'),(106,'SteadyStep',1058.94,6.00,3.6,111,106,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Walking Cane Walking Canes Mobility Aids','2026-07-31 04:56:13'),(107,'VitalMotion',128398.93,7.00,3.7,112,107,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','3-Wheel Mobility Scooter Mobility Scooters Mobility Aids','2026-07-31 04:56:13'),(108,'AssistiveKart',646.92,8.00,3.8,113,108,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Wheelchair Cup Holder Wheel Chair Accessories Mobility Aids','2026-07-31 04:56:13'),(109,'MediMobility',2723.91,9.00,3.9,114,109,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Anti-tip Wheels Wheel Chair Accessories Mobility Aids','2026-07-31 04:56:13'),(110,'CareCraft',838.95,5.00,4.0,115,110,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Wheelchair Side Bag Wheel Chair Accessories Mobility Aids','2026-07-31 04:56:13'),(111,'ComfortPlus',68900.00,6.00,4.1,116,111,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Below Knee Prosthetic Leg Artificial Legs Prosthetics And Orthotics','2026-07-31 04:56:13'),(112,'SteadyStep',13375.00,7.00,4.2,117,112,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Above Knee Prosthetic Leg Artificial Legs Prosthetics And Orthotics','2026-07-31 04:56:13'),(113,'VitalMotion',30240.00,8.00,4.3,118,113,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Prosthetic Foot Artificial Legs Prosthetics And Orthotics','2026-07-31 04:56:13'),(114,'AssistiveKart',92650.00,9.00,4.4,119,114,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Prosthetic Arm Artificial Arms Prosthetics And Orthotics','2026-07-31 04:56:13'),(115,'MediMobility',2623.95,5.00,4.5,120,115,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Hinged Knee Brace Knee Braces Prosthetics And Orthotics','2026-07-31 04:56:13'),(116,'CareCraft',952.94,6.00,4.6,121,116,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Ankle Support Brace Ankle Supports Prosthetics And Orthotics','2026-07-31 04:56:13'),(117,'ComfortPlus',1603.93,7.00,4.7,122,117,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Lumbar Back Support Belt Back Supports Prosthetics And Orthotics','2026-07-31 04:56:13'),(118,'SteadyStep',2158.92,8.00,4.8,123,118,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Neck Brace Neck Supports Prosthetics And Orthotics','2026-07-31 04:56:13'),(119,'VitalMotion',1415.91,9.00,4.9,124,119,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Orthopedic Shoe Insoles Orthopedic Insoles Prosthetics And Orthotics','2026-07-31 04:56:13'),(120,'AssistiveKart',26248.95,5.00,3.5,125,120,1,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Behind-the-Ear (BTE) Hearing Aid Hearing Aids Hearing Assistance','2026-07-31 04:56:13'),(121,'MediMobility',37098.94,6.00,3.6,126,121,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','In-the-Ear (ITE) Hearing Aid Hearing Aids Hearing Assistance','2026-07-31 04:56:13'),(122,'CareCraft',74898.93,7.00,3.7,127,122,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Premium Rechargeable Hearing Aid Rechargeable Hearing Aids Hearing Assistance','2026-07-31 04:56:13'),(123,'ComfortPlus',430.92,8.00,3.8,128,123,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Zinc-Air Hearing Aid Batteries (Pack of 6) Hearing Aid Batteries Hearing Assistance','2026-07-31 04:56:13'),(124,'SteadyStep',5448.91,9.00,3.9,129,124,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Digital Personal Sound Amplifier Amplifiers Hearing Assistance','2026-07-31 04:56:13'),(125,'VitalMotion',3673.95,5.00,4.0,130,125,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Voice Amplifier Speaker Amplifiers Hearing Assistance','2026-07-31 04:56:13'),(126,'AssistiveKart',634.94,6.00,4.1,131,126,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Silicone Reusable Ear Plugs Ear Protection Hearing Assistance','2026-07-31 04:56:13'),(127,'MediMobility',2138.93,7.00,4.2,132,127,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Noise Cancelling Safety Ear Muffs Ear Protection Hearing Assistance','2026-07-31 04:56:13'),(128,'CareCraft',1078.92,8.00,4.3,133,128,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foldable White Cane White Canes Vision Assistance','2026-07-31 04:56:13'),(129,'ComfortPlus',870.91,9.00,4.4,134,129,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','eginner Braille Learning Book Braille Books Vision Assistance','2026-07-31 04:56:13'),(130,'SteadyStep',2098.95,5.00,4.5,135,130,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Braille Mathematics Book Braille Books Vision Assistance','2026-07-31 04:56:13'),(131,'VitalMotion',634.94,6.00,4.6,136,131,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Standard Braille Slate & Stylus Braille Slates Vision Assistance','2026-07-31 04:56:13'),(132,'AssistiveKart',1603.93,7.00,4.7,137,132,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Aluminum Braille Writing Slate Braille Slates Vision Assistance','2026-07-31 04:56:13'),(133,'MediMobility',1078.92,8.00,4.8,138,133,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','LED Illuminated Magnifying Glass Magnifying Glasses Vision Assistance','2026-07-31 04:56:13'),(134,'CareCraft',761.91,9.00,4.9,139,134,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foldable Pocket Magnifier Magnifying Glasses Vision Assistance','2026-07-31 04:56:13'),(135,'ComfortPlus',10498.95,5.00,3.5,140,135,0,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Digital Electronic Magnifier Electronic Magnifiers Vision Assistance','2026-07-31 04:56:13'),(136,'SteadyStep',15898.94,6.00,3.6,141,136,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Portable Smart Magnifier Electronic Magnifiers Vision Assistance','2026-07-31 04:56:13'),(137,'VitalMotion',3743.93,7.00,3.7,142,137,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Talking Alarm Clock Watch Talking Watches Vision Assistance','2026-07-31 04:56:13'),(138,'AssistiveKart',7558.92,8.00,3.8,143,138,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Smart Voice Talking Watch Talking Watches Vision Assistance','2026-07-31 04:56:13'),(139,'MediMobility',761.91,9.00,3.9,144,139,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adaptive Curved Spoon Adaptive Spoons and Forks Daily Living Aids','2026-07-31 04:56:13'),(140,'CareCraft',1573.95,5.00,4.0,145,140,1,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Weighted Adaptive Spoon & Fork Set Adaptive Spoons and Forks Daily Living Aids','2026-07-31 04:56:13'),(141,'ComfortPlus',846.94,6.00,4.1,146,141,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Easy-Grip Insulated Cup Easy Grip Cups Daily Living Aids','2026-07-31 04:56:13'),(142,'SteadyStep',1068.93,7.00,4.2,147,142,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Anti-Spill Drinking Mug Easy Grip Cups Daily Living Aids','2026-07-31 04:56:13'),(143,'VitalMotion',538.92,8.00,4.3,148,143,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Ergonomic Button Hook Button Hooks Daily Living Aids','2026-07-31 04:56:13'),(144,'AssistiveKart',870.91,9.00,4.4,149,144,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Button Hook with Zipper Pull Button Hooks Daily Living Aids','2026-07-31 04:56:13'),(145,'MediMobility',733.95,5.00,4.5,150,145,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Stainless Steel Jar Opener Jar Openers Daily Living Aids','2026-07-31 04:56:13'),(146,'CareCraft',1058.94,6.00,4.6,151,146,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Multi-Grip Jar Opener Jar Openers Daily Living Aids','2026-07-31 04:56:13'),(147,'ComfortPlus',1389.93,7.00,4.7,152,147,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Reacher Grabber (32-inch) Reachers And Grabbers Daily Living Aids','2026-07-31 04:56:13'),(148,'SteadyStep',1618.92,8.00,4.8,153,148,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Heavy-Duty Reaching Aid Reachers And Grabbers Daily Living Aids','2026-07-31 04:56:13'),(149,'VitalMotion',979.91,9.00,4.9,154,149,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Sock Aid Dressing Tool Dressing Aids Daily Living Aids','2026-07-31 04:56:13'),(150,'AssistiveKart',2623.95,5.00,3.5,155,150,0,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Dressing Aid Kit Dressing Aids Daily Living Aids','2026-07-31 04:56:13'),(151,'MediMobility',6358.94,6.00,3.6,156,151,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Shower Chair with Backrest Shower Chairs Bathroom Safty','2026-07-31 04:56:13'),(152,'CareCraft',5348.93,7.00,3.7,157,152,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foldable Shower Chair Shower Chairs Bathroom Safty','2026-07-31 04:56:13'),(153,'ComfortPlus',3238.92,8.00,3.8,158,153,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Toilet Safety Rail Toilet Safety Rails Bathroom Safty','2026-07-31 04:56:13'),(154,'SteadyStep',5448.91,9.00,3.9,159,154,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Heavy-Duty Toilet Support Rail Toilet Safety Rails Bathroom Safty','2026-07-31 04:56:13'),(155,'VitalMotion',1573.95,5.00,4.0,160,155,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Textured Safety Grab Bar (24-inch) Grab Bars Bathroom Safty','2026-07-31 04:56:13'),(156,'AssistiveKart',1376.94,6.00,4.1,161,156,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Suction Grab Bar Grab Bars Bathroom Safty','2026-07-31 04:56:13'),(157,'MediMobility',4813.93,7.00,4.2,162,157,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Bath Bench Bath Benches Bathroom Safty','2026-07-31 04:56:13'),(158,'CareCraft',8098.92,8.00,4.3,163,158,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Deluxe Bath Bench with Backrest Bath Benches Bathroom Safty','2026-07-31 04:56:13'),(159,'ComfortPlus',870.91,9.00,4.4,164,159,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Anti-Slip Rubber Bath Mat Non Slip Mats Bathroom Safty','2026-07-31 04:56:13'),(160,'SteadyStep',1048.95,5.00,4.5,165,160,1,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Extra Large Non-Slip Shower Mat Non Slip Mats Bathroom Safty','2026-07-31 04:56:13'),(161,'VitalMotion',20138.94,6.00,4.6,166,161,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Manual Hospital Bed Hospital Beds Bedroom And Patient Care','2026-07-31 04:56:13'),(162,'AssistiveKart',96298.93,7.00,4.7,167,162,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Electric Hospital Bed Hospital Beds Bedroom And Patient Care','2026-07-31 04:56:13'),(163,'MediMobility',3778.92,8.00,4.8,168,163,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Safety Bed Rail Bed Rails Bedroom And Patient Care','2026-07-31 04:56:13'),(164,'CareCraft',6538.91,9.00,4.9,169,164,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Double Side Bed Rail Set Bed Rails Bedroom And Patient Care','2026-07-31 04:56:13'),(165,'ComfortPlus',94498.95,5.00,3.5,170,165,0,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Electric Patient Lift Patient Lifts Bedroom And Patient Care','2026-07-31 04:56:13'),(166,'SteadyStep',58298.94,6.00,3.6,171,166,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foldable Transfer Patient Lift Patient Lifts Bedroom And Patient Care','2026-07-31 04:56:13'),(167,'VitalMotion',6418.93,7.00,3.7,172,167,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foldable Bedside Commode Bedside Commodes Bedroom And Patient Care','2026-07-31 04:56:13'),(168,'AssistiveKart',13498.92,8.00,3.8,173,168,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Wheelchair Commode Chair Bedside Commodes Bedroom And Patient Care','2026-07-31 04:56:13'),(169,'MediMobility',6538.91,9.00,3.9,174,169,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foam Anti-Bedsore Mattress Anti Bedsore Mattresses Bedroom And Patient Care','2026-07-31 04:56:13'),(170,'CareCraft',8398.95,5.00,4.0,175,170,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Bubble Air Anti-Bedsore Mattress Anti Bedsore Mattresses Bedroom And Patient Care','2026-07-31 04:56:13'),(171,'ComfortPlus',740.94,6.00,4.1,176,171,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Medium Resistance Therapy Band Therapy Bands Exercise And Rehabilitation','2026-07-31 04:56:13'),(172,'SteadyStep',1389.93,7.00,4.2,177,172,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Heavy Resistance Therapy Band Set Therapy Bands Exercise And Rehabilitation','2026-07-31 04:56:13'),(173,'VitalMotion',646.92,8.00,4.3,178,173,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Hand Grip Exerciser Hand Exercisers Exercise And Rehabilitation','2026-07-31 04:56:13'),(174,'AssistiveKart',979.91,9.00,4.4,179,174,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Therapy Hand Exercise Ball Set Hand Exercisers Exercise And Rehabilitation','2026-07-31 04:56:13'),(175,'MediMobility',2623.95,5.00,4.5,180,175,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Balance Board Balance Boards Exercise And Rehabilitation','2026-07-31 04:56:13'),(176,'CareCraft',3178.94,6.00,4.6,181,176,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Wobble Balance Board Balance Boards Exercise And Rehabilitation','2026-07-31 04:56:13'),(177,'ComfortPlus',3743.93,7.00,4.7,182,177,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Digital Pedal Exerciser Pedal Exercisers Exercise And Rehabilitation','2026-07-31 04:56:13'),(178,'SteadyStep',4858.92,8.00,4.8,183,178,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foldable Pedal Exerciser Pedal Exercisers Exercise And Rehabilitation','2026-07-31 04:56:13'),(179,'VitalMotion',870.91,9.00,4.9,184,179,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Finger Therapy Putty Set Finger Therapy Tools Exercise And Rehabilitation','2026-07-31 04:56:13'),(180,'AssistiveKart',2098.95,5.00,3.5,185,180,1,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Finger Rehabilitation Exercise Kit Finger Therapy Tools Exercise And Rehabilitation','2026-07-31 04:56:13'),(181,'MediMobility',2648.94,6.00,3.6,186,181,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Memory Foam Wheelchair Cushion Wheel Chair Cushions Cushions And Comforts','2026-07-31 04:56:13'),(182,'CareCraft',6418.93,7.00,3.7,187,182,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Air Cell Wheelchair Cushion Wheel Chair Cushions Cushions And Comforts','2026-07-31 04:56:13'),(183,'ComfortPlus',1618.92,8.00,3.8,188,183,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Orthopedic Seat Cushion Seat Cushions Cushions And Comforts','2026-07-31 04:56:13'),(184,'SteadyStep',2178.91,9.00,3.9,189,184,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Coccyx Relief Seat Cushion Seat Cushions Cushions And Comforts','2026-07-31 04:56:13'),(185,'VitalMotion',838.95,5.00,4.0,190,185,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','U-Shaped Travel Neck Pillow Neck Pillows Cushions And Comforts','2026-07-31 04:56:13'),(186,'AssistiveKart',2118.94,6.00,4.1,191,186,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Adjustable Cervical Neck Pillow Neck Pillows Cushions And Comforts','2026-07-31 04:56:13'),(187,'MediMobility',1389.93,7.00,4.2,192,187,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Lumbar Support Cushion Lumbar Supports Cushions And Comforts','2026-07-31 04:56:13'),(188,'CareCraft',1942.92,8.00,4.3,193,188,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Memory Foam Lumbar Pillow Lumbar Supports Cushions And Comforts','2026-07-31 04:56:13'),(189,'ComfortPlus',4358.91,9.00,4.4,194,189,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Gel Pressure Relief Cushion Pressure Relief Cushions Cushions And Comforts','2026-07-31 04:56:13'),(190,'SteadyStep',8398.95,5.00,4.5,195,190,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Medical Air Pressure Relief Cushion Pressure Relief Cushions Cushions And Comforts','2026-07-31 04:56:13'),(191,'VitalMotion',6358.94,6.00,4.6,196,191,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Smart GPS Tracker with SIM GPS Trackers Smart Assistive Devices','2026-07-31 04:56:13'),(192,'AssistiveKart',5883.93,7.00,4.7,197,192,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Wearable GPS Safety Pendant GPS Trackers Smart Assistive Devices','2026-07-31 04:56:13'),(193,'MediMobility',5398.92,8.00,4.8,198,193,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Smart Emergency SOS Wristband Emergency SOS Devices Smart Assistive Devices','2026-07-31 04:56:13'),(194,'CareCraft',6538.91,9.00,4.9,199,194,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','GPS SOS Smart Pendant Emergency SOS Devices Smart Assistive Devices','2026-07-31 04:56:13'),(195,'ComfortPlus',4723.95,5.00,3.5,200,195,0,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','AI Smart Voice Assistant Speaker Voice Assistants Smart Assistive Devices','2026-07-31 04:56:13'),(196,'SteadyStep',6358.94,6.00,3.6,201,196,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Voice-Control Smart Home Hub Voice Assistants Smart Assistive Devices','2026-07-31 04:56:13'),(197,'VitalMotion',8558.93,7.00,3.7,202,197,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Smart Walking Stick with Obstacle Detection Smart Walking Sticks Smart Assistive Devices','2026-07-31 04:56:13'),(198,'AssistiveKart',10798.92,8.00,3.8,203,198,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','GPS Smart Walking Stick Smart Walking Sticks Smart Assistive Devices','2026-07-31 04:56:13'),(199,'MediMobility',272498.91,9.00,3.9,204,199,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','AI Navigation Smart Wheelchair Smart Wheel Chairs Smart Assistive Devices','2026-07-31 04:56:13'),(200,'CareCraft',314998.95,5.00,4.0,5,200,1,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','IoT Connected Smart Wheelchair Smart Wheel Chairs Smart Assistive Devices','2026-07-31 04:56:13'),(201,'ComfortPlus',15898.94,6.00,4.1,6,201,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Pediatric Manual Wheelchair Pediatric Wheel Chairs Kids Assistive Products','2026-07-31 04:56:13'),(202,'SteadyStep',20328.93,7.00,4.2,7,202,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Foldable Pediatric Wheelchair Pediatric Wheel Chairs Kids Assistive Products','2026-07-31 04:56:13'),(203,'VitalMotion',3778.92,8.00,4.3,8,203,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Children\'s Folding Walker Kids Walkers Kids Assistive Products','2026-07-31 04:56:13'),(204,'AssistiveKart',9263.91,9.00,4.4,9,204,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Pediatric Rollator Walker Kids Walkers Kids Assistive Products','2026-07-31 04:56:13'),(205,'MediMobility',2623.95,5.00,4.5,10,205,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Children\'s Orthopedic Sandals Childrens Orthopedic Shoes Kids Assistive Products','2026-07-31 04:56:13'),(206,'CareCraft',4238.94,6.00,4.6,11,206,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Pediatric Corrective Shoes Childrens Orthopedic Shoes Kids Assistive Products','2026-07-31 04:56:13'),(207,'ComfortPlus',1603.93,7.00,4.7,12,207,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Sensory Fidget Therapy Kit Therapy Toys Kids Assistive Products','2026-07-31 04:56:13'),(208,'SteadyStep',2698.92,8.00,4.8,13,208,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Fine Motor Activity Board Therapy Toys Kids Assistive Products','2026-07-31 04:56:13'),(209,'VitalMotion',2180.00,9.00,4.9,14,209,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Digital Automatic Blood Pressure Monitor Blood Pressure Monitors Medical Supplies','2026-07-31 04:56:13'),(210,'AssistiveKart',3148.95,5.00,3.5,15,210,0,1,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Smart Bluetooth BP Monitor Blood Pressure Monitors Medical Supplies','2026-07-31 04:56:13'),(211,'MediMobility',1588.94,6.00,3.6,16,211,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Digital Glucometer Kit Glucometers Medical Supplies','2026-07-31 04:56:13'),(212,'CareCraft',2673.93,7.00,3.7,17,212,1,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Bluetooth Smart Glucometer Glucometers Medical Supplies','2026-07-31 04:56:13'),(213,'ComfortPlus',430.92,8.00,3.8,18,213,0,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Digital Clinical Thermometer Thermometers Medical Supplies','2026-07-31 04:56:13'),(214,'SteadyStep',1633.91,9.00,3.9,19,214,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Infrared Forehead Thermometer Thermometers Medical Supplies','2026-07-31 04:56:13'),(215,'VitalMotion',1363.95,5.00,4.0,20,215,0,0,1,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Fingertip Pulse Oximeter Pulse Oximeters Medical Supplies','2026-07-31 04:56:13'),(216,'AssistiveKart',3178.94,6.00,4.1,21,216,1,1,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Rechargeable Smart Pulse Oximeter Pulse Oximeters Medical Supplies','2026-07-31 04:56:13'),(217,'MediMobility',2138.93,7.00,4.2,22,217,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Deluxe Medical First Aid Kit First Aid Kits Medical Supplies','2026-07-31 04:56:13'),(218,'CareCraft',4318.92,8.00,4.3,23,218,0,0,0,'1 Year Manufacturer Warranty','7 Day Easy Returns','Free delivery within 5-7 business days','Emergency Trauma First Aid Kit First Aid Kits Medical Supplies','2026-07-31 04:56:13'),(219,'TestBrand',1419.74,15.00,0.0,0,0,1,0,0,NULL,NULL,NULL,NULL,'2026-07-31 07:03:57'),(220,'TestBrand',1419.74,15.00,0.0,0,0,1,0,0,NULL,NULL,NULL,NULL,'2026-07-31 07:33:28');
/*!40000 ALTER TABLE `product_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productimages`
--

DROP TABLE IF EXISTS `productimages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productimages` (
  `imageid` int NOT NULL AUTO_INCREMENT,
  `product_id` int NOT NULL,
  `img_url` text NOT NULL,
  PRIMARY KEY (`imageid`),
  KEY `product_id_idx` (`product_id`),
  CONSTRAINT `product_id` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`)
) ENGINE=InnoDB AUTO_INCREMENT=220 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productimages`
--

LOCK TABLES `productimages` WRITE;
/*!40000 ALTER TABLE `productimages` DISABLE KEYS */;
INSERT INTO `productimages` VALUES (101,101,'\'https://ik.imagekit.io/stringStackDivya/Mobility%20Aids/Manual%20wheelchairs.jpg\''),(102,102,'\'https://ik.imagekit.io/stringStackDivya/Mobility%20Aids/Electric%20wheelchairs.jpg\''),(103,103,'\'https://ik.imagekit.io/stringStackDivya/Mobility%20Aids/Folding%20Walker.jpg\''),(104,104,'\'https://ik.imagekit.io/stringStackDivya/Mobility%20Aids/Rollators.jpg\''),(105,105,'\'https://ik.imagekit.io/StringStackPrasanna/crutches_pair.jpg\''),(106,106,'\'https://ik.imagekit.io/stringStackDivya/Mobility%20Aids/Adjustable%20Walking%20Cane.jpg\''),(107,107,'\'https://ik.imagekit.io/stringStackDivya/Mobility%20Aids/3-Wheel%20Mobility%20Scooter.jpg\''),(108,108,'\'https://ik.imagekit.io/StringStackPrasanna/wheelchaircupholder.webp\''),(109,109,'\'https://ik.imagekit.io/StringStackPrasanna/antitipwheels.jpeg\''),(110,110,'\'https://ik.imagekit.io/StringStackPrasanna/sidebag.jpg\''),(111,111,'\'https://ik.imagekit.io/StringStackPrasanna/below_prosthleg.png\''),(112,112,'\'https://ik.imagekit.io/StringStackPrasanna/abovekneeprosthleg.jpeg\''),(113,113,'\'https://ik.imagekit.io/Stringstackpratt/pics/prosthetic_foot.webp\''),(114,114,'\'https://ik.imagekit.io/Stringstackpratt/pics/prosthetic_arm.jpg\''),(115,115,'\'https://ik.imagekit.io/Stringstackpratt/pics/hinged_knee_brace.webp\''),(116,116,'\'https://ik.imagekit.io/Stringstackpratt/pics/ankle_support_brace.webp\''),(117,117,'\'https://ik.imagekit.io/stringstackTulasi/prosthetics%20and%20orthotics/back%20support.jpg\''),(118,118,'\'https://ik.imagekit.io/stringstackTulasi/prosthetics%20and%20orthotics/neck%20support.jpg\''),(119,119,'\'https://ik.imagekit.io/Stringstackpratt/pics/orthopedic_shoe_insole.webp\''),(120,120,'\'https://ik.imagekit.io/StringStackPrasanna/behideear.jpg\''),(121,121,'\'https://ik.imagekit.io/Stringstackpratt/pics/intheear_hearing_aid.webp\''),(122,122,'\'https://ik.imagekit.io/Stringstackpratt/pics/premium_rechargeable_hearing_aid.webp\''),(123,123,'\'https://ik.imagekit.io/Stringstackpratt/pics/zinc_air_hearing_aid_batteries.webp\''),(124,124,'\'https://ik.imagekit.io/Stringstackpratt/pics/digital%20amplifier.jpg\''),(125,125,'\'https://ik.imagekit.io/stringStackDivya/Hearing%20Assistance/Voice%20Amplifier.jpg\''),(126,126,'\'https://ik.imagekit.io/Stringstackpratt/pics/silicone_earplugs.webp\''),(127,127,'\'https://ik.imagekit.io/stringStackDivya/Hearing%20Assistance/Noise-Cancelling%20Ear%20Muffs.jpg\''),(128,128,'\'https://ik.imagekit.io/Stringstackpratt/pics/flodable_cane.jpg\''),(129,129,'\'https://ik.imagekit.io/StringStackPrasanna/barille%20book.jpg\''),(130,130,'\'https://ik.imagekit.io/Stringstackpratt/pics/braillie_mathsbook.webp\''),(131,131,'\'https://ik.imagekit.io/StringStackPrasanna/standardslate.jpeg?updatedAt=1785302074896\''),(132,132,'\'https://ik.imagekit.io/Stringstackpratt/pics/aluminium_writing_slate.jpg\''),(133,133,'\'https://ik.imagekit.io/StringStackPrasanna/ledmagniglass.webp\''),(134,134,'\'https://ik.imagekit.io/Stringstackpratt/pics/pocket_magnifier.jpg\''),(135,135,'\'https://ik.imagekit.io/Stringstackpratt/pics/digital_electronic_magnifier.jpg\''),(136,136,'\'https://ik.imagekit.io/Stringstackpratt/pics/portable_smart_magnifier.jpg\''),(137,137,'\'https://ik.imagekit.io/Stringstackpratt/pics/talking_alarm.jpg\''),(138,138,'\'https://ik.imagekit.io/StringStackPrasanna/smartvoicewatch.avif\''),(139,139,'\'https://ik.imagekit.io/Stringstackpratt/pics/adaptive_curved_spoon.jpg\''),(140,140,'\'https://ik.imagekit.io/StringStackPrasanna/weightedspoon.webp\''),(141,141,'\'https://ik.imagekit.io/Stringstackpratt/pics/easy_grip_insulated_cup.jpg\''),(142,142,'\'https://ik.imagekit.io/StringStackPrasanna/antispillmug.jpeg\''),(143,143,'\'https://ik.imagekit.io/Stringstackpratt/pics/ergonomic_button_hook.jpg\''),(144,144,'\'https://ik.imagekit.io/StringStackPrasanna/zipperhook.jpeg\''),(145,145,'\'https://ik.imagekit.io/Stringstackpratt/pics/stainless_steel_jar_opener.webp\''),(146,146,'\'https://ik.imagekit.io/StringStackPrasanna/multigrip.jpeg\''),(147,147,'\'https://ik.imagekit.io/Stringstackpratt/pics/adjustable_grabber_reacher.webp\''),(148,148,'\'https://ik.imagekit.io/StringStackPrasanna/heavyduty.webp\''),(149,149,'\'https://ik.imagekit.io/Stringstackpratt/pics/sock_aid_dressing_tool.webp\''),(150,150,'\'https://ik.imagekit.io/StringStackPrasanna/dressingaidkit.jpeg\''),(151,151,'\'https://ik.imagekit.io/Stringstackpratt/pics/showerchair_backrest.webp\''),(152,152,'\'https://ik.imagekit.io/StringStackPrasanna/foldableshowerchair.jpeg\''),(153,153,'\'https://ik.imagekit.io/Stringstackpratt/pics/adjustable_toilet_safety_rail.webp\''),(154,154,'\'https://ik.imagekit.io/Stringstackpratt/pics/heavyduty_toilet_safety_rail.webp\''),(155,155,'\'https://ik.imagekit.io/StringStackPrasanna/texturedgrabbar.jpeg\''),(156,156,'\'https://ik.imagekit.io/StringStackPrasanna/suctiongrab.jpeg\''),(157,157,'\'https://ik.imagekit.io/Stringstackpratt/pics/adjustable_bath_bench.jpg\''),(158,158,'\'https://ik.imagekit.io/Stringstackpratt/pics/bathbenchwithbackrest.jpg\''),(159,159,'\'https://ik.imagekit.io/Stringstackpratt/pics/bathmat.webp\''),(160,160,'\'https://ik.imagekit.io/Stringstackpratt/pics/xl_shower_mat.webp\''),(161,161,'\'https://ik.imagekit.io/StringStackPrasanna/manualhospitalbed.webp\''),(162,162,'\'https://ik.imagekit.io/StringStackPrasanna/electrichospitalbed.jpeg\''),(163,163,'\'https://ik.imagekit.io/StringStackPrasanna/adjustbedrail.jpeg\''),(164,164,'\'https://ik.imagekit.io/StringStackPrasanna/doublesidebedrail.jpeg\''),(165,165,'\'https://ik.imagekit.io/StringStackPrasanna/foldablelift.jpg\''),(166,166,'\'https://ik.imagekit.io/StringStackPrasanna/electricpatientlift.jpeg\''),(167,167,'\'https://ik.imagekit.io/StringStackPrasanna/bedsidecommode.webp\''),(168,168,'\'https://ik.imagekit.io/StringStackPrasanna/wheelchaircommode.jpeg\''),(169,169,'\'https://ik.imagekit.io/StringStackPrasanna/foamantibedsoremattress.jpeg\''),(170,170,'\'https://ik.imagekit.io/StringStackPrasanna/bubbleantisorematress.webp\''),(171,171,'\'https://ik.imagekit.io/StringStackPrasanna/mediumreistanceband.jpeg\''),(172,172,'\'https://ik.imagekit.io/StringStackPrasanna/heavyresistanceband.jpeg\''),(173,173,'\'https://ik.imagekit.io/StringStackPrasanna/adjustablehandgrip.jpeg\''),(174,174,'\'https://ik.imagekit.io/StringStackPrasanna/theracyhandexcsball.jpeg\''),(175,175,'\'https://ik.imagekit.io/StringStackPrasanna/adjustbalancebooard.jpeg\''),(176,176,'\'https://ik.imagekit.io/StringStackPrasanna/wobblebalnceboard.jpeg\''),(177,177,'\'https://ik.imagekit.io/StringStackPrasanna/digitalpedalexercs.jpeg\''),(178,178,'\'https://ik.imagekit.io/StringStackPrasanna/foldablepedalexcs.jpeg\''),(179,179,'\'https://ik.imagekit.io/StringStackPrasanna/fingerputtyset.jpg\''),(180,180,'\'https://ik.imagekit.io/StringStackPrasanna/fingerrehabilationkit.jpeg\''),(181,181,'\'https://ik.imagekit.io/StringStackPrasanna/memoryfoamcushion.jpeg\''),(182,182,'\'https://ik.imagekit.io/StringStackPrasanna/aircellcushion.jpeg\''),(183,183,'\'https://ik.imagekit.io/StringStackPrasanna/orthopedicseatcushion.jpeg\''),(184,184,'\'https://ik.imagekit.io/StringStackPrasanna/coccyxcushion.jpg\''),(185,185,'\'https://ik.imagekit.io/StringStackPrasanna/ushapedneckcushion.jpeg\''),(186,186,'\'https://ik.imagekit.io/StringStackPrasanna/adjustablecervicalpillow.jpeg\''),(187,187,'\'https://ik.imagekit.io/StringStackPrasanna/lumbersupportcushion.jpeg\''),(188,188,'\'https://ik.imagekit.io/StringStackPrasanna/memoryfoamsupportcushion.jpeg\''),(189,189,'\'https://ik.imagekit.io/StringStackPrasanna/gelpressurecushion.jpeg\''),(190,190,'\'https://ik.imagekit.io/StringStackPrasanna/medicalairpressurerelief.jpeg\''),(191,191,'\'https://ik.imagekit.io/StringStackPrasanna/smartgpswithsim.webp\''),(192,192,'\'https://ik.imagekit.io/StringStackPrasanna/wearablegpstrack.png\''),(193,193,'\'https://ik.imagekit.io/StringStackPrasanna/smartgpswithsim.webp\''),(194,194,'\'https://ik.imagekit.io/StringStackPrasanna/gpssospendant.webp\''),(195,195,'\'https://ik.imagekit.io/StringStackPrasanna/aismartvoiceassistance.avif\''),(196,196,'\'https://ik.imagekit.io/StringStackPrasanna/voicecontrolsmarthub.webp\''),(197,197,'\'https://ik.imagekit.io/StringStackPrasanna/walkingstickwithobstacledetect.webp\''),(198,198,'\'https://ik.imagekit.io/StringStackPrasanna/gpssmartwalkingstick.avif\''),(199,199,'\'https://ik.imagekit.io/StringStackPrasanna/ainavigationsmartwheelchair.jpg\''),(200,200,'\'https://ik.imagekit.io/StringStackPrasanna/iotconnectedsmartwheeelchair.png\''),(201,201,'\'https://ik.imagekit.io/StringStackPrasanna/pediatricwheelchair.jpg\''),(202,202,'\'https://ik.imagekit.io/StringStackPrasanna/foldingpediatricwheelchair.jpeg\''),(203,203,'\'https://ik.imagekit.io/StringStackPrasanna/childrensfoldingwalker.webp\''),(204,204,'\'https://ik.imagekit.io/StringStackPrasanna/pediatricrollators.avif\''),(205,205,'\'https://ik.imagekit.io/StringStackPrasanna/childrensorthopedicsandles.jpeg\''),(206,206,'\'https://ik.imagekit.io/StringStackPrasanna/pediatriccorrectiveshoes.jpeg\''),(207,207,'\'https://ik.imagekit.io/StringStackPrasanna/sensoryfidgetkit.jpg\''),(208,208,'\'https://ik.imagekit.io/StringStackPrasanna/finemotoractivityboard.webp\''),(209,209,'\'https://ik.imagekit.io/StringStackPrasanna/digitalbloodpressuremonitor.jpeg\''),(210,210,'\'https://ik.imagekit.io/StringStackPrasanna/smartbluthootmonitor.jpg\''),(211,211,'\'https://ik.imagekit.io/StringStackPrasanna/digitalglucometerkit.webp\''),(212,212,'\'https://ik.imagekit.io/StringStackPrasanna/blutoothsmartglucometer.jpg\''),(213,213,'\'https://ik.imagekit.io/StringStackPrasanna/digitalclinicthermometer.jpeg\''),(214,214,'\'https://ik.imagekit.io/StringStackPrasanna/infraredroreheadthermo.jpeg\''),(215,215,'\'https://ik.imagekit.io/StringStackPrasanna/fingertip.jpeg\''),(216,216,'\'https://ik.imagekit.io/StringStackPrasanna/rechargeableoximeter.jpeg\''),(217,217,'\'https://ik.imagekit.io/StringStackPrasanna/deluxfirstaidkit.jpeg\''),(218,218,'\'https://ik.imagekit.io/StringStackPrasanna/Emergency%20Trauma%20First%20Aid%20Kit.jpeg\''),(219,221,'https://ik.imagekit.io/StringStackPrasanna/kneewalker.jpeg');
/*!40000 ALTER TABLE `productimages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `product_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `stock` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `sub_category_id` int NOT NULL,
  PRIMARY KEY (`product_id`),
  KEY `sub_category_id_idx` (`sub_category_id`),
  CONSTRAINT `sub_category_id` FOREIGN KEY (`sub_category_id`) REFERENCES `sub_category` (`sub_category_id`)
) ENGINE=InnoDB AUTO_INCREMENT=222 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (101,'Lightweight Manual Wheelchair','A lightweight, foldable manual wheelchair with a sturdy steel frame, comfortable seat, and rear hand brakes. Suitable for indoor and outdoor use.',9999.00,5,'2026-07-27 16:18:47','2026-07-31 07:03:14',1),(102,'Premium Electric Wheelchair','Battery-powered wheelchair with joystick control, foldable design, and long-lasting rechargeable battery.',99999.00,6,'2026-07-27 16:18:47','2026-07-27 16:18:47',2),(103,'Folding Walker','Lightweight aluminum walker with adjustable height and anti-slip rubber tips for improved stability.',2499.00,20,'2026-07-27 16:18:47','2026-07-27 16:18:47',3),(104,'Rollator with Seat','Four-wheel rollator featuring ergonomic handles, a comfortable seat, storage pouch, and locking brakes.',7999.00,15,'2026-07-27 16:18:47','2026-07-27 16:18:47',4),(105,'Adjustable Crutches (Pair)','Height-adjustable aluminum crutches with cushioned hand grips and non-slip rubber tips.',1799.00,20,'2026-07-27 16:18:47','2026-07-27 16:18:47',5),(106,'Adjustable Walking Cane','Lightweight folding cane that can be easily stored in a bag when not in use.',999.00,30,'2026-07-27 16:18:47','2026-07-27 16:18:47',6),(107,'3-Wheel Mobility Scooter','Compact three-wheel scooter offering excellent maneuverability for indoor and outdoor travel.',119999.00,10,'2026-07-27 16:18:47','2026-07-27 16:18:47',7),(108,'Wheelchair Cup Holder','Universal cup holder compatible with most wheelchairs, designed to securely hold bottles and cups.',599.00,30,'2026-07-27 16:18:47','2026-07-27 16:18:47',8),(109,'Anti-tip Wheels','Safety wheels attached to the rear of a wheelchair to prevent backward tipping on slopes or uneven surfaces.',2499.00,20,'2026-07-27 16:18:47','2026-07-27 16:18:47',8),(110,'Wheelchair Side Bag','Convenient side storage bag for carrying personal belongings, medicines, and essentials.',799.00,35,'2026-07-27 16:18:47','2026-07-27 16:18:47',8),(111,'Below Knee Prosthetic Leg','Lightweight artificial leg designed for below-knee amputees, providing comfort, stability, and natural walking movement.',65000.00,12,'2026-07-27 16:18:47','2026-07-27 16:18:47',9),(112,'Above Knee Prosthetic Leg','Advanced prosthetic leg with a durable socket and adjustable knee joint for improved mobility and balance.',12500.00,8,'2026-07-27 16:18:47','2026-07-27 16:18:47',9),(113,'Prosthetic Foot','High-quality prosthetic foot designed to provide excellent shock absorption and a natural walking experience.',28000.00,14,'2026-07-27 16:18:47','2026-07-27 16:18:47',9),(114,'Prosthetic Arm','Functional artificial arm with a lightweight frame, comfortable socket, and durable construction for daily activities.',85000.00,15,'2026-07-27 16:18:47','2026-07-27 16:18:47',10),(115,'Hinged Knee Brace','Knee support brace with side hinges to provide stability and assist recovery from ligament injuries.',2499.00,20,'2026-07-28 04:21:07','2026-07-28 04:21:07',11),(116,'Ankle Support Brace','Comfortable ankle brace offering compression and stability for sprains, sports injuries, and rehabilitation.',899.00,30,'2026-07-28 04:21:07','2026-07-28 04:21:07',12),(117,'Lumbar Back Support Belt','Adjustable lumbar support belt that helps reduce lower back pain and improves posture during daily activities.',1499.00,20,'2026-07-28 04:21:07','2026-07-28 04:21:07',13),(118,'Adjustable Neck Brace','Rigid neck brace that provides enhanced cervical support during injury recovery.',1999.00,19,'2026-07-28 05:01:02','2026-07-28 05:01:02',14),(119,'Orthopedic Shoe Insoles','Shock-absorbing insoles designed to improve foot comfort, posture, and walking stability.',1299.00,20,'2026-07-28 05:01:02','2026-07-28 05:01:02',15),(120,'Behind-the-Ear (BTE) Hearing Aid','Comfortable behind-the-ear hearing aid with digital sound processing for clear speech and reduced background noise.',24999.00,15,'2026-07-28 16:43:10','2026-07-28 16:43:10',16),(121,'In-the-Ear (ITE) Hearing Aid','Compact in-the-ear hearing aid designed for mild to moderate hearing loss with natural sound quality.',34999.00,10,'2026-07-28 16:43:10','2026-07-28 16:43:10',16),(122,'Premium Rechargeable Hearing Aid','High-performance rechargeable hearing aid featuring Bluetooth connectivity and crystal-clear audio.',69999.00,8,'2026-07-28 16:43:10','2026-07-28 16:43:10',17),(123,'Zinc-Air Hearing Aid Batteries (Pack of 6)','Long-lasting zinc-air batteries compatible with most hearing aid models.',399.00,25,'2026-07-28 16:43:10','2026-07-28 16:43:10',18),(124,'Digital Personal Sound Amplifier','Compact digital amplifier designed to enhance surrounding sounds for individuals with mild hearing difficulties.',4999.00,15,'2026-07-28 16:43:10','2026-07-28 16:43:10',19),(125,'Voice Amplifier Speaker','Rechargeable portable voice amplifier suitable for teachers, trainers, and users with weak voices.',3499.00,16,'2026-07-28 16:43:10','2026-07-28 16:43:10',19),(126,'Silicone Reusable Ear Plugs','Washable silicone ear plugs designed for long-term use and effective noise reduction.',599.00,30,'2026-07-28 16:43:10','2026-07-28 16:43:10',20),(127,'Noise Cancelling Safety Ear Muffs','Adjustable ear muffs providing excellent hearing protection in industrial and high-noise environments.',1999.00,24,'2026-07-28 16:43:10','2026-07-28 16:43:10',20),(128,'Foldable White Cane','Lightweight foldable white cane made from durable aluminum, providing safe and reliable mobility for visually impaired users.',999.00,28,'2026-07-28 16:43:10','2026-07-28 16:43:10',21),(129,'eginner Braille Learning Book','Educational Braille book designed to help beginners learn Braille alphabets, numbers, and basic words.',799.00,26,'2026-07-28 16:43:10','2026-07-28 16:43:10',22),(130,'Braille Mathematics Book','Braille textbook covering mathematics concepts, symbols, and exercises for visually impaired students.',1999.00,22,'2026-07-28 16:43:10','2026-07-28 16:43:10',22),(131,'Standard Braille Slate & Stylus','Durable Braille slate with stylus for writing Braille accurately on Braille paper.',599.00,23,'2026-07-28 16:43:10','2026-07-28 16:43:10',23),(132,'Aluminum Braille Writing Slate','Premium aluminum Braille slate offering long-lasting durability and precise Braille writing.',1499.00,18,'2026-07-28 16:43:10','2026-07-28 16:43:10',23),(133,'LED Illuminated Magnifying Glass','Magnifier with built-in LED lighting for clear reading in low-light environments.',999.00,29,'2026-07-28 16:43:10','2026-07-28 16:43:10',24),(134,'Foldable Pocket Magnifier','Portable pocket-sized magnifier that easily fits into a purse or pocket for everyday use.',699.00,32,'2026-07-28 16:43:10','2026-07-28 16:43:10',24),(135,'Digital Electronic Magnifier','Portable electronic magnifier with HD display, adjustable zoom levels, and image freeze function.',9999.00,19,'2026-07-28 16:43:10','2026-07-28 16:43:10',25),(136,'Portable Smart Magnifier','Rechargeable digital magnifier with multiple color modes and adjustable magnification for low-vision users.',14999.00,11,'2026-07-28 16:43:10','2026-07-28 16:43:10',25),(137,'Talking Alarm Clock Watch','Digital talking watch with alarm, date, and time announcement features for visually impaired users.',3499.00,9,'2026-07-28 16:43:10','2026-07-28 16:43:10',26),(138,'Smart Voice Talking Watch','Premium talking smartwatch with voice guidance, alarm reminders, and rechargeable battery.',6999.00,11,'2026-07-28 16:43:10','2026-07-28 16:43:10',26),(139,'Adaptive Curved Spoon','Ergonomically designed curved spoon with a soft, non-slip grip, making self-feeding easier for people with limited hand mobility.',699.00,21,'2026-07-28 16:43:10','2026-07-28 16:43:10',27),(140,'Weighted Adaptive Spoon & Fork Set','Stainless steel weighted spoon and fork set that helps reduce hand tremors and improves control while eating.',1499.00,16,'2026-07-28 16:43:10','2026-07-28 16:43:10',27),(141,'Easy-Grip Insulated Cup','Spill-resistant cup with large ergonomic handles, suitable for users with arthritis or weak grip strength.',799.00,23,'2026-07-28 16:43:10','2026-07-28 16:43:10',28),(142,'Anti-Spill Drinking Mug','Leak-proof drinking mug with secure lid and easy-to-hold design for safe daily use.',999.00,26,'2026-07-28 16:43:10','2026-07-28 16:43:10',28),(143,'Ergonomic Button Hook','Easy-to-use button hook with a comfortable handle, helping users fasten buttons effortlessly.',499.00,15,'2026-07-28 16:43:10','2026-07-28 16:43:10',29),(144,'Button Hook with Zipper Pull','Multi-purpose dressing aid featuring a button hook on one end and a zipper pull on the other.',799.00,14,'2026-07-28 16:43:10','2026-07-28 16:43:10',29),(145,'Stainless Steel Jar Opener','Adjustable stainless steel jar opener that provides extra leverage to open tight lids with minimal effort.',699.00,16,'2026-07-28 16:43:10','2026-07-28 16:43:10',30),(146,'Multi-Grip Jar Opener','Ergonomic jar opener designed to fit multiple lid sizes, reducing strain on hands and wrists.',999.00,18,'2026-07-28 16:43:10','2026-07-28 16:43:10',30),(147,'Adjustable Reacher Grabber (32-inch)','Lightweight reacher with a rotating jaw, ideal for picking up objects without bending or stretching.',1299.00,14,'2026-07-28 16:43:10','2026-07-28 16:43:10',31),(148,'Heavy-Duty Reaching Aid','Durable grabber tool capable of lifting lightweight household items safely and easily.',1499.00,10,'2026-07-28 16:43:10','2026-07-28 16:43:10',31),(149,'Sock Aid Dressing Tool','Practical dressing aid that helps users put on socks independently without excessive bending.',899.00,25,'2026-07-28 16:43:10','2026-07-28 16:43:10',32),(150,'Dressing Aid Kit','Complete dressing assistance kit including a button hook, zipper pull, sock aid, and long shoe horn.',2499.00,13,'2026-07-28 16:43:10','2026-07-28 16:43:10',32),(151,'Shower Chair with Backrest','Ergonomic shower chair featuring a comfortable backrest and armrests for extra support while bathing.',5999.00,12,'2026-07-28 16:50:21','2026-07-28 16:50:21',33),(152,'Foldable Shower Chair','Lightweight foldable shower chair with drainage holes and anti-slip legs for easy storage and safe use.',4999.00,14,'2026-07-28 16:50:21','2026-07-28 16:50:21',33),(153,'Adjustable Toilet Safety Rail','Height-adjustable safety rail providing stable support for sitting and standing from the toilet.',2999.00,25,'2026-07-28 16:50:21','2026-07-28 16:50:21',34),(154,'Heavy-Duty Toilet Support Rail','Durable steel toilet support rail designed for maximum stability and weight capacity.',4999.00,15,'2026-07-28 16:50:21','2026-07-28 16:50:21',34),(155,'Textured Safety Grab Bar (24-inch)','Anti-slip textured grab bar designed for a secure grip in wet environments.',1499.00,20,'2026-07-28 17:19:02','2026-07-28 17:19:02',35),(156,'Suction Grab Bar','Portable suction grab bar that can be attached to smooth surfaces without drilling.',1299.00,14,'2026-07-28 17:19:02','2026-07-28 17:19:02',35),(157,'Adjustable Bath Bench','Height-adjustable bath bench with a durable aluminum frame and non-slip feet for safe bathing.',4499.00,15,'2026-07-28 17:19:02','2026-07-28 17:19:02',36),(158,'Deluxe Bath Bench with Backrest','Comfortable bath bench with a supportive backrest and drainage seat for extended use.',7499.00,11,'2026-07-28 17:19:02','2026-07-28 17:19:02',36),(159,'Anti-Slip Rubber Bath Mat','Waterproof rubber bath mat with strong suction cups to prevent slips and falls in wet areas.',799.00,13,'2026-07-28 17:19:02','2026-07-28 17:19:02',37),(160,'Extra Large Non-Slip Shower Mat','Large textured shower mat with multiple suction cups for maximum stability and safety.',999.00,18,'2026-07-28 17:19:02','2026-07-28 17:19:02',37),(161,'Manual Hospital Bed','Durable manual hospital bed with adjustable backrest and leg rest using a hand crank mechanism, suitable for home and hospital care.',18999.00,10,'2026-07-29 07:34:32','2026-07-29 07:34:32',38),(162,'Electric Hospital Bed','Fully electric hospital bed with remote-controlled height, backrest, and leg adjustments for enhanced patient care.',89999.00,5,'2026-07-29 07:34:32','2026-07-29 07:34:32',38),(163,'Adjustable Safety Bed Rail','Height-adjustable bed rail with ergonomic grip for assisting patients while getting in and out of bed.',3499.00,12,'2026-07-29 07:34:32','2026-07-29 07:34:32',39),(164,'Double Side Bed Rail Set','Pair of heavy-duty bed rails offering maximum safety and stability for hospital and home beds.',5999.00,10,'2026-07-29 07:34:32','2026-07-29 07:34:32',39),(165,'Electric Patient Lift','Battery-operated patient lift with smooth lifting mechanism and emergency stop function.',89999.00,6,'2026-07-29 07:34:32','2026-07-29 07:34:32',40),(166,'Foldable Transfer Patient Lift','Compact foldable patient lift for easy storage and convenient patient transfer at home.',54999.00,4,'2026-07-29 07:34:32','2026-07-29 07:34:32',40),(167,'Foldable Bedside Commode','Lightweight foldable commode chair with rust-resistant frame for easy transport and storage.',5999.00,8,'2026-07-29 07:34:32','2026-07-29 07:34:32',41),(168,'Wheelchair Commode Chair','Multi-purpose wheelchair with integrated commode, suitable for patients with limited mobility.',12499.00,9,'2026-07-29 07:34:32','2026-07-29 07:34:32',41),(169,'Foam Anti-Bedsore Mattress','High-density foam mattress designed to reduce pressure points and improve patient comfort during prolonged bed rest.',5999.00,10,'2026-07-29 07:34:32','2026-07-29 07:34:32',42),(170,'Bubble Air Anti-Bedsore Mattress','Alternating pressure air mattress with electric pump to help prevent pressure ulcers in bedridden patients.',7999.00,11,'2026-07-29 07:34:32','2026-07-29 07:34:32',42),(171,'Medium Resistance Therapy Band','Durable medium-resistance exercise band suitable for physical therapy and full-body workouts.',699.00,15,'2026-07-29 08:01:04','2026-07-29 08:01:04',43),(172,'Heavy Resistance Therapy Band Set','Set of heavy-duty resistance bands with multiple resistance levels for advanced rehabilitation and strength training.',1299.00,11,'2026-07-29 08:01:04','2026-07-29 08:01:04',43),(173,'Adjustable Hand Grip Exerciser','Hand grip strengthener with adjustable resistance to improve grip strength, finger flexibility, and forearm muscles.',599.00,20,'2026-07-29 08:01:04','2026-07-29 08:01:04',44),(174,'Therapy Hand Exercise Ball Set','Soft therapy balls in different resistance levels to improve hand mobility and reduce stiffness.',899.00,15,'2026-07-29 08:01:04','2026-07-29 08:01:04',44),(175,'Adjustable Balance Board','Durable balance board with textured surface for rehabilitation, fitness, and ankle strengthening exercises.',2499.00,17,'2026-07-29 08:01:04','2026-07-29 08:01:04',45),(176,'Wobble Balance Board','360-degree wobble board ideal for improving stability, posture, and lower-body coordination.',2999.00,11,'2026-07-29 08:01:04','2026-07-29 08:01:04',45),(177,'Digital Pedal Exerciser','Pedal exerciser with LCD display showing time, distance, calories burned, and pedal count.',3499.00,8,'2026-07-29 08:01:04','2026-07-29 08:01:04',46),(178,'Foldable Pedal Exerciser','Lightweight foldable pedal exerciser with adjustable resistance for convenient daily rehabilitation.',4499.00,6,'2026-07-29 08:01:04','2026-07-29 08:01:04',46),(179,'Finger Therapy Putty Set','Therapy putty set with multiple resistance levels to strengthen fingers and improve hand dexterity.',799.00,10,'2026-07-29 08:01:04','2026-07-29 08:01:04',47),(180,'Finger Rehabilitation Exercise Kit','Complete rehabilitation kit including finger stretcher, therapy putty, grip rings, and exercise balls.',1999.00,9,'2026-07-29 08:01:04','2026-07-29 08:01:04',47),(181,'Memory Foam Wheelchair Cushion','High-density memory foam cushion designed to reduce pressure, improve posture, and provide all-day seating comfort for wheelchair users',2499.00,12,'2026-07-29 09:38:54','2026-07-29 09:38:54',48),(182,'Air Cell Wheelchair Cushion','Inflatable air cell cushion designed to reduce pressure sores and enhance comfort for long-term wheelchair users.',5999.00,10,'2026-07-29 09:38:54','2026-07-29 09:38:54',48),(183,'Orthopedic Seat Cushion','Ergonomic orthopedic seat cushion made from memory foam to relieve tailbone pain and improve sitting posture.',1499.00,12,'2026-07-29 09:38:54','2026-07-29 09:38:54',49),(184,'Coccyx Relief Seat Cushion','U-shaped seat cushion designed to reduce pressure on the tailbone and lower back during extended sitting.',1999.00,12,'2026-07-29 09:38:54','2026-07-29 09:38:54',49),(185,'U-Shaped Travel Neck Pillow','Soft U-shaped neck pillow with breathable fabric for comfortable travel and relaxation.',799.00,30,'2026-07-29 09:38:54','2026-07-29 09:38:54',50),(186,'Adjustable Cervical Neck Pillow','Contoured cervical pillow designed to maintain proper neck alignment and reduce muscle strain.',1999.00,20,'2026-07-29 09:38:54','2026-07-29 09:38:54',50),(187,'Lumbar Support Cushion','Ergonomic lumbar cushion providing lower back support and improving posture while sitting for long periods.',1299.00,15,'2026-07-29 09:38:54','2026-07-29 09:38:54',51),(188,'Memory Foam Lumbar Pillow','Premium lumbar support pillow with adjustable straps for office chairs, wheelchairs, and car seats.',1799.00,10,'2026-07-29 09:38:54','2026-07-29 09:38:54',51),(189,'Gel Pressure Relief Cushion','Medical-grade gel cushion designed to distribute body weight evenly and reduce pressure on sensitive areas.',3999.00,8,'2026-07-29 09:38:54','2026-07-29 09:38:54',52),(190,'Medical Air Pressure Relief Cushion','Premium air pressure cushion with adjustable inflation for maximum comfort and bedsore prevention.',7999.00,6,'2026-07-29 09:38:54','2026-07-29 09:38:54',52),(191,'Smart GPS Tracker with SIM','Advanced GPS tracker with 4G SIM support, real-time location updates, and mobile app integration.',5999.00,9,'2026-07-29 09:38:54','2026-07-29 09:38:54',53),(192,'Wearable GPS Safety Pendant','Lightweight wearable GPS pendant with emergency location sharing and long battery life for seniors and individuals with disabilities.',5499.00,10,'2026-07-29 09:38:54','2026-07-29 09:38:54',53),(193,'Smart Emergency SOS Wristband','Wearable wristband with an SOS button, vibration alerts, and Bluetooth connectivity for emergency assistance.',4999.00,11,'2026-07-29 09:38:54','2026-07-29 09:38:54',54),(194,'GPS SOS Smart Pendant','Smart pendant featuring GPS tracking, emergency calling, and fall detection for added safety.',5999.00,15,'2026-07-29 09:38:54','2026-07-29 09:38:54',54),(195,'AI Smart Voice Assistant Speaker','Voice-controlled smart speaker that assists users with reminders, calls, music, weather updates, and smart home control.',4499.00,10,'2026-07-29 09:38:54','2026-07-29 09:38:54',55),(196,'Voice-Control Smart Home Hub','Intelligent voice assistant hub supporting hands-free control of compatible smart devices and daily tasks.',5999.00,12,'2026-07-29 09:38:54','2026-07-29 09:38:54',55),(197,'Smart Walking Stick with Obstacle Detection','Electronic walking stick with ultrasonic sensors, vibration alerts, LED flashlight, and rechargeable battery for safer navigation.',7999.00,10,'2026-07-29 09:38:54','2026-07-29 09:38:54',56),(198,'GPS Smart Walking Stick','Smart walking stick with built-in GPS tracking, SOS button, and obstacle detection for visually impaired users.',9999.00,12,'2026-07-29 09:38:54','2026-07-29 09:38:54',56),(199,'AI Navigation Smart Wheelchair','Premium smart wheelchair with AI-assisted navigation, obstacle detection, and app-based remote monitoring.',249999.00,20,'2026-07-29 09:38:54','2026-07-29 09:38:54',57),(200,'IoT Connected Smart Wheelchair','Advanced wheelchair with GPS tracking, health monitoring, remote diagnostics, and smartphone connectivity.',299999.00,12,'2026-07-29 09:38:54','2026-07-29 09:38:54',57),(201,'Pediatric Manual Wheelchair','Lightweight manual wheelchair specially designed for children, featuring adjustable footrests, safety belt, and comfortable seating.',14999.00,10,'2026-07-29 09:48:05','2026-07-29 09:48:05',58),(202,'Foldable Pediatric Wheelchair','Compact foldable wheelchair for children with a durable steel frame, padded armrests, and easy portability.',18999.00,15,'2026-07-29 09:48:05','2026-07-29 09:48:05',58),(203,'Children\'s Folding Walker','Lightweight aluminum walker with adjustable height and anti-slip rubber tips, designed specifically for children.',3499.00,20,'2026-07-29 09:48:05','2026-07-29 09:48:05',59),(204,'Pediatric Rollator Walker','Four-wheel pediatric walker with ergonomic handles, hand brakes, seat, and storage basket for improved mobility.',8499.00,16,'2026-07-29 09:48:05','2026-07-29 09:48:05',59),(205,'Children\'s Orthopedic Sandals','Comfortable orthopedic sandals designed to support proper foot alignment and healthy walking in children.',2499.00,24,'2026-07-29 09:48:05','2026-07-29 09:48:05',60),(206,'Pediatric Corrective Shoes','Corrective orthopedic shoes providing ankle support and improved gait for children with foot conditions.',3999.00,20,'2026-07-29 09:48:05','2026-07-29 09:48:05',60),(207,'Sensory Fidget Therapy Kit','Therapy kit including sensory toys that improve focus, fine motor skills, and sensory development.',1499.00,30,'2026-07-29 09:48:05','2026-07-29 09:48:05',61),(208,'Fine Motor Activity Board','Interactive learning board designed to develop hand-eye coordination, finger strength, and cognitive skills.',2499.00,30,'2026-07-29 09:48:05','2026-07-29 09:48:05',61),(209,'Digital Automatic Blood Pressure Monitor','Fully automatic upper-arm blood pressure monitor with large LCD display, irregular heartbeat detection, and memory storage.',2000.00,50,'2026-07-29 09:56:29','2026-07-29 09:56:29',62),(210,'Smart Bluetooth BP Monitor','Bluetooth-enabled blood pressure monitor that syncs readings with a mobile app for easy health tracking.',2999.00,30,'2026-07-29 09:56:29','2026-07-29 09:56:29',62),(211,'Digital Glucometer Kit','Complete glucometer kit including test strips, lancets, and lancing device for accurate blood glucose monitoring.',1499.00,20,'2026-07-29 09:56:29','2026-07-29 09:56:29',63),(212,'Bluetooth Smart Glucometer','Advanced glucometer with Bluetooth connectivity for storing and sharing blood sugar readings via a smartphone app.',2499.00,20,'2026-07-29 09:56:29','2026-07-29 09:56:29',63),(213,'Digital Clinical Thermometer','Fast and accurate digital thermometer suitable for measuring body temperature orally, underarm, or rectally.',399.00,25,'2026-07-29 09:56:29','2026-07-29 09:56:29',64),(214,'Infrared Forehead Thermometer','Non-contact infrared thermometer providing quick and hygienic temperature measurements within seconds.',1499.00,20,'2026-07-29 09:56:29','2026-07-29 09:56:29',64),(215,'Fingertip Pulse Oximeter','Portable fingertip pulse oximeter that accurately measures blood oxygen saturation (SpO₂) and pulse rate.',1299.00,20,'2026-07-29 09:56:29','2026-07-29 09:56:29',65),(216,'Rechargeable Smart Pulse Oximeter','Rechargeable pulse oximeter with Bluetooth connectivity and health data tracking via a mobile application.',2999.00,18,'2026-07-29 09:56:29','2026-07-29 09:56:29',65),(217,'Deluxe Medical First Aid Kit','Comprehensive first aid kit with over 100 medical supplies, ideal for home, office, travel, and outdoor activities.',1999.00,22,'2026-07-29 09:56:29','2026-07-29 09:56:29',66),(218,'Emergency Trauma First Aid Kit','Professional emergency first aid kit equipped with advanced medical supplies for handling injuries and emergencies.',3999.00,30,'2026-07-29 09:56:29','2026-07-29 09:56:29',66),(219,'Test Product','Test desc',1234.56,10,'2026-07-31 07:03:57','2026-07-31 07:03:57',67),(220,'Test Product 2','Test desc',1234.56,10,'2026-07-31 07:33:28','2026-07-31 07:33:28',1),(221,'Knee Walker','Alternative to crutches for lower leg injuries.',8999.00,20,'2026-08-04 10:29:05','2026-08-04 10:29:05',2);
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `review_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `rating` int NOT NULL,
  `comment` text,
  `is_verified_purchase` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`review_id`),
  UNIQUE KEY `uk_review_user_product` (`user_id`,`product_id`),
  KEY `fk_review_product` (`product_id`),
  CONSTRAINT `fk_review_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`),
  CONSTRAINT `fk_review_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `reviews_chk_1` CHECK ((`rating` between 1 and 5))
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (1,8,101,5,'Excellent wheelchair, very sturdy!',0,'2026-07-31 07:02:02','2026-07-31 07:02:02');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sub_category`
--

DROP TABLE IF EXISTS `sub_category`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sub_category` (
  `sub_category_id` int NOT NULL AUTO_INCREMENT,
  `category_id` int NOT NULL,
  `sub_category_name` varchar(255) NOT NULL,
  PRIMARY KEY (`sub_category_id`),
  KEY `category_id_idx` (`category_id`),
  CONSTRAINT `category_id_idx` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`)
) ENGINE=InnoDB AUTO_INCREMENT=68 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sub_category`
--

LOCK TABLES `sub_category` WRITE;
/*!40000 ALTER TABLE `sub_category` DISABLE KEYS */;
INSERT INTO `sub_category` VALUES (1,1,'Manual Wheel Chairs'),(2,1,'Electric Wheel Chairs'),(3,1,'Walkers'),(4,1,'Rollators'),(5,1,'Crutches'),(6,1,'Walking Canes'),(7,1,'Mobility Scooters'),(8,1,'Wheel Chair Accessories'),(9,2,'Artificial Legs'),(10,2,'Artificial Arms'),(11,2,'Knee Braces'),(12,2,'Ankle Supports'),(13,2,'Back Supports'),(14,2,'Neck Supports'),(15,2,'Orthopedic Insoles'),(16,3,'Hearing Aids'),(17,3,'Rechargeable Hearing Aids'),(18,3,'Hearing Aid Batteries'),(19,3,'Amplifiers'),(20,3,'Ear Protection'),(21,4,'White Canes'),(22,4,'Braille Books'),(23,4,'Braille Slates'),(24,4,'Magnifying Glasses'),(25,4,'Electronic Magnifiers'),(26,4,'Talking Watches'),(27,5,'Adaptive Spoons and Forks'),(28,5,'Easy Grip Cups'),(29,5,'Button Hooks'),(30,5,'Jar Openers'),(31,5,'Reachers And Grabbers'),(32,5,'Dressing Aids'),(33,6,'Shower Chairs'),(34,6,'Toilet Safety Rails'),(35,6,'Grab Bars'),(36,6,'Bath Benches'),(37,6,'Non Slip Mats'),(38,7,'Hospital Beds'),(39,7,'Bed Rails'),(40,7,'Patient Lifts'),(41,7,'Bedside Commodes'),(42,7,'Anti Bedsore Mattresses'),(43,8,'Therapy Bands'),(44,8,'Hand Exercisers'),(45,8,'Balance Boards'),(46,8,'Pedal Exercisers'),(47,8,'Finger Therapy Tools'),(48,9,'Wheel Chair Cushions'),(49,9,'Seat Cushions'),(50,9,'Neck Pillows'),(51,9,'Lumbar Supports'),(52,9,'Pressure Relief Cushions'),(53,10,'GPS Trackers'),(54,10,'Emergency SOS Devices'),(55,10,'Voice Assistants'),(56,10,'Smart Walking Sticks'),(57,10,'Smart Wheel Chairs'),(58,11,'Pediatric Wheel Chairs'),(59,11,'Kids Walkers'),(60,11,'Childrens Orthopedic Shoes'),(61,11,'Therapy Toys'),(62,12,'Blood Pressure Monitors'),(63,12,'Glucometers'),(64,12,'Thermometers'),(65,12,'Pulse Oximeters'),(66,12,'First Aid Kits'),(67,13,'Test Subcategory');
/*!40000 ALTER TABLE `sub_category` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_profiles`
--

DROP TABLE IF EXISTS `user_profiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_profiles` (
  `profile_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `profile_pic_url` text,
  `date_of_birth` date DEFAULT NULL,
  `gender` varchar(20) DEFAULT NULL,
  `is_email_verified` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_account_active` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`profile_id`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `fk_profile_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_profiles`
--

LOCK TABLES `user_profiles` WRITE;
/*!40000 ALTER TABLE `user_profiles` DISABLE KEYS */;
INSERT INTO `user_profiles` VALUES (1,1,'AssistiveKart Administrator',NULL,NULL,NULL,NULL,1,'2026-07-31 05:22:01','2026-07-31 05:22:01',1),(2,5,'Test User',NULL,NULL,NULL,NULL,0,'2026-07-31 05:34:43','2026-07-31 05:34:43',1),(3,6,'Test User',NULL,NULL,NULL,NULL,0,'2026-07-31 06:57:47','2026-07-31 06:57:47',1),(4,7,'u1785481121723',NULL,NULL,NULL,NULL,0,'2026-07-31 06:58:42','2026-07-31 06:58:42',1),(5,8,'r1785481322172',NULL,NULL,NULL,NULL,0,'2026-07-31 07:02:02','2026-07-31 07:02:02',1),(6,9,'p1785481343856',NULL,NULL,NULL,NULL,0,'2026-07-31 07:02:24','2026-07-31 07:02:24',1),(7,10,'p1785481365594',NULL,NULL,NULL,NULL,0,'2026-07-31 07:02:45','2026-07-31 07:02:45',1),(8,11,'p1785481393693',NULL,NULL,NULL,NULL,0,'2026-07-31 07:03:13','2026-07-31 07:03:13',1),(9,12,'PacchuA','9686216420',NULL,NULL,NULL,0,'2026-07-31 15:40:33','2026-07-31 15:40:33',1),(10,13,'pacc',NULL,NULL,NULL,NULL,0,'2026-08-03 11:25:48','2026-08-03 11:25:48',1);
/*!40000 ALTER TABLE `user_profiles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('ADMIN','CUSTOMER') NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username_UNIQUE` (`username`),
  UNIQUE KEY `email_UNIQUE` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'admin','admin@assistivekart.com','$2a$10$vPM2UPMg39mblsW3EBxq7.xRkVKi8axj7h/cOjG6OWP3.mK/T9Mzi','ADMIN',NULL,NULL),(5,'tu1785476083016','tu1785476083016@mail.com','$2a$10$lLFrBOR5NFpLZM3.g8FB/eOv3KZLBvTnj8OxMa/Xb8iSHkMeKQLru','CUSTOMER',NULL,NULL),(6,'tu1785481066923','tu1785481066923@mail.com','$2a$10$ybehumJ1wvsCqjau3W6iFuDvPOWE7ZfNbhNBPDrtqRLs3voL8yHze','CUSTOMER',NULL,NULL),(7,'u1785481121723','u1785481121723@mail.com','$2a$10$gtuOo.sb/lzvlOncYKl6I.shiItJckbLefQMEbWYqX5xXsXG61fsy','CUSTOMER',NULL,NULL),(8,'r1785481322172','r1785481322172@mail.com','$2a$10$Jstk9D1sNWIr0yGp2mYCC.jesjDNmzeCTD8OXAeGMRlKSnX8.Tkce','CUSTOMER',NULL,NULL),(9,'p1785481343856','p1785481343856@mail.com','$2a$10$rELO0ds7N.CuwkUYlay92O4RXlhaxLzCrvPUQwWyHmizkhV.NRITa','CUSTOMER',NULL,NULL),(10,'p1785481365594','p1785481365594@mail.com','$2a$10$NQg8zAEVrTtrH0tdm84V2OThgctPA1aKYoDDXU/pHxKZl4y.mmI9W','CUSTOMER',NULL,NULL),(11,'p1785481393693','p1785481393693@mail.com','$2a$10$kmb4zhl5KRyGJ.JOLWnSKe0qnqiaRdR0jpzRn.vNhiEI.2qjDC.FK','CUSTOMER',NULL,NULL),(12,'pacchu','pacchu0077@gmail.com','$2a$10$8rjafLxWzWKlZMpjm847WuSb..VSbAs5hidRT2OK.OVS5amIvyXoa','CUSTOMER',NULL,NULL),(13,'pacchua38@gmail.com','pacchua38@gmail.com','Pacchu@38','CUSTOMER',NULL,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `wishlist_items`
--

DROP TABLE IF EXISTS `wishlist_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wishlist_items` (
  `wishlist_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`wishlist_id`),
  UNIQUE KEY `uk_wishlist_user_product` (`user_id`,`product_id`),
  KEY `fk_wishlist_product` (`product_id`),
  CONSTRAINT `fk_wishlist_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`),
  CONSTRAINT `fk_wishlist_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wishlist_items`
--

LOCK TABLES `wishlist_items` WRITE;
/*!40000 ALTER TABLE `wishlist_items` DISABLE KEYS */;
/*!40000 ALTER TABLE `wishlist_items` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-08-11 20:33:52
