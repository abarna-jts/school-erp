-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 06, 2025 at 08:35 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `school_erp`
--

-- --------------------------------------------------------

--
-- Table structure for table `academic_records`
--

CREATE TABLE `academic_records` (
  `record_id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `courses_id` tinyint(4) DEFAULT NULL,
  `academic_year` varchar(20) NOT NULL,
  `standard` varchar(20) NOT NULL,
  `section` varchar(10) DEFAULT NULL,
  `roll_number` varchar(20) DEFAULT NULL,
  `result_status` enum('Pass','Fail','Promoted','Repeat') DEFAULT 'Pass',
  `remarks` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `academic_records`
--

INSERT INTO `academic_records` (`record_id`, `student_id`, `courses_id`, `academic_year`, `standard`, `section`, `roll_number`, `result_status`, `remarks`, `created_at`) VALUES
(1, 2, NULL, '2025', '1', 'B', '40730', 'Pass', NULL, '2025-05-31 06:15:24'),
(2, 3, NULL, '2025', '6', 'C', '40731', 'Pass', NULL, '2025-05-31 06:15:24'),
(3, 4, NULL, '2026', '7', 'D', '40733', 'Pass', NULL, '2025-05-31 06:15:24'),
(4, 5, NULL, '2000', '7', 'A', '12345', 'Pass', NULL, '2025-05-31 06:15:24'),
(5, 7, NULL, '2013', '8', 'Corporis c', '217', 'Pass', NULL, '2025-05-31 06:15:24'),
(6, 10, NULL, '1980', '6', 'Esse in ut', '868', 'Pass', NULL, '2025-05-31 06:15:24'),
(7, 11, NULL, '1990', '4', 'Et eos vol', '752', 'Pass', NULL, '2025-05-31 06:15:24'),
(8, 12, NULL, '1990', '6', 'Dignissimo', '235', 'Pass', NULL, '2025-05-31 06:15:24'),
(9, 15, NULL, '1974', '6', 'Iusto iure', '398', 'Pass', NULL, '2025-05-31 06:15:24'),
(10, 16, NULL, '2000', '6', 'da', '86896987', 'Pass', NULL, '2025-05-31 06:15:24'),
(11, 17, NULL, '2000', '6', 'A', '12345', 'Pass', NULL, '2025-05-31 06:15:24'),
(12, 18, NULL, '2024-2025', '10', 'A', '10A01', 'Pass', NULL, '2025-05-31 06:15:24'),
(13, 19, NULL, '2024-2025', '9', 'B', '9B02', 'Pass', NULL, '2025-05-31 06:15:24'),
(14, 21, NULL, '2024-2025', '10', 'A', '10A01', 'Pass', NULL, '2025-05-31 06:15:24'),
(15, 22, NULL, '2024-2025', '9', 'B', '9B02', 'Pass', NULL, '2025-05-31 06:15:24'),
(16, 33, NULL, '2024-2025', '10', 'A', '10A01', 'Pass', NULL, '2025-05-31 06:15:24'),
(17, 38, NULL, '2024-2027', '11', 'B', '9B04', 'Pass', NULL, '2025-05-31 06:15:24'),
(18, 143, NULL, '2023-2024', '3', 'B', '84', 'Pass', NULL, '2025-05-31 06:15:24'),
(19, 194, NULL, '2023-2024', '4', 'A', '22', 'Pass', NULL, '2025-05-31 06:15:24'),
(20, 195, NULL, '2023-2024', '2', 'B', '62', 'Pass', NULL, '2025-05-31 06:15:24'),
(21, 196, NULL, '2023-2024', '6', 'C', '57', 'Pass', NULL, '2025-05-31 06:15:24'),
(22, 197, NULL, '2023-2024', '2', 'C', '73', 'Pass', NULL, '2025-05-31 06:15:24'),
(23, 198, NULL, '2024-2025', '7', 'C', '38', 'Pass', NULL, '2025-05-31 06:15:24'),
(24, 199, NULL, '2023-2024', '6', 'B', '65', 'Pass', NULL, '2025-05-31 06:15:24'),
(25, 200, NULL, '2024-2025', '5', 'B', '93', 'Pass', NULL, '2025-05-31 06:15:24'),
(26, 201, NULL, '2024-2025', '8', 'B', '49', 'Pass', NULL, '2025-05-31 06:15:24'),
(27, 202, NULL, '2024-2025', '5', 'A', '69', 'Pass', NULL, '2025-05-31 06:15:24'),
(28, 203, NULL, '2024-2025', '2', 'A', '50', 'Pass', NULL, '2025-05-31 06:15:24'),
(29, 204, NULL, '2023-2024', '4', 'B', '52', 'Pass', NULL, '2025-05-31 06:15:24'),
(30, 205, NULL, '2023-2024', '8', 'C', '34', 'Pass', NULL, '2025-05-31 06:15:24'),
(31, 206, NULL, '2024-2025', '4', 'C', '32', 'Pass', NULL, '2025-05-31 06:15:24'),
(32, 207, NULL, '2023-2024', '8', 'C', '27', 'Pass', NULL, '2025-05-31 06:15:24'),
(33, 208, NULL, '2023-2024', '8', 'A', '65', 'Pass', NULL, '2025-05-31 06:15:24'),
(34, 209, NULL, '2024-2025', '8', 'B', '72', 'Pass', NULL, '2025-05-31 06:15:24'),
(35, 210, NULL, '2023-2024', '4', 'C', '15', 'Pass', NULL, '2025-05-31 06:15:24'),
(36, 211, NULL, '2024-2025', '3', 'B', '74', 'Pass', NULL, '2025-05-31 06:15:24'),
(37, 212, NULL, '2023-2024', '5', 'A', '16', 'Pass', NULL, '2025-05-31 06:15:24'),
(38, 213, NULL, '2024-2025', '2', 'A', '89', 'Pass', NULL, '2025-05-31 06:15:24'),
(39, 214, NULL, '2023-2024', '8', 'B', '27', 'Pass', NULL, '2025-05-31 06:15:24'),
(40, 215, NULL, '2023-2024', '6', 'B', '58', 'Pass', NULL, '2025-05-31 06:15:24'),
(41, 216, NULL, '2023-2024', '2', 'A', '29', 'Pass', NULL, '2025-05-31 06:15:24'),
(42, 217, NULL, '2024-2025', '4', 'C', '17', 'Pass', NULL, '2025-05-31 06:15:24'),
(43, 218, NULL, '2024-2025', '4', 'B', '22', 'Pass', NULL, '2025-05-31 06:15:24'),
(44, 219, NULL, '2023-2024', '4', 'C', '21', 'Pass', NULL, '2025-05-31 06:15:24'),
(45, 220, NULL, '2024-2025', '3', 'A', '93', 'Pass', NULL, '2025-05-31 06:15:24'),
(46, 221, NULL, '2023-2024', '3', 'C', '51', 'Pass', NULL, '2025-05-31 06:15:24'),
(47, 1422, NULL, '2023-2024', '3', 'C', '64', 'Pass', NULL, '2025-05-31 06:15:24'),
(48, 1423, NULL, '2023-2024', '4', 'B', '17', 'Pass', NULL, '2025-05-31 06:15:24'),
(49, 1424, NULL, '2024-2025', '2', 'B', '55', 'Pass', NULL, '2025-05-31 06:15:24'),
(50, 1425, NULL, '2024-2025', '2', 'B', '8355', 'Pass', NULL, '2025-05-31 06:15:24'),
(51, 1426, NULL, '2024-2025', '6', 'A', '58', 'Pass', NULL, '2025-05-31 06:15:24'),
(52, 1427, NULL, '2023-2024', '8', 'A', '13', 'Pass', NULL, '2025-05-31 06:15:24'),
(53, 1428, NULL, '2023-2024', '3', 'B', '98', 'Pass', NULL, '2025-05-31 06:15:24'),
(54, 1429, NULL, '2023-2024', '1', 'A', '92', 'Pass', NULL, '2025-05-31 06:15:24'),
(55, 1430, NULL, '2023-2024', '4', 'A', '88', 'Pass', NULL, '2025-05-31 06:15:24'),
(56, 1431, NULL, '2024-2025', '3', 'B', '16', 'Pass', NULL, '2025-05-31 06:15:24'),
(57, 1432, NULL, '2024-2025', '6', 'B', '11', 'Pass', NULL, '2025-05-31 06:15:24'),
(58, 1433, NULL, '2023-2024', '8', 'B', '80', 'Pass', NULL, '2025-05-31 06:15:24'),
(59, 1434, NULL, '2023-2024', '5', 'A', '48', 'Pass', NULL, '2025-05-31 06:15:24'),
(60, 1435, NULL, '2023-2024', '4', 'B', '22', 'Pass', NULL, '2025-05-31 06:15:24'),
(61, 1436, NULL, '2023-2024', '1', 'B', '44', 'Pass', NULL, '2025-05-31 06:15:24'),
(62, 1437, NULL, '2023-2024', '1', 'A', '79', 'Pass', NULL, '2025-05-31 06:15:24'),
(63, 1438, NULL, '2024-2025', '8', 'B', '54', 'Pass', NULL, '2025-05-31 06:15:24'),
(64, 1439, NULL, '2024-2025', '7', 'C', '21', 'Pass', NULL, '2025-05-31 06:15:24'),
(65, 1440, NULL, '2024-2025', '5', 'B', '31', 'Pass', NULL, '2025-05-31 06:15:24'),
(66, 1441, NULL, '2023-2024', '2', 'A', '53', 'Pass', NULL, '2025-05-31 06:15:24'),
(67, 1442, NULL, '2024-2025', '5', 'C', '69', 'Pass', NULL, '2025-05-31 06:15:24'),
(68, 1493, NULL, '2001', '6', 'Non quam e', '434', 'Pass', NULL, '2025-05-31 06:15:24'),
(69, 1494, NULL, '1976', '4', 'Pariatur V', '84', 'Pass', NULL, '2025-05-31 06:15:24'),
(70, 1495, NULL, '2006', '5', 'Alias est ', '910', 'Pass', NULL, '2025-05-31 06:15:24'),
(71, 1496, NULL, '2005', '3', 'Quia commo', '798', 'Pass', NULL, '2025-05-31 06:15:24'),
(72, 1497, NULL, '1990', '6', 'Esse beata', '497', 'Pass', NULL, '2025-05-31 06:15:24'),
(73, 1549, NULL, '2021-2022', '2', 'Facere vel', '142', 'Pass', NULL, '2025-05-31 06:15:24'),
(128, 1560, NULL, '2022-2023', '7', 'Autem labo', '755', 'Pass', NULL, '2025-05-31 08:31:18'),
(129, 1561, NULL, '2024-2025', '', 'Aute volup', '303', 'Pass', NULL, '2025-05-31 08:39:15'),
(130, 1562, NULL, '2024-2025', '', 'Itaque aut', '629', 'Pass', NULL, '2025-06-02 06:22:01'),
(131, 1563, NULL, '2020-2021', '2', 'Tempore il', '216', 'Pass', NULL, '2025-06-02 07:13:52'),
(132, 1564, NULL, '2022-2023', '', 'Pariatur R', '776', 'Pass', NULL, '2025-06-02 07:27:20'),
(133, 1565, NULL, '2024-2025', '', 'Alias dolo', '952', 'Pass', NULL, '2025-06-02 08:26:54'),
(134, 1566, NULL, '2023-2024', '1', 'A', '1234777', 'Pass', NULL, '2025-06-02 08:30:55'),
(135, 1570, NULL, '2025-2026', '10', 'A', '910017', 'Pass', NULL, '2025-06-02 08:39:37'),
(136, 1572, NULL, '2025-2026', '10', 'A', '910017', 'Pass', NULL, '2025-06-02 09:32:09'),
(137, 1573, 19, '2025-2026', '10', 'A', '910017', 'Pass', NULL, '2025-06-02 09:34:30'),
(138, 1574, NULL, '2024-2025', '3', 'Elit asper', '6', 'Pass', NULL, '2025-06-02 10:14:50'),
(139, 1579, 8, '2022-2023', '4', 'A', '325414', 'Pass', NULL, '2025-06-02 10:43:17'),
(140, 1580, 4, '2021-2022', '7', NULL, '731', 'Pass', NULL, '2025-06-02 11:29:29'),
(141, 1581, 4, '2024-2025', '13', NULL, '123456', 'Pass', NULL, '2025-06-02 11:51:06');

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` int(11) NOT NULL,
  `courses_name` varchar(100) NOT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `courses_name`, `created_at`, `updated_at`) VALUES
(1, 'Physics', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(2, 'Chemistry', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(3, 'Mathematics', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(4, 'Biology', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(5, 'Computer Science', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(6, 'English (Core/Elective)', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(7, 'Accountancy', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(8, 'Business Studies', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(9, 'Economics', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(10, 'Mathematics (Applied/Standard)', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(11, 'Informatics Practices', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(12, 'History', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(13, 'Political Science', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(14, 'Geography', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(15, 'Psychology', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(16, 'Sociology', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(17, 'Home Science', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(18, 'Fine Arts', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(19, 'Physical Education', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(20, 'Entrepreneurship', '2025-05-30 14:45:51', '2025-05-30 14:45:51'),
(21, 'Multimedia & Web Technology', '2025-05-30 14:45:51', '2025-05-30 14:45:51');

-- --------------------------------------------------------

--
-- Table structure for table `fees`
--

CREATE TABLE `fees` (
  `id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `extra_Fees` decimal(10,0) NOT NULL DEFAULT 0,
  `penalty_status` tinyint(4) DEFAULT 0,
  `standard_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `course_id` int(11) DEFAULT NULL,
  `academic_year` varchar(20) DEFAULT NULL,
  `due_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `fees`
--

INSERT INTO `fees` (`id`, `title`, `amount`, `extra_Fees`, `penalty_status`, `standard_id`, `created_at`, `updated_at`, `course_id`, `academic_year`, `due_date`) VALUES
(2, 'Exam Fees', 15000.00, 0, 0, 7, '2025-05-07 09:06:14', '2025-05-21 08:52:41', NULL, NULL, NULL),
(3, 'Book Fees', 25000.00, 200, 1, 1, '2025-05-07 09:10:24', '2025-06-03 08:51:09', NULL, NULL, NULL),
(4, 'test Fees', 2000.00, 0, 1, 6, '2025-05-17 08:51:57', '2025-06-03 08:50:55', NULL, NULL, NULL),
(5, 'test Fees', 2333.00, 122, 0, 7, '2025-05-20 12:12:29', '2025-05-20 12:12:29', NULL, NULL, NULL),
(6, 'Book Fees', 1000.00, 100, 0, 7, '2025-05-21 08:40:08', '2025-05-21 08:40:08', NULL, NULL, NULL),
(7, 'Commodo exercitation', 16.00, 83, 1, 7, '2025-05-21 08:54:08', '2025-06-03 08:49:36', NULL, NULL, NULL),
(8, 'Consequatur qui dict', 32.00, 0, 0, 7, '2025-05-21 08:57:15', '2025-05-21 08:57:15', NULL, NULL, NULL),
(9, 'testing Fees', 2000.00, 350, 0, 7, '2025-05-26 09:49:27', '2025-05-26 09:49:27', NULL, NULL, NULL),
(10, 'Cupidatat non dolor', 62.00, 55, 0, 7, '2025-05-26 10:10:02', '2025-05-26 10:10:02', NULL, NULL, NULL),
(12, 'Dummi payments', 3000.00, 100, 0, 7, '2025-05-27 07:32:18', '2025-05-27 07:32:18', NULL, NULL, NULL),
(14, 'new-one', 2000.00, 1000, 0, 1, '2025-05-27 08:48:37', '2025-05-27 08:48:37', NULL, NULL, NULL),
(15, 'school fees', 1000.00, 100, 0, 1, '2025-06-02 12:41:08', '2025-06-02 12:41:08', NULL, NULL, NULL),
(16, 'Tested fees', 2000.00, 100, 0, 3, '2025-06-03 04:40:02', '2025-06-03 04:40:02', NULL, NULL, NULL),
(17, 'Test', 200.00, 200, 0, 3, '2025-06-03 05:05:36', '2025-06-03 05:05:36', NULL, NULL, NULL),
(19, 'Test', 200.00, 200, 1, 3, '2025-06-03 05:17:25', '2025-06-03 12:21:23', 4, NULL, '2025-06-03'),
(20, 'Test', 200.00, 200, 1, 3, '2025-06-03 05:23:31', '2025-06-04 11:15:15', 1, NULL, '2025-06-25'),
(21, 'Testings', 20000.00, 98, 1, 10, '2025-06-03 05:48:27', '2025-06-03 06:07:58', 4, NULL, '2025-06-02');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `order_id` varchar(255) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `currency` varchar(10) NOT NULL,
  `receipt` varchar(255) NOT NULL,
  `status` varchar(50) NOT NULL,
  `payment_id` varchar(255) DEFAULT NULL,
  `signature` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp(),
  `students_id` int(11) DEFAULT NULL,
  `fees_id` int(11) DEFAULT NULL,
  `notes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `order_id`, `amount`, `currency`, `receipt`, `status`, `payment_id`, `signature`, `created_at`, `updated_at`, `students_id`, `fees_id`, `notes`) VALUES
(31, 'order_QYFodvrl0UUVEM', 15000.00, 'INR', 'rcpt_2_1747977913710', 'success', 'pay_QYFostSpZfd3DM', '9319369dfa348f3822b4dcf93f5d62a80cbe6b0d38962a47d681265d68cba1f5', '2025-05-23 05:25:15', '2025-05-23 05:25:44', 2, 2, '{\"fees_id\":2,\"user_id\":2}'),
(32, 'order_QYH2dcZAB57vbc', 2455.00, 'INR', 'rcpt_2_1747982229860', 'success', 'pay_QYH2q0n5PuggVT', 'fab46496b7c3d6d73de79655bbce81fcd7b812c66ba62c00da043af323b13a9b', '2025-05-23 06:37:11', '2025-05-23 06:37:37', 2, 5, '{\"fees_id\":5,\"user_id\":2}'),
(33, 'order_QYJaIiCEmand1o', 1100.00, 'INR', 'rcpt_2_1747991185344', 'created', NULL, NULL, '2025-05-23 09:06:26', NULL, 2, 6, '{\"fees_id\":6,\"user_id\":2}'),
(34, 'order_QYJkYP1RjFaCvU', 1100.00, 'INR', 'rcpt_2_1747991768391', 'success', 'pay_QYJnN2DQaQW7bG', 'b0d54326f1156fd3344c89101861f174c5fb28b36ff4d4088ecf33374481695c', '2025-05-23 09:16:08', '2025-05-23 09:19:03', 2, 6, '{\"fees_id\":6,\"user_id\":2}'),
(35, 'order_QYJte4Bx0Qq3xP', 99.00, 'INR', 'rcpt_2_1747992283740', 'created', NULL, NULL, '2025-05-23 09:24:45', NULL, 2, 7, '{\"fees_id\":7,\"user_id\":2}'),
(36, 'order_QYK7VFeijv76nR', 99.00, 'INR', 'rcpt_2_1747993071860', 'created', NULL, NULL, '2025-05-23 09:37:52', NULL, 2, 7, '{\"fees_id\":7,\"user_id\":2}'),
(37, 'order_QYK8AOIaJd27Ab', 99.00, 'INR', 'rcpt_2_1747993109502', 'created', NULL, NULL, '2025-05-23 09:38:29', NULL, 2, 7, '{\"fees_id\":7,\"user_id\":2}'),
(38, 'order_QYK8HtZb9aTE44', 32.00, 'INR', 'rcpt_2_1747993116443', 'created', NULL, NULL, '2025-05-23 09:38:36', NULL, 2, 8, '{\"fees_id\":8,\"user_id\":2}'),
(39, 'order_QYKf3xRCp3op6g', 99.00, 'INR', 'rcpt_2_1747994977220', 'created', NULL, NULL, '2025-05-23 10:09:38', NULL, 2, 7, '{\"fees_id\":7,\"user_id\":2}'),
(40, 'order_QYKtD2ZRR6oKbM', 99.00, 'INR', 'rcpt_2_1747995780752', 'success', NULL, NULL, '2025-05-23 10:23:01', '2025-05-23 12:05:20', 2, 7, '{\"fees_id\":7,\"user_id\":2}'),
(41, 'order_QYLRv5har2DoKA', 1100.00, 'INR', 'rcpt_2_1747997752251', 'created', NULL, NULL, '2025-05-23 10:55:53', NULL, 2, 6, '{\"fees_id\":6,\"user_id\":2}'),
(42, 'order_QYMqfuXKLa6SMz', 1100.00, 'INR', 'rcpt_2_1748002679707', 'created', NULL, NULL, '2025-05-23 12:18:00', NULL, 2, 6, '{\"fees_id\":6,\"user_id\":2}'),
(43, 'order_QYMrGvoRNgNVgG', 99.00, 'INR', 'rcpt_2_1748002714420', 'success', 'pay_QYMrRho0378iaM', '39cfc1b9e25faac6b679c18ae3e66737149faa2c743b2c050f1c5c6ee9ea219f', '2025-05-23 12:18:34', '2025-05-23 12:18:59', 2, 7, '{\"fees_id\":7,\"user_id\":2}'),
(44, 'order_QYRdKHEIV53dQq', 32.00, 'INR', 'rcpt_2_1748019529367', 'created', NULL, NULL, '2025-05-23 16:58:50', NULL, 2, 8, '{\"fees_id\":8,\"user_id\":2}'),
(45, 'order_QYRdZ7lJgzjLjt', 32.00, 'INR', 'rcpt_2_1748019543892', 'created', NULL, NULL, '2025-05-23 16:59:04', NULL, 2, 8, '{\"fees_id\":8,\"user_id\":2}'),
(46, 'order_QYi3Gwc4OloJlc', 32.00, 'INR', 'rcpt_2_1748077349955', 'created', NULL, NULL, '2025-05-24 09:02:31', NULL, 2, 8, '{\"fees_id\":8,\"user_id\":2}'),
(47, 'order_QYi43WyGmkrstR', 32.00, 'INR', 'rcpt_2_1748077395258', 'success', 'pay_QYi4FtkoZecn64', '6b1e95f0f30707c5b21f4ca06e5f480f677ed02bec5111aaff835bb828c78944', '2025-05-24 09:03:15', '2025-05-24 09:03:56', 2, 8, '{\"fees_id\":8,\"user_id\":2}'),
(48, 'order_QZW2p8SofvToiB', 2350.00, 'INR', 'rcpt_2_1748253404670', 'created', NULL, NULL, '2025-05-26 09:56:45', NULL, 2, 9, '{\"fees_id\":9,\"user_id\":2}'),
(49, 'order_QZW3Sn0CfuDsjL', 2350.00, 'INR', 'rcpt_2_1748253441773', 'success', 'pay_QZW3fYK9NcJWY4', 'f6c13f13271254a6ed4c6b359c35b5494d0508f146a5d54784a9aebdcceee4f3', '2025-05-26 09:57:22', '2025-05-26 09:57:48', 2, 9, '{\"fees_id\":9,\"user_id\":2}'),
(50, 'order_QZWHFn8tFub3L2', 117.00, 'INR', 'rcpt_2_1748254225150', 'created', NULL, NULL, '2025-05-26 10:10:25', NULL, 2, 10, '{\"fees_id\":10,\"user_id\":2}'),
(51, 'order_QZWJBlk3cJrU4k', 117.00, 'INR', 'rcpt_2_1748254335133', 'created', NULL, NULL, '2025-05-26 10:12:15', NULL, 2, 10, '{\"fees_id\":10,\"user_id\":2}'),
(52, 'order_QZWJM8WHwum8d7', 117.00, 'INR', 'rcpt_2_1748254344512', 'created', NULL, NULL, '2025-05-26 10:12:24', NULL, 2, 10, '{\"fees_id\":10,\"user_id\":2}'),
(53, 'order_QZWQHWKhUzPme0', 117.00, 'INR', 'rcpt_2_1748254737256', 'created', NULL, NULL, '2025-05-26 10:18:58', NULL, 2, 10, '{\"fees_id\":10,\"user_id\":2}'),
(54, 'order_QZWRdSS8vAyTQ2', 117.00, 'INR', 'rcpt_2_1748254814726', 'created', NULL, NULL, '2025-05-26 10:20:14', NULL, 2, 10, '{\"fees_id\":10,\"user_id\":2}'),
(55, 'order_QZXSYTxxvcEk1t', 117.00, 'INR', 'rcpt_2_1748258387435', 'success', 'pay_QZXSvt4SJk3TqL', 'acdd2d60bcaa709e44fe7905429606a61a8bbe6629467fe3c8bef05c7f3d8b87', '2025-05-26 11:19:48', '2025-05-26 11:20:25', 2, 10, '{\"fees_id\":10,\"user_id\":2}');

-- --------------------------------------------------------

--
-- Table structure for table `standards`
--

CREATE TABLE `standards` (
  `id` int(11) NOT NULL,
  `standard_name` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `standards`
--

INSERT INTO `standards` (`id`, `standard_name`, `created_at`, `updated_at`) VALUES
(1, '13', '2025-05-07 06:12:54', '2025-05-20 16:41:35'),
(2, '6', '2025-05-07 06:13:04', '2025-05-07 06:13:04'),
(3, '7', '2025-05-07 06:14:15', '2025-05-07 06:14:15'),
(4, '8', '2025-05-07 06:17:24', '2025-05-07 06:17:24'),
(5, '3', '2025-05-15 11:59:20', '2025-05-15 11:59:20'),
(6, '4', '2025-05-15 11:59:25', '2025-05-15 11:59:25'),
(7, '1', '2025-05-15 11:59:30', '2025-05-15 11:59:30'),
(8, '2', '2025-05-15 11:59:34', '2025-05-15 11:59:34'),
(9, '9', '2025-05-15 11:59:53', '2025-05-15 11:59:53'),
(10, '10', '2025-05-15 12:00:08', '2025-05-15 12:00:08');

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `student_id` int(11) NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `gender` enum('Male','Female','Other') NOT NULL,
  `date_of_birth` date NOT NULL,
  `blood_group` varchar(5) DEFAULT NULL,
  `nationality` varchar(50) DEFAULT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `postal_code` varchar(20) DEFAULT NULL,
  `admission_number` varchar(50) DEFAULT NULL,
  `admission_date` date NOT NULL,
  `father_name` varchar(100) DEFAULT NULL,
  `mother_name` varchar(100) DEFAULT NULL,
  `parent_occupation` varchar(100) DEFAULT NULL,
  `status` tinyint(4) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `standard_id` int(11) DEFAULT NULL,
  `upload_id` int(11) DEFAULT NULL,
  `course_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`student_id`, `first_name`, `last_name`, `gender`, `date_of_birth`, `blood_group`, `nationality`, `phone_number`, `email`, `address`, `city`, `state`, `postal_code`, `admission_number`, `admission_date`, `father_name`, `mother_name`, `parent_occupation`, `status`, `created_at`, `updated_at`, `standard_id`, `upload_id`, `course_id`) VALUES
(2, 'Sivakumar', 'B', 'Male', '2002-03-18', 'O+', 'Indian', '6374298135', 'sivakumarb3928@gmail.com', 'annai therasa street', 'chennai', 'Tamilnadu', '600074', 'ADM002', '2025-04-30', 'B.Babu', 'B.Sumathi', 'Barabarshop', 0, '2025-05-07 06:42:22', '2025-05-20 11:23:38', 7, NULL, NULL),
(3, 'Rajesh', 'R', 'Male', '2002-08-31', 'O+', 'Indian', '824870914', 'Rajesh2kkid@gmail.com', 'Kaliamman koil street', 'chennai', 'Tamilnadu', '600074', 'ADM003', '2025-06-18', 'Ramachandhiran', 'Parimala', 'Bank Officer', 0, '2025-05-07 06:44:56', '2025-05-20 11:23:09', 2, NULL, NULL),
(4, 'Kishore', 'G', 'Male', '2003-12-09', 'O+', 'Indian', '7884451413', 'kishore9187@gmail.com', 'Tambaram', 'chennai', 'Tamilnadu', '600075', 'ADM004', '2025-06-12', 'Gopinath', 'Ramya', 'Car Driver', 0, '2025-05-07 06:47:50', '2025-05-07 06:47:50', 3, NULL, NULL),
(5, 'Daniel', 'M', 'Male', '2025-05-15', 'B+', 'indian', '08754973205', 'daniel.jorimts@gmail.com', '6, First Main Road, Anna Nagar, Pammal, Chennai-600075, Tamilnadu, India', 'chennai', 'Tamil Nadu', '600075', '123', '2025-05-14', 'test', 'test', 'ff', 0, '2025-05-14 12:15:50', '2025-05-14 12:15:50', 3, NULL, NULL),
(7, 'Emmanuel', 'Shannon', 'Male', '1999-06-10', 'Aliqu', 'Perferendis aut exer', '+1 (144) 514-9196', 'kyreg@mailinator.com', 'Quasi et non qui ut ', 'Nisi voluptatem nihi', 'Magni qui aute quisq', 'Ex enim quo atque mo', '821', '2003-10-11', 'Jemima Higgins', 'Neil Welch', 'Voluptas dolor tenet', 0, '2025-05-14 12:26:54', '2025-05-14 12:26:54', 4, NULL, NULL),
(10, 'Christian', 'Simmons', 'Male', '2024-02-02', 'Dolor', 'Rem excepteur quia c', '+1 (151) 799-8425', 'nuxadojagu@mailinator.com', 'Nisi consectetur la', 'A non consectetur d', 'Nesciunt labore adi', 'Aspernatur perferend', '18', '1971-02-05', 'Aimee Barrett', 'Felicia Suarez', 'Pariatur Voluptate ', 0, '2025-05-14 18:36:56', '2025-05-14 18:36:56', 2, NULL, NULL),
(11, 'Maris', 'Wolf', 'Male', '2022-01-01', 'Solut', 'Aliquam laborum Nem', '+1 (224) 486-9351', 'guco@mailinator.com', 'Ex quis error cum se', 'Sit velit officia e', 'Perspiciatis laboru', 'Deserunt quia ea aut', '946', '2006-05-30', 'Mallory Meadows', 'Kathleen Golden', 'Ut sed deserunt do q', 0, '2025-05-14 18:37:50', '2025-05-20 11:23:54', 6, NULL, NULL),
(12, 'Eagan', 'Jensen', 'Female', '2010-03-18', 'Labor', 'In quam deleniti qua', '+1 (523) 798-4662', 'qakuwiwet@mailinator.com', 'Impedit et est solu', 'Vel suscipit maxime ', 'Ea eum assumenda cul', 'Minus enim ex illum', '996', '2018-02-14', 'Tana Ramos', 'Deacon Lindsey', 'Officia enim pariatu', 0, '2025-05-14 18:39:42', '2025-05-14 18:39:42', 2, NULL, NULL),
(15, 'Kyla', 'Valenzuela', 'Male', '2014-06-22', 'Corpo', 'Accusamus ab ducimus', '+1 (832) 323-3079', 'jurupo@mailinator.com', 'Sint dolorem nobis c', 'Dolorum nulla conseq', 'Tempora labore volup', 'Veniam perspiciatis', '539', '1977-10-19', 'Yasir Cain', 'Harlan Ellison', 'Iusto consequuntur m', 0, '2025-05-14 18:41:01', '2025-05-14 18:41:01', 2, NULL, NULL),
(16, 'Paulraj', 'pappaiah', 'Male', '0000-00-00', 'B+', 'Indian', '06374298135', 'paulraj@gmail.com', '6 First Main Road', 'chennai', 'Tamilnadu', '600075', '4354', '2025-05-14', 'test', 'mother', 'zsagdfhgdds', 0, '2025-05-14 20:38:55', '2025-05-14 20:38:55', 2, NULL, NULL),
(17, 'Daniel', 'M', 'Male', '2025-05-14', 'B+', 'indian', '08754973205', 'daniel.jorimts@gmail.com', '6, First Main Road, Anna Nagar, Pammal, Chennai-600075, Tamilnadu, India', 'chennai', 'Tamil Nadu', '600075', '', '2025-05-23', 'test', 'test', 'ff', 0, '2025-05-15 06:09:56', '2025-05-15 06:09:56', 2, NULL, NULL),
(18, 'John', 'Doe', 'Male', '2005-04-12', 'A+', 'Indian', '9876543210', 'john.doe@example.com', '123 Street Name, Locality', 'Mumbai', 'Maharashtra', '400001', 'ADM2024001', '2024-06-15', 'Michael Doe', 'Jane Doe', 'Engineer', 0, '2025-05-15 09:47:38', '2025-05-15 09:47:38', 1, NULL, NULL),
(19, 'Priya', 'Sharma', 'Female', '2006-08-25', 'B+', 'Indian', '9123456789', 'priya.sharma@example.com', '456 Avenue, Colony', 'Delhi', 'Delhi', '110001', 'ADM2024002', '2024-06-20', 'Rajesh Sharma', 'Meena Sharma', 'Doctor', 0, '2025-05-15 09:47:38', '2025-05-15 09:47:38', 2, NULL, NULL),
(21, 'John', 'Doe', 'Male', '2005-04-12', 'A+', 'Indian', '9876543210', 'john.doe@example.com', '123 Street Name, Locality', 'Mumbai', 'Maharashtra', '400001', 'ADM2024003', '2024-06-15', 'Michael Doe', 'Jane Doe', 'Engineer', 0, '2025-05-15 09:50:22', '2025-05-15 09:50:22', 1, NULL, NULL),
(22, 'Priya', 'Sharma', 'Female', '2006-08-25', 'B+', 'Indian', '9123456789', 'priya.sharma@example.com', '456 Avenue, Colony', 'Delhi', 'Delhi', '110001', 'ADM2024004', '2024-06-20', 'Rajesh Sharma', 'Meena Sharma', 'Doctor', 0, '2025-05-15 09:50:22', '2025-05-15 09:50:22', 2, NULL, NULL),
(33, 'John', 'Doe', 'Male', '2005-04-12', 'A+', 'Indian', '9876543210', 'john.doe@example.com', '123 Street Name, Locality', 'Mumbai', 'Maharashtra', '400001', 'ADM2024005', '2024-06-15', 'Michael Doe', 'Jane Doe', 'Engineer', 0, '2025-05-15 11:19:33', '2025-05-15 11:19:33', 1, NULL, NULL),
(38, 'Priya', 'Sharma', 'Female', '2006-08-27', 'B+', 'Indian', '9123456789', 'priya.sharma@example.com', '458 Avenue, Colony', 'Delhi', 'Delhi', '110003', 'ADM2024006', '2024-06-22', 'Rajesh Sharma', 'Meena Sharma', 'Doctor', 0, '2025-05-15 11:26:24', '2025-05-15 11:26:24', 4, NULL, NULL),
(143, 'Daniel', 'Thomas', 'Female', '2011-07-04', 'A-', 'Uganda', '871.273.6529x889', 'janthony@yahoo.com', '40871 Murray Circle Suite 652, Olivermouth, GA 27572', 'East Russell', 'Delaware', '52189', 'ADM1000', '2024-08-08', 'Thomas Walker', 'Amy Stevens', 'Training and development officer', 0, '2025-05-15 12:00:35', '2025-05-15 12:00:35', 7, NULL, NULL),
(194, 'Julie', 'Williams', 'Other', '2015-05-24', 'O+', 'Italy', '+1-241-176-2913x265', 'riverastefanie@gmail.com', '451 Tina Mount Apt. 089, Williamsontown, ME 41407', 'Erikatown', 'Massachusetts', '41589', 'ADM1001', '2023-08-20', 'Devin Sawyer', 'Susan Garcia', 'Equality and diversity officer', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 7, NULL, NULL),
(195, 'Scott', 'Robertson', 'Female', '2017-11-14', 'O-', 'Sao Tome and Principe', '(752)682-3594', 'bgriffin@pena.com', '09717 Adams Crest, Reyesfurt, ME 60571', 'Johnhaven', 'New Jersey', '54184', 'ADM1002', '2023-12-24', 'Christopher Lynch', 'Amy Perkins', 'Computer games developer', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 1, NULL, NULL),
(196, 'Lisa', 'Robinson', 'Male', '2015-04-27', 'B+', 'Togo', '+1-911-242-4612x7450', 'philip49@gmail.com', '7902 William Mission Apt. 650, Collinsbury, VA 85927', 'South Jacob', 'Michigan', '71766', 'ADM1003', '2024-03-31', 'Richard Lee', 'Karen Hancock', 'Administrator', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 5, NULL, NULL),
(197, 'Steven', 'Lopez', 'Female', '2008-08-13', 'A-', 'Cayman Islands', '(683)793-1521x40726', 'heidismith@hughes.com', '09790 Mason Valley, Rosstown, IN 61010', 'South Christopher', 'New Hampshire', '01035', 'ADM1004', '2024-11-23', 'Richard Watkins', 'Amy Robinson', 'Engineer, chemical', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 1, NULL, NULL),
(198, 'Susan', 'Newton', 'Female', '2012-02-01', 'A+', 'Jordan', '776.879.3410x163', 'parkerruiz@yahoo.com', '602 Carpenter Well Apt. 277, Henryland, ME 57277', 'South Bryan', 'Nevada', '89127', 'ADM1005', '2025-03-21', 'Todd Hudson', 'Miss Summer Gross', 'Interior and spatial designer', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 6, NULL, NULL),
(199, 'Erica', 'Murphy', 'Other', '2006-11-19', 'O-', 'Australia', '(602)592-9662', 'wweaver@yahoo.com', '990 Suarez Common Apt. 170, Mooneyfort, AL 67352', 'Bishopside', 'Kentucky', '18026', 'ADM1006', '2024-04-18', 'Timothy Gallagher', 'Sharon Robertson', 'Psychiatric nurse', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 6, NULL, NULL),
(200, 'Mario', 'Gray', 'Other', '2011-11-28', 'O-', 'Angola', '416-927-2234x7543', 'cwood@yahoo.com', '9644 Dunn Well, Lake Cynthia, MA 38078', 'Scottstad', 'New Mexico', '07695', 'ADM1007', '2024-06-20', 'Matthew Reese', 'Marie Moreno', 'Surveyor, building control', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 2, NULL, NULL),
(201, 'Erin', 'White', 'Other', '2013-10-27', 'AB-', 'Portugal', '600.883.9762', 'melindastokes@porter.com', '01252 Davidson Divide Suite 515, Martinburgh, MD 70009', 'South Christinabury', 'Kentucky', '67345', 'ADM1008', '2025-05-07', 'Marc Vargas', 'Casey Carney', 'Engineer, agricultural', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 10, NULL, NULL),
(202, 'Wendy', 'Sanford', 'Female', '2008-07-09', 'O-', 'Latvia', '784.795.9410', 'ryanknox@goodman.com', '3261 Donna Roads, Hillport, ND 51589', 'Johnsonbury', 'Minnesota', '45159', 'ADM1009', '2023-08-12', 'Aaron Kidd', 'Monica Petersen', 'Analytical chemist', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 6, NULL, NULL),
(203, 'Nicole', 'Martinez', 'Male', '2007-08-15', 'A-', 'Kuwait', '001-782-027-3601x200', 'james44@ross-wheeler.info', '71394 Robert Prairie, Baileyview, AZ 35441', 'Griffinmouth', 'West Virginia', '58903', 'ADM1010', '2023-10-08', 'Mr. Michael Jordan', 'Anna Moore', 'Designer, industrial/product', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 1, NULL, NULL),
(204, 'Steven', 'Silva', 'Female', '2015-04-20', 'A-', 'Saint Vincent and the Grenadines', '+1-568-805-1156x1761', 'amanda23@gmail.com', '1267 Davenport Circle, Greeneborough, WY 57902', 'Booneville', 'Iowa', '17475', 'ADM1011', '2024-11-25', 'Justin Lee', 'Rachel Gill', 'Air cabin crew', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 3, NULL, NULL),
(205, 'James', 'Campbell', 'Female', '2015-05-14', 'O-', 'Sri Lanka', '+1-527-885-5810', 'watsonrebecca@mack.net', '87428 Joseph Vista Apt. 028, West Lynn, FL 23705', 'Lake Dianaside', 'Wyoming', '68171', 'ADM1012', '2023-11-29', 'Timothy Chavez', 'Mrs. Nicole Coleman', 'Scientist, biomedical', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 7, NULL, NULL),
(206, 'Connie', 'Jackson', 'Male', '2009-05-11', 'AB+', 'Georgia', '(399)975-8520', 'daltonmedina@gmail.com', '915 Valerie Motorway Apt. 060, West Megan, NE 55884', 'Brooksland', 'Connecticut', '63033', 'ADM1013', '2024-05-01', 'Mark Edwards', 'Brooke Johnson', 'Dancer', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 2, NULL, NULL),
(207, 'Francisco', 'Fisher', 'Female', '2010-06-11', 'O-', 'Montserrat', '164-065-7649', 'courtneydavis@davis.com', '42435 Steven Spring Suite 591, Port Monicaton, NV 09788', 'Williamsland', 'Utah', '61975', 'ADM1014', '2024-12-01', 'Antonio Marsh', 'Amanda Washington', 'Media buyer', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 5, NULL, NULL),
(208, 'Ashley', 'Brandt', 'Female', '2013-09-06', 'A-', 'Puerto Rico', '+1-028-800-6316x3937', 'anthonymurray@hotmail.com', '925 Stevens Mill Apt. 706, North Kimberlybury, FL 85652', 'New Lanceland', 'Arizona', '92027', 'ADM1015', '2024-10-03', 'Jason Conway', 'Amanda Miller', 'Hotel manager', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 7, NULL, NULL),
(209, 'Marcus', 'Clay', 'Female', '2006-08-23', 'O-', 'Korea', '001-349-425-9639x604', 'jonathanparks@roberts.com', '254 Carter Drive Apt. 783, Holmesport, AL 46944', 'Port Elizabeth', 'Nebraska', '18345', 'ADM1016', '2024-01-28', 'Joseph Martinez', 'Susan Riley', 'Biomedical scientist', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 8, NULL, NULL),
(210, 'Mark', 'Clark', 'Female', '2006-11-08', 'B-', 'Spain', '1857664662', 'ngarza@gmail.com', '5459 Cassandra Throughway Apt. 774, Maryland, NV 14180', 'East Tammybury', 'Washington', '11030', 'ADM1017', '2025-05-10', 'Joseph Ray', 'Lisa Alvarado', 'Politician\'s assistant', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 9, NULL, NULL),
(211, 'Jenna', 'Rice', 'Female', '2009-03-02', 'B+', 'Philippines', '001-073-828-9904', 'pamelaburke@hotmail.com', '171 Dalton Key Suite 196, Michellefurt, MA 99180', 'West Cody', 'Michigan', '74966', 'ADM1018', '2023-06-17', 'Eric Shaw', 'Kimberly Payne', 'English as a second language teacher', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 4, NULL, NULL),
(212, 'Robin', 'Hicks', 'Other', '2015-07-02', 'B+', 'Morocco', '088-123-9296x26444', 'hernandezkeith@hotmail.com', '6288 Garrett Pine, Lewismouth, GA 16789', 'Bennettmouth', 'Connecticut', '62014', 'ADM1019', '2023-05-22', 'Tanner Shaw', 'Ms. Tara Rowe', 'Contractor', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 3, NULL, NULL),
(213, 'Jennifer', 'Salazar', 'Male', '2010-09-16', 'A+', 'Liechtenstein', '+1-129-496-2687x8673', 'anthonyjohnson@hotmail.com', '358 Timothy Springs, North Courtneyberg, AL 29250', 'Jacquelinefort', 'Nebraska', '84380', 'ADM1020', '2023-12-31', 'Jeff Mack', 'Jasmine Stephenson', 'Print production planner', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 10, NULL, NULL),
(214, 'Nathan', 'Rodriguez', 'Male', '2019-10-28', 'B-', 'Mauritius', '659-855-6327x85414', 'jmcdonald@hotmail.com', '16065 Lane Prairie Suite 459, Mathewsmouth, NV 81440', 'South Taylorfort', 'Arkansas', '83347', 'ADM1021', '2024-05-18', 'Patrick Brown', 'Michele Callahan', 'Human resources officer', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 2, NULL, NULL),
(215, 'Matthew', 'Torres', 'Other', '2016-01-30', 'B+', 'Gabon', '+1-003-847-4329x729', 'ilarson@dunlap.com', '0277 Michael Expressway Suite 585, Heatherton, MN 84808', 'Port Andrea', 'Nevada', '79567', 'ADM1022', '2023-09-03', 'Aaron Wood', 'Danielle Nichols', 'Race relations officer', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 2, NULL, NULL),
(216, 'Cynthia', 'Johnson', 'Other', '2012-09-27', 'O-', 'United Arab Emirates', '359-222-3597x5579', 'ijackson@gmail.com', '93462 Justin Shore, Randolphborough, KS 09259', 'Lake Alyssaburgh', 'Wyoming', '07474', 'ADM1023', '2023-12-29', 'Joseph Mcbride', 'Regina Cowan', 'Geophysical data processor', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 3, NULL, NULL),
(217, 'Amber', 'Morton', 'Female', '2018-08-22', 'AB-', 'France', '+1-895-795-0921x683', 'hernandezdonald@webster.com', '85096 Smith Dam Suite 146, Lake Matthew, NE 69062', 'North Audrey', 'Vermont', '08138', 'ADM1024', '2023-07-24', 'Derek Cardenas', 'Bailey Carter', 'Medical sales representative', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 8, NULL, NULL),
(218, 'Valerie', 'Mills', 'Male', '2008-09-09', 'O-', 'Mauritius', '(009)278-5353', 'tdawson@smith.info', '167 Long Street, Amyport, WI 24092', 'Cathyton', 'Wisconsin', '95602', 'ADM1025', '2024-03-05', 'Tracy Mccoy', 'Casey Allen', 'Phytotherapist', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 6, NULL, NULL),
(219, 'Jessica', 'West', 'Female', '2017-10-15', 'A+', 'New Caledonia', '224.849.6491x181', 'lbutler@turner-lewis.net', '7099 Amy Port Suite 646, Martinport, IN 49409', 'Aguirrechester', 'Delaware', '25961', 'ADM1026', '2023-10-23', 'David Stone', 'Kristen Morgan', 'Recruitment consultant', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 3, NULL, NULL),
(220, 'Miguel', 'Meyers', 'Other', '2018-07-23', 'O-', 'Guam', '+1-703-524-7224x1435', 'michael51@garcia-jones.com', '514 Kerr Knolls Suite 609, East Amy, MN 67586', 'Barberborough', 'Ohio', '61424', 'ADM1027', '2024-06-29', 'Robert Johnson', 'Joan Gamble', 'Information systems manager', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 7, NULL, NULL),
(221, 'Justin', 'Foster', 'Other', '2010-08-17', 'AB-', 'Switzerland', '001-237-541-6916x459', 'ijarvis@gmail.com', '3865 Lee Locks Apt. 607, Coreytown, OR 53567', 'West Lisaside', 'Minnesota', '54304', 'ADM1028', '2024-01-17', 'Nathan Ross', 'Alexandra Beasley', 'Risk manager', 0, '2025-05-16 15:40:45', '2025-05-16 15:40:45', 7, NULL, NULL),
(1422, 'Angelica', 'Randall', 'Other', '2012-01-07', 'B-', 'Russian Federation', '(864)387-3345x460', 'ibrady@rodriguez.com', '8248 Cook Stream Apt. 255, New Courtney, NJ 37840', 'Lisaview', 'Alabama', '71108', 'ADM1029', '2024-04-06', 'Austin Clarke', 'Mrs. Tracie Boyd', 'Software engineer', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 1, NULL, NULL),
(1423, 'Cynthia', 'Mckinney', 'Female', '2010-10-06', 'O-', 'Ukraine', '+1-213-962-6311x257', 'carlos38@davis.com', '964 Dudley Plaza, Davisport, MT 26742', 'North Jacobberg', 'Utah', '51603', 'ADM1030', '2023-09-24', 'Guy Goodwin', 'Susan Monroe', 'Insurance underwriter', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 3, NULL, NULL),
(1424, 'Ricardo', 'Wong', 'Male', '2014-03-22', 'A-', 'Malta', '001-210-770-6734x384', 'royosborn@yahoo.com', '70440 Huynh Keys, Kevinport, NH 41386', 'Nealberg', 'Wyoming', '78154', 'ADM1031', '2023-10-04', 'Benjamin Simmons', 'Angela Boyd', 'Dance movement psychotherapist', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 2, NULL, NULL),
(1425, 'Kurt', 'Turner', 'Other', '2011-11-16', 'A-', 'Canada', '001-159-618-4011x836', 'richardfarmer@cooper.com', '762 Schultz Station Suite 283, West Jeffrey, MD 48192', 'Port Patrickland', 'Illinois', '26613', 'ADM1032', '2024-01-18', 'Howard Hurst', 'Julia Martinez', 'Surveyor, insurance', 0, '2025-05-17 05:54:37', '2025-05-21 04:52:18', 10, NULL, NULL),
(1426, 'Rebecca', 'Jones', 'Male', '2010-11-10', 'AB-', 'Mayotte', '9974905490', 'william46@burns-miller.com', '50146 Erin Points, Acevedohaven, WV 27095', 'South Mark', 'South Dakota', '73464', 'ADM1033', '2024-04-04', 'David Wright', 'Deanna Harrison', 'Engineer, site', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 9, NULL, NULL),
(1427, 'Jennifer', 'Gomez', 'Other', '2020-05-03', 'AB-', 'Netherlands', '647-569-5519x079', 'murphychristine@hotmail.com', '656 Briana Landing, East Gregoryton, CA 47293', 'New Stephaniebury', 'Tennessee', '86416', 'ADM1034', '2023-06-07', 'Nicholas Kane', 'Denise Martin', 'Stage manager', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 9, NULL, NULL),
(1428, 'Margaret', 'Bauer', 'Male', '2010-12-14', 'AB+', 'Montserrat', '(125)864-2123', 'kristin76@gmail.com', '761 Marie Wall Suite 715, Amyton, SD 85904', 'Beckerberg', 'Georgia', '87137', 'ADM1035', '2024-05-09', 'Michael Conley', 'Katie Kennedy', 'Chemical engineer', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 7, NULL, NULL),
(1429, 'Matthew', 'Cooper', 'Female', '2007-06-03', 'B-', 'Barbados', '747-876-6967x804', 'wporter@johnston.com', 'USNV Garcia, FPO AP 33964', 'Port Amandaside', 'Virginia', '57227', 'ADM1036', '2024-04-27', 'Jonathan Carter', 'Brooke Porter', 'Statistician', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 10, NULL, NULL),
(1430, 'Victor', 'Bates', 'Female', '2010-09-30', 'AB+', 'Benin', '(196)627-4034x58486', 'fsimon@heath.org', '4311 Catherine Lodge, New Paulside, CT 45963', 'West Michaelfurt', 'Ohio', '40776', 'ADM1037', '2024-10-31', 'Andrew Walker', 'Kelly Fletcher', 'Diagnostic radiographer', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 7, NULL, NULL),
(1431, 'Wanda', 'Tucker', 'Other', '2018-10-16', 'O+', 'Tonga', '5772455470', 'bthornton@phillips-mason.com', '08069 Bradford Lodge, West Tracyport, MI 21992', 'Benjaminshire', 'Illinois', '26146', 'ADM1038', '2025-02-07', 'Anthony Ramirez', 'Michelle Riley DDS', 'Nurse, learning disability', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 8, NULL, NULL),
(1432, 'Stephanie', 'Shields', 'Male', '2014-11-23', 'A-', 'Egypt', '+1-737-566-1254', 'anthonyhughes@cameron-russell.com', '1728 Daniel Corner, North Jamie, AL 60439', 'West Michelle', 'Oklahoma', '98849', 'ADM1039', '2024-01-01', 'John Shah', 'Lindsey Nelson', 'Veterinary surgeon', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 5, NULL, NULL),
(1433, 'Jonathan', 'Rhodes', 'Other', '2008-12-31', 'B-', 'French Southern Territories', '(284)406-8249', 'zhorton@olsen-brandt.com', '55786 Knight Crossroad Suite 268, Montoyaside, OH 45999', 'Taylorfurt', 'Arizona', '70281', 'ADM1040', '2024-11-17', 'Matthew Garcia', 'Jessica Owens', 'Customer service manager', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 1, NULL, NULL),
(1434, 'Melissa', 'Benson', 'Other', '2008-06-13', 'O-', 'Botswana', '6173680420', 'gregorysellers@gmail.com', '5571 Powell Plains Apt. 642, Tonyachester, RI 25930', 'Olsonmouth', 'Washington', '12667', 'ADM1041', '2024-01-04', 'Robert West', 'Sabrina Williams', 'Logistics and distribution manager', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 7, NULL, NULL),
(1435, 'Kaylee', 'Estrada', 'Other', '2007-08-16', 'A-', 'Sweden', '3978860276', 'gentryjustin@gmail.com', '0491 Baker Island Apt. 566, Carlmouth, MT 51061', 'Walshview', 'Kentucky', '85099', 'ADM1042', '2025-01-21', 'Ryan Smith', 'Angela Smith', 'Chartered certified accountant', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 6, NULL, NULL),
(1436, 'Jonathan', 'Nixon', 'Male', '2007-10-13', 'O-', 'Norway', '001-341-264-5675x155', 'heidiramos@hotmail.com', '92864 Davis Cape Suite 453, Smithberg, TX 07871', 'North Emma', 'Montana', '52745', 'ADM1043', '2024-05-04', 'William Mitchell', 'Jessica Martinez', 'Sports coach', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 5, NULL, NULL),
(1437, 'Sandra', 'Parks', 'Male', '2015-11-19', 'B-', 'Fiji', '001-219-192-4985', 'jerickson@gmail.com', '3952 Vasquez Motorway, Lake Anthony, WI 99438', 'Port Glenn', 'Wisconsin', '13492', 'ADM1044', '2023-06-11', 'Shane Sloan', 'Christina Hansen', 'Agricultural consultant', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 2, NULL, NULL),
(1438, 'Timothy', 'Perez', 'Other', '2014-12-27', 'B-', 'Armenia', '(931)161-0039x6793', 'cmcmillan@gmail.com', '02864 Flynn Valleys Suite 971, Natalieburgh, RI 57043', 'West Raymondside', 'New Mexico', '49050', 'ADM1045', '2023-11-11', 'Patrick Turner', 'Nicole Nguyen', 'Insurance broker', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 2, NULL, NULL),
(1439, 'Kristen', 'Harris', 'Male', '2015-08-25', 'A-', 'Dominican Republic', '+1-116-681-7506x497', 'david30@gmail.com', 'Unit 4709 Box 7874, DPO AP 77020', 'Lake Josephmouth', 'North Carolina', '28416', 'ADM1046', '2025-03-24', 'Mr. Ian Quinn', 'Jennifer Murphy', 'Copywriter, advertising', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 1, NULL, NULL),
(1440, 'Michael', 'Mejia', 'Female', '2017-11-07', 'O+', 'Nauru', '+1-627-851-0037x3390', 'stevenjohnson@gmail.com', '1808 Brown Divide, Williamsonmouth, AR 70729', 'Juanside', 'Montana', '67046', 'ADM1047', '2024-06-25', 'Gary Anderson', 'Amber Smith', 'Lexicographer', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 10, NULL, NULL),
(1441, 'Adam', 'Marsh', 'Female', '2015-08-16', 'A+', 'New Caledonia', '295.264.1330', 'brenda73@yahoo.com', '0053 Jerry Street Apt. 482, Mortonside, CO 79894', 'Garciabury', 'Illinois', '75855', 'ADM1048', '2025-02-23', 'Jeffery Garza', 'Jacqueline Nelson', 'Nature conservation officer', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 1, NULL, NULL),
(1442, 'Danielle', 'Martin', 'Male', '2011-10-27', 'O+', 'Bouvet Island (Bouvetoya)', '500-421-9012', 'williamsjon@crawford-turner.com', '6661 Cisneros Falls, Michellemouth, KS 22126', 'North Joan', 'Massachusetts', '45299', 'ADM1049', '2023-10-09', 'Carl Williams', 'Patricia Ford', 'Theme park manager', 0, '2025-05-17 05:54:37', '2025-05-17 05:54:37', 8, NULL, NULL),
(1493, 'Acton', 'Burke', 'Male', '2002-01-06', 'Solut', 'Molestiae et sequi m', '+1 (483) 211-3388', 'nuwo@mailinator.com', 'Qui est nisi recusan', 'Molestiae voluptatum', 'Proident et unde qu', 'Voluptas soluta quos', '444', '1996-11-14', 'Melanie Landry', 'Lacy Moore', 'Maxime quasi illo mo', 0, '2025-05-20 10:00:57', '2025-05-20 10:00:57', 2, NULL, NULL),
(1494, 'Christian', 'Hahn', 'Female', '2023-08-12', 'Ad se', 'Consectetur cum impe', '+1 (492) 505-5729', 'wugikys@mailinator.com', 'Sequi qui mollit adi', 'Tenetur eveniet dui', 'Consectetur nobis hi', 'Sed sit voluptatibu', '552', '1988-06-03', 'Gil Ratliff', 'Berk Wilkins', 'Modi quisquam corpor', 0, '2025-05-20 10:03:01', '2025-05-20 10:03:01', 6, NULL, NULL),
(1495, 'Christian', 'Donaldson', 'Male', '2002-07-19', 'Sed a', 'Enim dolore consequu', '+1 (635) 168-8632', 'fixufifos@mailinator.com', 'Aut asperiores numqu', 'Aut eius quos velit ', 'Laudantium cumque n', 'Temporibus suscipit ', '352', '1995-09-11', 'Joshua Farrell', 'Myra Hansen', 'Nulla blanditiis hic', 0, '2025-05-20 10:03:53', '2025-05-20 10:03:53', 1, NULL, NULL),
(1496, 'Xavier', 'Andrews', 'Female', '2007-02-09', 'Facil', 'Sunt rerum laboris i', '+1 (566) 766-9488', 'daxezur@mailinator.com', 'Beatae porro sed neq', 'Placeat obcaecati q', 'Aut maiores deserunt', 'Natus non vel sed as', '305', '1989-08-05', 'Howard Burke', 'Unity Hughes', 'Quis rerum sunt asp', 0, '2025-05-20 10:34:32', '2025-05-20 10:34:32', 5, NULL, NULL),
(1497, 'Daria', 'Petty', 'Female', '2017-08-09', 'Ad od', 'Non necessitatibus a', '+1 (393) 803-1786', 'majyvexipa@mailinator.com', 'Laborum amet quaera', 'Placeat error rerum', 'Enim fuga Nihil id', 'Corrupti quia quos ', '11', '1980-01-29', 'Barclay Everett', 'Ivy Wong', 'Eum irure corrupti ', 0, '2025-05-20 11:26:12', '2025-05-20 11:26:12', 2, NULL, NULL),
(1549, 'Elaine', 'Benjamin', 'Male', '1993-04-21', 'Ullam', 'Amet totam ut sequi', '+1 (197) 498-7888', 'jovyguke@mailinator.com', 'Ipsum ipsum offici', 'Neque sit temporibu', 'Possimus sit eveni', 'Ipsa amet sunt si', '15', '1970-07-29', 'Carissa Howard', 'Colin Orr', 'Possimus est molest', 0, '2025-05-31 05:32:31', '2025-05-31 05:32:31', 8, NULL, NULL),
(1550, 'Roanna', 'Carroll', 'Male', '1991-02-19', 'At en', 'Excepteur debitis do', '+1 (837) 882-9685', 'rudenykylu@mailinator.com', 'Dolor repellendus V', 'Nostrud aute nulla v', 'Dolor exercitationem', 'Qui accusantium veli', '287', '2016-01-19', 'Anjolie Beasley', 'Hope Potts', 'Ea voluptatem Offic', 0, '2025-05-31 07:06:40', '2025-05-31 07:06:40', 3, NULL, NULL),
(1552, 'Roanna', 'Carroll', 'Male', '1991-02-19', 'At en', 'Excepteur debitis do', '+1 (837) 882-9685', 'rudenykylu@mailinator.com', 'Dolor repellendus V', 'Nostrud aute nulla v', 'Dolor exercitationem', 'Qui accusantium veli', '2800', '2016-01-19', 'Anjolie Beasley', 'Hope Potts', 'Ea voluptatem Offic', 0, '2025-05-31 07:08:26', '2025-05-31 07:08:26', 3, NULL, NULL),
(1554, 'Roanna', 'Carroll', 'Male', '1991-02-19', 'At en', 'Excepteur debitis do', '+1 (837) 882-9685', 'rudenykylu@mailinator.com', 'Dolor repellendus V', 'Nostrud aute nulla v', 'Dolor exercitationem', 'Qui accusantium veli', '28000', '2016-01-19', 'Anjolie Beasley', 'Hope Potts', 'Ea voluptatem Offic', 0, '2025-05-31 07:10:50', '2025-05-31 07:10:50', 3, NULL, NULL),
(1558, 'Roanna', 'Carroll', 'Male', '1991-02-19', 'At en', 'Excepteur debitis do', '+1 (837) 882-9685', 'rudenykylu@mailinator.com', 'Dolor repellendus V', 'Nostrud aute nulla v', 'Dolor exercitationem', 'Qui accusantium veli', '280000', '2016-01-19', 'Anjolie Beasley', 'Hope Potts', 'Ea voluptatem Offic', 0, '2025-05-31 08:29:29', '2025-05-31 08:29:29', 3, NULL, NULL),
(1560, 'Roanna', 'Carroll', 'Male', '1991-02-19', 'At en', 'Excepteur debitis do', '+1 (837) 882-9685', 'rudenykylu@mailinator.com', 'Dolor repellendus V', 'Nostrud aute nulla v', 'Dolor exercitationem', 'Qui accusantium veli', '280001', '2016-01-19', 'Anjolie Beasley', 'Hope Potts', 'Ea voluptatem Offic', 0, '2025-05-31 08:31:18', '2025-05-31 08:31:18', 3, NULL, NULL),
(1561, 'Hedley', 'Craig', 'Male', '1999-11-15', 'Incid', 'Rem ut duis eu vel', '+1 (672) 427-4238', 'biqam@mailinator.com', 'Quod est duis dolore', 'Consectetur sit aut', 'Aut quidem labore do', 'Aute qui consequatur', '349', '1999-02-13', 'Armand Orr', 'Guy Matthews', 'Ratione ex nulla eni', 0, '2025-05-31 08:39:15', '2025-05-31 08:39:15', NULL, NULL, NULL),
(1562, 'Nomlanga', 'Little', '', '2024-07-29', 'Illo ', 'Delectus dolor qui ', '+1 (627) 824-9844', 'hafevizevo@mailinator.com', 'Nostrum et aspernatu', 'Elit culpa qui quod', 'Et magnam praesentiu', 'Repellendus Dolore ', '735', '1981-08-13', 'Ciara Ramsey', 'Kasimir Joyce', 'Soluta blanditiis ma', 0, '2025-06-02 06:22:01', '2025-06-02 06:22:01', NULL, NULL, NULL),
(1563, 'Dai', 'Cannon', 'Male', '2024-12-23', 'Obcae', 'Quis ipsum nesciunt', '+1 (633) 577-4034', 'vivyvopob@mailinator.com', 'Voluptatem Lorem te', 'Quisquam nihil volup', 'Duis saepe sed volup', 'Possimus labore aut', '145', '1985-11-15', 'Lucius Savage', 'Portia Wallace', 'Beatae deserunt dolo', 0, '2025-06-02 07:13:51', '2025-06-02 07:13:51', 8, NULL, NULL),
(1564, 'Michelle', 'Duffy', '', '2010-10-25', 'Numqu', 'Culpa sint exercitat', '+1 (309) 529-4507', 'nylirobeqy@mailinator.com', 'Possimus ullamco no', 'Nesciunt eu ducimus', 'Molestiae tenetur et', 'Deleniti qui eu quo ', '430', '2004-04-22', 'Yuri Buckley', 'Rahim Arnold', 'Ut deleniti consequu', 0, '2025-06-02 07:27:20', '2025-06-02 07:27:20', NULL, NULL, NULL),
(1565, 'Claire', 'Ward', 'Male', '1977-12-19', 'Susci', 'Saepe aliquam in dol', '+1 (254) 217-8793', 'hylawiny@mailinator.com', 'Rerum inventore cum ', 'Labore sed non conse', 'Officiis deserunt ip', 'Dignissimos maxime d', '615', '2010-02-07', 'Norman Bryant', 'Emmanuel Klein', 'Rerum omnis ipsa vo', 0, '2025-06-02 08:26:54', '2025-06-02 08:26:54', NULL, NULL, NULL),
(1566, 'Daniel', 'M', 'Male', '2025-06-17', 'B+', 'indian', '08754973205', 'daniel.jorimts@gmail.com', '6, First Main Road, Anna Nagar, Pammal, Chennai-600075, Tamilnadu, India', 'chennai', 'Tamil Nadu', '600075', 'ADM00121', '2025-06-18', 'Rameshkumar', 'Lacy Moore', 'Biryaniorder', 0, '2025-06-02 08:30:55', '2025-06-02 08:30:55', 7, NULL, NULL),
(1570, 'Daniel', 'Max', 'Male', '1998-08-17', 'B+', 'indian', '8754973205', 'daniel.jorimts@gmail.com', '6, First Main Road, Anna Nagar, Pammal, Chennai-600075, Tamilnadu, India', 'chennai', 'Tamil Nadu', '600075', '28000111', '2025-05-14', 'test', 'test', 'Biryaniorder', 0, '2025-06-02 08:39:37', '2025-06-02 08:39:37', 10, NULL, NULL),
(1572, 'Daniel', 'Max', 'Male', '1998-08-17', 'B+', 'indian', '8754973205', 'daniel.jorimts@gmail.com', '6, First Main Road, Anna Nagar, Pammal, Chennai-600075, Tamilnadu, India', 'chennai', 'Tamil Nadu', '600075', '2800011', '2025-05-14', 'test', 'test', 'Biryaniorder', 0, '2025-06-02 09:32:09', '2025-06-02 09:32:09', 10, NULL, NULL),
(1573, 'Daniel', 'Max', 'Male', '1998-08-17', 'B+', 'indian', '8754973205', 'daniel.jorimts@gmail.com', '6, First Main Road, Anna Nagar, Pammal, Chennai-600075, Tamilnadu, India', 'chennai', 'Tamil Nadu', '600075', '28001', '2025-05-14', 'test', 'test', 'Biryaniorder', 0, '2025-06-02 09:34:30', '2025-06-02 09:34:30', 10, NULL, NULL),
(1574, 'Idola', 'Wilder', 'Male', '2012-11-17', 'Esse ', 'Consectetur cillum ', '+1 (629) 191-7563', 'myvi@mailinator.com', 'Provident ullam ut ', 'Ad sunt ut ipsum sed', 'Voluptate voluptatem', 'Error fugiat dolore', '428', '1993-03-25', 'Orli Gentry', 'Summer Martin', 'Saepe laboris neque ', 0, '2025-06-02 10:14:50', '2025-06-02 10:14:50', 5, NULL, NULL),
(1579, 'daniel', 'max', 'Male', '1998-08-17', 'B+', 'indian', '8754973205', 'daniel.jorimts@gmail.com', '10-0church street', 'tirunelvali', 'Tamil Nadu', '627151', 'ADM10323', '2025-05-14', 'Rameshkumar', 'Myra Hansen', 'Maxime quasi illo mo', 0, '2025-06-02 10:43:17', '2025-06-02 10:43:17', 6, NULL, NULL),
(1580, 'Baxter', 'Warren', 'Male', '1979-03-30', 'A+', 'Quo atque expedita c', '5457575757', 'nobymaxilu@mailinator.com', 'Est amet saepe sun', 'Nam suscipit officia', 'Voluptate aute asper', '545454', '270', '2003-02-07', 'Melinda Lang', 'Macon Dalton', 'Voluptatem voluptas', 0, '2025-06-02 11:29:29', '2025-06-02 11:29:29', 3, NULL, NULL),
(1581, 'Vasim', 'K', 'Male', '2020-07-15', 'B+', 'indian', '8754973205', 'daniel.jorimts@gmail.com', '6, First Main Road, Anna Nagar, Pammal, Chennai-600075, Tamilnadu, India', 'chennai', 'Tamil Nadu', '600075', 'ADM10044', '2025-05-22', 'Rameshkumar', 'test', 'Biryaniorder', 0, '2025-06-02 11:51:06', '2025-06-02 11:51:06', 1, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `student_fees`
--

CREATE TABLE `student_fees` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `fee_id` int(11) NOT NULL,
  `academic_year` varchar(20) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `paid_amount` decimal(10,2) DEFAULT 0.00,
  `balance_amount` decimal(10,2) GENERATED ALWAYS AS (`total_amount` - `paid_amount`) STORED,
  `payment_status` enum('Paid','Unpaid','Partial') DEFAULT 'Unpaid',
  `payment_date` date DEFAULT NULL,
  `payment_mode` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `penalty_amount` decimal(10,2) DEFAULT 0.00,
  `penalty_applied` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tokens`
--

CREATE TABLE `tokens` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `token` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `expires_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `uploads`
--

CREATE TABLE `uploads` (
  `id` int(11) NOT NULL,
  `filename` varchar(255) DEFAULT NULL,
  `upload_date` datetime DEFAULT current_timestamp(),
  `inserted_rows` int(11) DEFAULT NULL,
  `failed_rows` int(11) DEFAULT NULL,
  `uploaded_by` int(11) DEFAULT NULL,
  `upload_time` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `uploads`
--

INSERT INTO `uploads` (`id`, `filename`, `upload_date`, `inserted_rows`, `failed_rows`, `uploaded_by`, `upload_time`) VALUES
(1, 'sample_50_students.xlsx', '2025-05-16 21:10:45', NULL, NULL, NULL, '2025-05-16 21:20:17'),
(2, 'sample_50_students.xlsx', '2025-05-16 21:13:42', NULL, NULL, NULL, '2025-05-16 21:20:17'),
(3, '1747410623864-sample_50_students.xlsx', '2025-05-16 21:20:23', NULL, NULL, NULL, '2025-05-16 21:20:23'),
(4, 'sample_50_students.xlsx', '2025-05-16 21:44:04', 0, 50, NULL, '2025-05-16 21:44:04'),
(5, 'sample_50_students.xlsx', '2025-05-16 21:50:17', 0, 50, NULL, '2025-05-16 21:50:17'),
(6, 'sample_50_students.xlsx', '2025-05-16 21:51:49', 0, 50, NULL, '2025-05-16 21:51:49'),
(7, 'sample_50_students.xlsx', '2025-05-16 21:52:38', 0, 50, NULL, '2025-05-16 21:52:38'),
(8, 'sample_50_students.xlsx', '2025-05-16 21:54:21', 0, 50, NULL, '2025-05-16 21:54:21'),
(9, 'sample_50_students.xlsx', '2025-05-16 21:56:01', 0, 50, NULL, '2025-05-16 21:56:01'),
(10, 'sample_50_students.xlsx', '2025-05-16 21:57:11', 0, 50, NULL, '2025-05-16 21:57:11'),
(11, 'sample_50_students.xlsx', '2025-05-16 21:57:43', 0, 50, NULL, '2025-05-16 21:57:43'),
(12, 'sample_50_students.xlsx', '2025-05-16 22:02:34', 0, 50, NULL, '2025-05-16 22:02:34'),
(13, 'sample_50_students.xlsx', '2025-05-16 22:02:52', 0, 50, NULL, '2025-05-16 22:02:52'),
(14, 'sample_50_students.xlsx', '2025-05-16 22:09:10', 0, 50, NULL, '2025-05-16 22:09:10'),
(15, 'sample_50_students.xlsx', '2025-05-16 22:12:07', 0, 50, NULL, '2025-05-16 22:12:07'),
(16, 'sample_50_students.xlsx', '2025-05-16 22:15:25', 0, 50, NULL, '2025-05-16 22:15:25'),
(17, 'sample_50_students.xlsx', '2025-05-16 22:17:26', 0, 50, NULL, '2025-05-16 22:17:26'),
(18, 'sample_50_students.xlsx', '2025-05-16 22:21:14', 0, 50, NULL, '2025-05-16 22:21:14'),
(19, 'sample_50_students.xlsx', '2025-05-16 22:22:46', 0, 50, NULL, '2025-05-16 22:22:46'),
(20, 'sample_50_students.xlsx', '2025-05-16 22:27:07', 0, 50, NULL, '2025-05-16 22:27:07'),
(21, 'sample_50_students.xlsx', '2025-05-16 22:32:15', 0, 50, NULL, '2025-05-16 22:32:15'),
(22, 'sample_50_students.xlsx', '2025-05-16 22:34:22', 0, 50, NULL, '2025-05-16 22:34:22'),
(23, 'sample_50_students.xlsx', '2025-05-16 22:46:54', 0, 50, NULL, '2025-05-16 22:46:54'),
(24, 'sample_50_students.xlsx', '2025-05-17 11:13:02', 0, 50, NULL, '2025-05-17 11:13:02'),
(25, 'sample_50_students.xlsx', '2025-05-17 11:24:37', 21, 29, NULL, '2025-05-17 11:24:37'),
(26, 'sample_50_students.xlsx', '2025-05-17 11:57:00', 0, 50, NULL, '2025-05-17 11:57:00'),
(27, 'PLEDGE FORM-WEBSITE.xlsx', '2025-05-20 12:27:03', 0, 29, NULL, '2025-05-20 12:27:03'),
(28, 'sample_50_students.xlsx', '2025-05-21 10:21:22', 0, 50, NULL, '2025-05-21 10:21:22');

-- --------------------------------------------------------

--
-- Table structure for table `upload_failed_rows`
--

CREATE TABLE `upload_failed_rows` (
  `id` int(11) NOT NULL,
  `upload_id` int(11) DEFAULT NULL,
  `row_number` int(11) DEFAULT NULL,
  `admission_number` varchar(255) DEFAULT NULL,
  `error_message` text DEFAULT NULL,
  `data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`data`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `upload_failed_rows`
--

INSERT INTO `upload_failed_rows` (`id`, `upload_id`, `row_number`, `admission_number`, `error_message`, `data`) VALUES
(1101, 25, 2, 'ADM1000', 'Duplicate entry \'ADM1000\' for key \'admission_number\'', '{\"first_name\":\"Daniel\",\"last_name\":\"Thomas\",\"gender\":\"Female\",\"date_of_birth\":\"2011-07-04\",\"blood_group\":\"A-\",\"nationality\":\"Uganda\",\"phone_number\":\"871.273.6529x889\",\"email\":\"janthony@yahoo.com\",\"address\":\"40871 Murray Circle Suite 652, Olivermouth, GA 27572\",\"city\":\"East Russell\",\"state\":\"Delaware\",\"postal_code\":\"52189\",\"admission_number\":\"ADM1000\",\"admission_date\":\"2024-08-08\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"84\",\"academic_year\":\"2023-2024\",\"father_name\":\"Thomas Walker\",\"mother_name\":\"Amy Stevens\",\"parent_occupation\":\"Training and development officer\",\"standard_id\":7}'),
(1102, 25, 3, 'ADM1001', 'Duplicate entry \'ADM1001\' for key \'admission_number\'', '{\"first_name\":\"Julie\",\"last_name\":\"Williams\",\"gender\":\"Other\",\"date_of_birth\":\"2015-05-24\",\"blood_group\":\"O+\",\"nationality\":\"Italy\",\"phone_number\":\"+1-241-176-2913x265\",\"email\":\"riverastefanie@gmail.com\",\"address\":\"451 Tina Mount Apt. 089, Williamsontown, ME 41407\",\"city\":\"Erikatown\",\"state\":\"Massachusetts\",\"postal_code\":\"41589\",\"admission_number\":\"ADM1001\",\"admission_date\":\"2023-08-20\",\"class\":\"4\",\"section\":\"A\",\"roll_number\":\"22\",\"academic_year\":\"2023-2024\",\"father_name\":\"Devin Sawyer\",\"mother_name\":\"Susan Garcia\",\"parent_occupation\":\"Equality and diversity officer\",\"standard_id\":7}'),
(1103, 25, 4, 'ADM1002', 'Duplicate entry \'ADM1002\' for key \'admission_number\'', '{\"first_name\":\"Scott\",\"last_name\":\"Robertson\",\"gender\":\"Female\",\"date_of_birth\":\"2017-11-14\",\"blood_group\":\"O-\",\"nationality\":\"Sao Tome and Principe\",\"phone_number\":\"(752)682-3594\",\"email\":\"bgriffin@pena.com\",\"address\":\"09717 Adams Crest, Reyesfurt, ME 60571\",\"city\":\"Johnhaven\",\"state\":\"New Jersey\",\"postal_code\":\"54184\",\"admission_number\":\"ADM1002\",\"admission_date\":\"2023-12-24\",\"class\":\"2\",\"section\":\"B\",\"roll_number\":\"62\",\"academic_year\":\"2023-2024\",\"father_name\":\"Christopher Lynch\",\"mother_name\":\"Amy Perkins\",\"parent_occupation\":\"Computer games developer\",\"standard_id\":1}'),
(1104, 25, 5, 'ADM1003', 'Duplicate entry \'ADM1003\' for key \'admission_number\'', '{\"first_name\":\"Lisa\",\"last_name\":\"Robinson\",\"gender\":\"Male\",\"date_of_birth\":\"2015-04-27\",\"blood_group\":\"B+\",\"nationality\":\"Togo\",\"phone_number\":\"+1-911-242-4612x74505\",\"email\":\"philip49@gmail.com\",\"address\":\"7902 William Mission Apt. 650, Collinsbury, VA 85927\",\"city\":\"South Jacob\",\"state\":\"Michigan\",\"postal_code\":\"71766\",\"admission_number\":\"ADM1003\",\"admission_date\":\"2024-03-31\",\"class\":\"6\",\"section\":\"C\",\"roll_number\":\"57\",\"academic_year\":\"2023-2024\",\"father_name\":\"Richard Lee\",\"mother_name\":\"Karen Hancock\",\"parent_occupation\":\"Administrator\",\"standard_id\":5}'),
(1105, 25, 6, 'ADM1004', 'Duplicate entry \'ADM1004\' for key \'admission_number\'', '{\"first_name\":\"Steven\",\"last_name\":\"Lopez\",\"gender\":\"Female\",\"date_of_birth\":\"2008-08-13\",\"blood_group\":\"A-\",\"nationality\":\"Cayman Islands\",\"phone_number\":\"(683)793-1521x40726\",\"email\":\"heidismith@hughes.com\",\"address\":\"09790 Mason Valley, Rosstown, IN 61010\",\"city\":\"South Christopher\",\"state\":\"New Hampshire\",\"postal_code\":\"01035\",\"admission_number\":\"ADM1004\",\"admission_date\":\"2024-11-23\",\"class\":\"2\",\"section\":\"C\",\"roll_number\":\"73\",\"academic_year\":\"2023-2024\",\"father_name\":\"Richard Watkins\",\"mother_name\":\"Amy Robinson\",\"parent_occupation\":\"Engineer, chemical\",\"standard_id\":1}'),
(1106, 25, 7, 'ADM1005', 'Duplicate entry \'ADM1005\' for key \'admission_number\'', '{\"first_name\":\"Susan\",\"last_name\":\"Newton\",\"gender\":\"Female\",\"date_of_birth\":\"2012-02-01\",\"blood_group\":\"A+\",\"nationality\":\"Jordan\",\"phone_number\":\"776.879.3410x163\",\"email\":\"parkerruiz@yahoo.com\",\"address\":\"602 Carpenter Well Apt. 277, Henryland, ME 57277\",\"city\":\"South Bryan\",\"state\":\"Nevada\",\"postal_code\":\"89127\",\"admission_number\":\"ADM1005\",\"admission_date\":\"2025-03-21\",\"class\":\"7\",\"section\":\"C\",\"roll_number\":\"38\",\"academic_year\":\"2024-2025\",\"father_name\":\"Todd Hudson\",\"mother_name\":\"Miss Summer Gross\",\"parent_occupation\":\"Interior and spatial designer\",\"standard_id\":6}'),
(1107, 25, 8, 'ADM1006', 'Duplicate entry \'ADM1006\' for key \'admission_number\'', '{\"first_name\":\"Erica\",\"last_name\":\"Murphy\",\"gender\":\"Other\",\"date_of_birth\":\"2006-11-19\",\"blood_group\":\"O-\",\"nationality\":\"Australia\",\"phone_number\":\"(602)592-9662\",\"email\":\"wweaver@yahoo.com\",\"address\":\"990 Suarez Common Apt. 170, Mooneyfort, AL 67352\",\"city\":\"Bishopside\",\"state\":\"Kentucky\",\"postal_code\":\"18026\",\"admission_number\":\"ADM1006\",\"admission_date\":\"2024-04-18\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"65\",\"academic_year\":\"2023-2024\",\"father_name\":\"Timothy Gallagher\",\"mother_name\":\"Sharon Robertson\",\"parent_occupation\":\"Psychiatric nurse\",\"standard_id\":6}'),
(1108, 25, 9, 'ADM1007', 'Duplicate entry \'ADM1007\' for key \'admission_number\'', '{\"first_name\":\"Mario\",\"last_name\":\"Gray\",\"gender\":\"Other\",\"date_of_birth\":\"2011-11-28\",\"blood_group\":\"O-\",\"nationality\":\"Angola\",\"phone_number\":\"416-927-2234x7543\",\"email\":\"cwood@yahoo.com\",\"address\":\"9644 Dunn Well, Lake Cynthia, MA 38078\",\"city\":\"Scottstad\",\"state\":\"New Mexico\",\"postal_code\":\"07695\",\"admission_number\":\"ADM1007\",\"admission_date\":\"2024-06-20\",\"class\":\"5\",\"section\":\"B\",\"roll_number\":\"93\",\"academic_year\":\"2024-2025\",\"father_name\":\"Matthew Reese\",\"mother_name\":\"Marie Moreno\",\"parent_occupation\":\"Surveyor, building control\",\"standard_id\":2}'),
(1109, 25, 10, 'ADM1008', 'Duplicate entry \'ADM1008\' for key \'admission_number\'', '{\"first_name\":\"Erin\",\"last_name\":\"White\",\"gender\":\"Other\",\"date_of_birth\":\"2013-10-27\",\"blood_group\":\"AB-\",\"nationality\":\"Portugal\",\"phone_number\":\"600.883.9762\",\"email\":\"melindastokes@porter.com\",\"address\":\"01252 Davidson Divide Suite 515, Martinburgh, MD 70009\",\"city\":\"South Christinabury\",\"state\":\"Kentucky\",\"postal_code\":\"67345\",\"admission_number\":\"ADM1008\",\"admission_date\":\"2025-05-07\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"49\",\"academic_year\":\"2024-2025\",\"father_name\":\"Marc Vargas\",\"mother_name\":\"Casey Carney\",\"parent_occupation\":\"Engineer, agricultural\",\"standard_id\":10}'),
(1110, 25, 11, 'ADM1009', 'Duplicate entry \'ADM1009\' for key \'admission_number\'', '{\"first_name\":\"Wendy\",\"last_name\":\"Sanford\",\"gender\":\"Female\",\"date_of_birth\":\"2008-07-09\",\"blood_group\":\"O-\",\"nationality\":\"Latvia\",\"phone_number\":\"784.795.9410\",\"email\":\"ryanknox@goodman.com\",\"address\":\"3261 Donna Roads, Hillport, ND 51589\",\"city\":\"Johnsonbury\",\"state\":\"Minnesota\",\"postal_code\":\"45159\",\"admission_number\":\"ADM1009\",\"admission_date\":\"2023-08-12\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"69\",\"academic_year\":\"2024-2025\",\"father_name\":\"Aaron Kidd\",\"mother_name\":\"Monica Petersen\",\"parent_occupation\":\"Analytical chemist\",\"standard_id\":6}'),
(1111, 25, 12, 'ADM1010', 'Duplicate entry \'ADM1010\' for key \'admission_number\'', '{\"first_name\":\"Nicole\",\"last_name\":\"Martinez\",\"gender\":\"Male\",\"date_of_birth\":\"2007-08-15\",\"blood_group\":\"A-\",\"nationality\":\"Kuwait\",\"phone_number\":\"001-782-027-3601x20018\",\"email\":\"james44@ross-wheeler.info\",\"address\":\"71394 Robert Prairie, Baileyview, AZ 35441\",\"city\":\"Griffinmouth\",\"state\":\"West Virginia\",\"postal_code\":\"58903\",\"admission_number\":\"ADM1010\",\"admission_date\":\"2023-10-08\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"50\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mr. Michael Jordan\",\"mother_name\":\"Anna Moore\",\"parent_occupation\":\"Designer, industrial/product\",\"standard_id\":1}'),
(1112, 25, 13, 'ADM1011', 'Duplicate entry \'ADM1011\' for key \'admission_number\'', '{\"first_name\":\"Steven\",\"last_name\":\"Silva\",\"gender\":\"Female\",\"date_of_birth\":\"2015-04-20\",\"blood_group\":\"A-\",\"nationality\":\"Saint Vincent and the Grenadines\",\"phone_number\":\"+1-568-805-1156x1761\",\"email\":\"amanda23@gmail.com\",\"address\":\"1267 Davenport Circle, Greeneborough, WY 57902\",\"city\":\"Booneville\",\"state\":\"Iowa\",\"postal_code\":\"17475\",\"admission_number\":\"ADM1011\",\"admission_date\":\"2024-11-25\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"52\",\"academic_year\":\"2023-2024\",\"father_name\":\"Justin Lee\",\"mother_name\":\"Rachel Gill\",\"parent_occupation\":\"Air cabin crew\",\"standard_id\":3}'),
(1113, 25, 14, 'ADM1012', 'Duplicate entry \'ADM1012\' for key \'admission_number\'', '{\"first_name\":\"James\",\"last_name\":\"Campbell\",\"gender\":\"Female\",\"date_of_birth\":\"2015-05-14\",\"blood_group\":\"O-\",\"nationality\":\"Sri Lanka\",\"phone_number\":\"+1-527-885-5810\",\"email\":\"watsonrebecca@mack.net\",\"address\":\"87428 Joseph Vista Apt. 028, West Lynn, FL 23705\",\"city\":\"Lake Dianaside\",\"state\":\"Wyoming\",\"postal_code\":\"68171\",\"admission_number\":\"ADM1012\",\"admission_date\":\"2023-11-29\",\"class\":\"8\",\"section\":\"C\",\"roll_number\":\"34\",\"academic_year\":\"2023-2024\",\"father_name\":\"Timothy Chavez\",\"mother_name\":\"Mrs. Nicole Coleman\",\"parent_occupation\":\"Scientist, biomedical\",\"standard_id\":7}'),
(1114, 25, 15, 'ADM1013', 'Duplicate entry \'ADM1013\' for key \'admission_number\'', '{\"first_name\":\"Connie\",\"last_name\":\"Jackson\",\"gender\":\"Male\",\"date_of_birth\":\"2009-05-11\",\"blood_group\":\"AB+\",\"nationality\":\"Georgia\",\"phone_number\":\"(399)975-8520\",\"email\":\"daltonmedina@gmail.com\",\"address\":\"915 Valerie Motorway Apt. 060, West Megan, NE 55884\",\"city\":\"Brooksland\",\"state\":\"Connecticut\",\"postal_code\":\"63033\",\"admission_number\":\"ADM1013\",\"admission_date\":\"2024-05-01\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"32\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mark Edwards\",\"mother_name\":\"Brooke Johnson\",\"parent_occupation\":\"Dancer\",\"standard_id\":2}'),
(1115, 25, 16, 'ADM1014', 'Duplicate entry \'ADM1014\' for key \'admission_number\'', '{\"first_name\":\"Francisco\",\"last_name\":\"Fisher\",\"gender\":\"Female\",\"date_of_birth\":\"2010-06-11\",\"blood_group\":\"O-\",\"nationality\":\"Montserrat\",\"phone_number\":\"164-065-7649\",\"email\":\"courtneydavis@davis.com\",\"address\":\"42435 Steven Spring Suite 591, Port Monicaton, NV 09788\",\"city\":\"Williamsland\",\"state\":\"Utah\",\"postal_code\":\"61975\",\"admission_number\":\"ADM1014\",\"admission_date\":\"2024-12-01\",\"class\":\"8\",\"section\":\"C\",\"roll_number\":\"27\",\"academic_year\":\"2023-2024\",\"father_name\":\"Antonio Marsh\",\"mother_name\":\"Amanda Washington\",\"parent_occupation\":\"Media buyer\",\"standard_id\":5}'),
(1116, 25, 17, 'ADM1015', 'Duplicate entry \'ADM1015\' for key \'admission_number\'', '{\"first_name\":\"Ashley\",\"last_name\":\"Brandt\",\"gender\":\"Female\",\"date_of_birth\":\"2013-09-06\",\"blood_group\":\"A-\",\"nationality\":\"Puerto Rico\",\"phone_number\":\"+1-028-800-6316x39377\",\"email\":\"anthonymurray@hotmail.com\",\"address\":\"925 Stevens Mill Apt. 706, North Kimberlybury, FL 85652\",\"city\":\"New Lanceland\",\"state\":\"Arizona\",\"postal_code\":\"92027\",\"admission_number\":\"ADM1015\",\"admission_date\":\"2024-10-03\",\"class\":\"8\",\"section\":\"A\",\"roll_number\":\"65\",\"academic_year\":\"2023-2024\",\"father_name\":\"Jason Conway\",\"mother_name\":\"Amanda Miller\",\"parent_occupation\":\"Hotel manager\",\"standard_id\":7}'),
(1117, 25, 18, 'ADM1016', 'Duplicate entry \'ADM1016\' for key \'admission_number\'', '{\"first_name\":\"Marcus\",\"last_name\":\"Clay\",\"gender\":\"Female\",\"date_of_birth\":\"2006-08-23\",\"blood_group\":\"O-\",\"nationality\":\"Korea\",\"phone_number\":\"001-349-425-9639x6045\",\"email\":\"jonathanparks@roberts.com\",\"address\":\"254 Carter Drive Apt. 783, Holmesport, AL 46944\",\"city\":\"Port Elizabeth\",\"state\":\"Nebraska\",\"postal_code\":\"18345\",\"admission_number\":\"ADM1016\",\"admission_date\":\"2024-01-28\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"72\",\"academic_year\":\"2024-2025\",\"father_name\":\"Joseph Martinez\",\"mother_name\":\"Susan Riley\",\"parent_occupation\":\"Biomedical scientist\",\"standard_id\":8}'),
(1118, 25, 19, 'ADM1017', 'Duplicate entry \'ADM1017\' for key \'admission_number\'', '{\"first_name\":\"Mark\",\"last_name\":\"Clark\",\"gender\":\"Female\",\"date_of_birth\":\"2006-11-08\",\"blood_group\":\"B-\",\"nationality\":\"Spain\",\"phone_number\":\"1857664662\",\"email\":\"ngarza@gmail.com\",\"address\":\"5459 Cassandra Throughway Apt. 774, Maryland, NV 14180\",\"city\":\"East Tammybury\",\"state\":\"Washington\",\"postal_code\":\"11030\",\"admission_number\":\"ADM1017\",\"admission_date\":\"2025-05-10\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"15\",\"academic_year\":\"2023-2024\",\"father_name\":\"Joseph Ray\",\"mother_name\":\"Lisa Alvarado\",\"parent_occupation\":\"Politician\'s assistant\",\"standard_id\":9}'),
(1119, 25, 20, 'ADM1018', 'Duplicate entry \'ADM1018\' for key \'admission_number\'', '{\"first_name\":\"Jenna\",\"last_name\":\"Rice\",\"gender\":\"Female\",\"date_of_birth\":\"2009-03-02\",\"blood_group\":\"B+\",\"nationality\":\"Philippines\",\"phone_number\":\"001-073-828-9904\",\"email\":\"pamelaburke@hotmail.com\",\"address\":\"171 Dalton Key Suite 196, Michellefurt, MA 99180\",\"city\":\"West Cody\",\"state\":\"Michigan\",\"postal_code\":\"74966\",\"admission_number\":\"ADM1018\",\"admission_date\":\"2023-06-17\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"74\",\"academic_year\":\"2024-2025\",\"father_name\":\"Eric Shaw\",\"mother_name\":\"Kimberly Payne\",\"parent_occupation\":\"English as a second language teacher\",\"standard_id\":4}'),
(1120, 25, 21, 'ADM1019', 'Duplicate entry \'ADM1019\' for key \'admission_number\'', '{\"first_name\":\"Robin\",\"last_name\":\"Hicks\",\"gender\":\"Other\",\"date_of_birth\":\"2015-07-02\",\"blood_group\":\"B+\",\"nationality\":\"Morocco\",\"phone_number\":\"088-123-9296x26444\",\"email\":\"hernandezkeith@hotmail.com\",\"address\":\"6288 Garrett Pine, Lewismouth, GA 16789\",\"city\":\"Bennettmouth\",\"state\":\"Connecticut\",\"postal_code\":\"62014\",\"admission_number\":\"ADM1019\",\"admission_date\":\"2023-05-22\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"16\",\"academic_year\":\"2023-2024\",\"father_name\":\"Tanner Shaw\",\"mother_name\":\"Ms. Tara Rowe\",\"parent_occupation\":\"Contractor\",\"standard_id\":3}'),
(1121, 25, 22, 'ADM1020', 'Duplicate entry \'ADM1020\' for key \'admission_number\'', '{\"first_name\":\"Jennifer\",\"last_name\":\"Salazar\",\"gender\":\"Male\",\"date_of_birth\":\"2010-09-16\",\"blood_group\":\"A+\",\"nationality\":\"Liechtenstein\",\"phone_number\":\"+1-129-496-2687x86734\",\"email\":\"anthonyjohnson@hotmail.com\",\"address\":\"358 Timothy Springs, North Courtneyberg, AL 29250\",\"city\":\"Jacquelinefort\",\"state\":\"Nebraska\",\"postal_code\":\"84380\",\"admission_number\":\"ADM1020\",\"admission_date\":\"2023-12-31\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"89\",\"academic_year\":\"2024-2025\",\"father_name\":\"Jeff Mack\",\"mother_name\":\"Jasmine Stephenson\",\"parent_occupation\":\"Print production planner\",\"standard_id\":10}'),
(1122, 25, 23, 'ADM1021', 'Duplicate entry \'ADM1021\' for key \'admission_number\'', '{\"first_name\":\"Nathan\",\"last_name\":\"Rodriguez\",\"gender\":\"Male\",\"date_of_birth\":\"2019-10-28\",\"blood_group\":\"B-\",\"nationality\":\"Mauritius\",\"phone_number\":\"659-855-6327x85414\",\"email\":\"jmcdonald@hotmail.com\",\"address\":\"16065 Lane Prairie Suite 459, Mathewsmouth, NV 81440\",\"city\":\"South Taylorfort\",\"state\":\"Arkansas\",\"postal_code\":\"83347\",\"admission_number\":\"ADM1021\",\"admission_date\":\"2024-05-18\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"27\",\"academic_year\":\"2023-2024\",\"father_name\":\"Patrick Brown\",\"mother_name\":\"Michele Callahan\",\"parent_occupation\":\"Human resources officer\",\"standard_id\":2}'),
(1123, 25, 24, 'ADM1022', 'Duplicate entry \'ADM1022\' for key \'admission_number\'', '{\"first_name\":\"Matthew\",\"last_name\":\"Torres\",\"gender\":\"Other\",\"date_of_birth\":\"2016-01-30\",\"blood_group\":\"B+\",\"nationality\":\"Gabon\",\"phone_number\":\"+1-003-847-4329x729\",\"email\":\"ilarson@dunlap.com\",\"address\":\"0277 Michael Expressway Suite 585, Heatherton, MN 84808\",\"city\":\"Port Andrea\",\"state\":\"Nevada\",\"postal_code\":\"79567\",\"admission_number\":\"ADM1022\",\"admission_date\":\"2023-09-03\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"58\",\"academic_year\":\"2023-2024\",\"father_name\":\"Aaron Wood\",\"mother_name\":\"Danielle Nichols\",\"parent_occupation\":\"Race relations officer\",\"standard_id\":2}'),
(1124, 25, 25, 'ADM1023', 'Duplicate entry \'ADM1023\' for key \'admission_number\'', '{\"first_name\":\"Cynthia\",\"last_name\":\"Johnson\",\"gender\":\"Other\",\"date_of_birth\":\"2012-09-27\",\"blood_group\":\"O-\",\"nationality\":\"United Arab Emirates\",\"phone_number\":\"359-222-3597x5579\",\"email\":\"ijackson@gmail.com\",\"address\":\"93462 Justin Shore, Randolphborough, KS 09259\",\"city\":\"Lake Alyssaburgh\",\"state\":\"Wyoming\",\"postal_code\":\"07474\",\"admission_number\":\"ADM1023\",\"admission_date\":\"2023-12-29\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"29\",\"academic_year\":\"2023-2024\",\"father_name\":\"Joseph Mcbride\",\"mother_name\":\"Regina Cowan\",\"parent_occupation\":\"Geophysical data processor\",\"standard_id\":3}'),
(1125, 25, 26, 'ADM1024', 'Duplicate entry \'ADM1024\' for key \'admission_number\'', '{\"first_name\":\"Amber\",\"last_name\":\"Morton\",\"gender\":\"Female\",\"date_of_birth\":\"2018-08-22\",\"blood_group\":\"AB-\",\"nationality\":\"France\",\"phone_number\":\"+1-895-795-0921x683\",\"email\":\"hernandezdonald@webster.com\",\"address\":\"85096 Smith Dam Suite 146, Lake Matthew, NE 69062\",\"city\":\"North Audrey\",\"state\":\"Vermont\",\"postal_code\":\"08138\",\"admission_number\":\"ADM1024\",\"admission_date\":\"2023-07-24\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"17\",\"academic_year\":\"2024-2025\",\"father_name\":\"Derek Cardenas\",\"mother_name\":\"Bailey Carter\",\"parent_occupation\":\"Medical sales representative\",\"standard_id\":8}'),
(1126, 25, 27, 'ADM1025', 'Duplicate entry \'ADM1025\' for key \'admission_number\'', '{\"first_name\":\"Valerie\",\"last_name\":\"Mills\",\"gender\":\"Male\",\"date_of_birth\":\"2008-09-09\",\"blood_group\":\"O-\",\"nationality\":\"Mauritius\",\"phone_number\":\"(009)278-5353\",\"email\":\"tdawson@smith.info\",\"address\":\"167 Long Street, Amyport, WI 24092\",\"city\":\"Cathyton\",\"state\":\"Wisconsin\",\"postal_code\":\"95602\",\"admission_number\":\"ADM1025\",\"admission_date\":\"2024-03-05\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"22\",\"academic_year\":\"2024-2025\",\"father_name\":\"Tracy Mccoy\",\"mother_name\":\"Casey Allen\",\"parent_occupation\":\"Phytotherapist\",\"standard_id\":6}'),
(1127, 25, 28, 'ADM1026', 'Duplicate entry \'ADM1026\' for key \'admission_number\'', '{\"first_name\":\"Jessica\",\"last_name\":\"West\",\"gender\":\"Female\",\"date_of_birth\":\"2017-10-15\",\"blood_group\":\"A+\",\"nationality\":\"New Caledonia\",\"phone_number\":\"224.849.6491x181\",\"email\":\"lbutler@turner-lewis.net\",\"address\":\"7099 Amy Port Suite 646, Martinport, IN 49409\",\"city\":\"Aguirrechester\",\"state\":\"Delaware\",\"postal_code\":\"25961\",\"admission_number\":\"ADM1026\",\"admission_date\":\"2023-10-23\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"21\",\"academic_year\":\"2023-2024\",\"father_name\":\"David Stone\",\"mother_name\":\"Kristen Morgan\",\"parent_occupation\":\"Recruitment consultant\",\"standard_id\":3}'),
(1128, 25, 29, 'ADM1027', 'Duplicate entry \'ADM1027\' for key \'admission_number\'', '{\"first_name\":\"Miguel\",\"last_name\":\"Meyers\",\"gender\":\"Other\",\"date_of_birth\":\"2018-07-23\",\"blood_group\":\"O-\",\"nationality\":\"Guam\",\"phone_number\":\"+1-703-524-7224x14355\",\"email\":\"michael51@garcia-jones.com\",\"address\":\"514 Kerr Knolls Suite 609, East Amy, MN 67586\",\"city\":\"Barberborough\",\"state\":\"Ohio\",\"postal_code\":\"61424\",\"admission_number\":\"ADM1027\",\"admission_date\":\"2024-06-29\",\"class\":\"3\",\"section\":\"A\",\"roll_number\":\"93\",\"academic_year\":\"2024-2025\",\"father_name\":\"Robert Johnson\",\"mother_name\":\"Joan Gamble\",\"parent_occupation\":\"Information systems manager\",\"standard_id\":7}'),
(1129, 25, 30, 'ADM1028', 'Duplicate entry \'ADM1028\' for key \'admission_number\'', '{\"first_name\":\"Justin\",\"last_name\":\"Foster\",\"gender\":\"Other\",\"date_of_birth\":\"2010-08-17\",\"blood_group\":\"AB-\",\"nationality\":\"Switzerland\",\"phone_number\":\"001-237-541-6916x4594\",\"email\":\"ijarvis@gmail.com\",\"address\":\"3865 Lee Locks Apt. 607, Coreytown, OR 53567\",\"city\":\"West Lisaside\",\"state\":\"Minnesota\",\"postal_code\":\"54304\",\"admission_number\":\"ADM1028\",\"admission_date\":\"2024-01-17\",\"class\":\"3\",\"section\":\"C\",\"roll_number\":\"51\",\"academic_year\":\"2023-2024\",\"father_name\":\"Nathan Ross\",\"mother_name\":\"Alexandra Beasley\",\"parent_occupation\":\"Risk manager\",\"standard_id\":7}'),
(1130, 26, 2, 'ADM1000', 'Duplicate entry \'ADM1000\' for key \'admission_number\'', '{\"first_name\":\"Daniel\",\"last_name\":\"Thomas\",\"gender\":\"Female\",\"date_of_birth\":\"2011-07-04\",\"blood_group\":\"A-\",\"nationality\":\"Uganda\",\"phone_number\":\"871.273.6529x889\",\"email\":\"janthony@yahoo.com\",\"address\":\"40871 Murray Circle Suite 652, Olivermouth, GA 27572\",\"city\":\"East Russell\",\"state\":\"Delaware\",\"postal_code\":\"52189\",\"admission_number\":\"ADM1000\",\"admission_date\":\"2024-08-08\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"84\",\"academic_year\":\"2023-2024\",\"father_name\":\"Thomas Walker\",\"mother_name\":\"Amy Stevens\",\"parent_occupation\":\"Training and development officer\",\"standard_id\":7}'),
(1131, 26, 3, 'ADM1001', 'Duplicate entry \'ADM1001\' for key \'admission_number\'', '{\"first_name\":\"Julie\",\"last_name\":\"Williams\",\"gender\":\"Other\",\"date_of_birth\":\"2015-05-24\",\"blood_group\":\"O+\",\"nationality\":\"Italy\",\"phone_number\":\"+1-241-176-2913x265\",\"email\":\"riverastefanie@gmail.com\",\"address\":\"451 Tina Mount Apt. 089, Williamsontown, ME 41407\",\"city\":\"Erikatown\",\"state\":\"Massachusetts\",\"postal_code\":\"41589\",\"admission_number\":\"ADM1001\",\"admission_date\":\"2023-08-20\",\"class\":\"4\",\"section\":\"A\",\"roll_number\":\"22\",\"academic_year\":\"2023-2024\",\"father_name\":\"Devin Sawyer\",\"mother_name\":\"Susan Garcia\",\"parent_occupation\":\"Equality and diversity officer\",\"standard_id\":7}'),
(1132, 26, 4, 'ADM1002', 'Duplicate entry \'ADM1002\' for key \'admission_number\'', '{\"first_name\":\"Scott\",\"last_name\":\"Robertson\",\"gender\":\"Female\",\"date_of_birth\":\"2017-11-14\",\"blood_group\":\"O-\",\"nationality\":\"Sao Tome and Principe\",\"phone_number\":\"(752)682-3594\",\"email\":\"bgriffin@pena.com\",\"address\":\"09717 Adams Crest, Reyesfurt, ME 60571\",\"city\":\"Johnhaven\",\"state\":\"New Jersey\",\"postal_code\":\"54184\",\"admission_number\":\"ADM1002\",\"admission_date\":\"2023-12-24\",\"class\":\"2\",\"section\":\"B\",\"roll_number\":\"62\",\"academic_year\":\"2023-2024\",\"father_name\":\"Christopher Lynch\",\"mother_name\":\"Amy Perkins\",\"parent_occupation\":\"Computer games developer\",\"standard_id\":1}'),
(1133, 26, 5, 'ADM1003', 'Duplicate entry \'ADM1003\' for key \'admission_number\'', '{\"first_name\":\"Lisa\",\"last_name\":\"Robinson\",\"gender\":\"Male\",\"date_of_birth\":\"2015-04-27\",\"blood_group\":\"B+\",\"nationality\":\"Togo\",\"phone_number\":\"+1-911-242-4612x74505\",\"email\":\"philip49@gmail.com\",\"address\":\"7902 William Mission Apt. 650, Collinsbury, VA 85927\",\"city\":\"South Jacob\",\"state\":\"Michigan\",\"postal_code\":\"71766\",\"admission_number\":\"ADM1003\",\"admission_date\":\"2024-03-31\",\"class\":\"6\",\"section\":\"C\",\"roll_number\":\"57\",\"academic_year\":\"2023-2024\",\"father_name\":\"Richard Lee\",\"mother_name\":\"Karen Hancock\",\"parent_occupation\":\"Administrator\",\"standard_id\":5}'),
(1134, 26, 6, 'ADM1004', 'Duplicate entry \'ADM1004\' for key \'admission_number\'', '{\"first_name\":\"Steven\",\"last_name\":\"Lopez\",\"gender\":\"Female\",\"date_of_birth\":\"2008-08-13\",\"blood_group\":\"A-\",\"nationality\":\"Cayman Islands\",\"phone_number\":\"(683)793-1521x40726\",\"email\":\"heidismith@hughes.com\",\"address\":\"09790 Mason Valley, Rosstown, IN 61010\",\"city\":\"South Christopher\",\"state\":\"New Hampshire\",\"postal_code\":\"01035\",\"admission_number\":\"ADM1004\",\"admission_date\":\"2024-11-23\",\"class\":\"2\",\"section\":\"C\",\"roll_number\":\"73\",\"academic_year\":\"2023-2024\",\"father_name\":\"Richard Watkins\",\"mother_name\":\"Amy Robinson\",\"parent_occupation\":\"Engineer, chemical\",\"standard_id\":1}'),
(1135, 26, 7, 'ADM1005', 'Duplicate entry \'ADM1005\' for key \'admission_number\'', '{\"first_name\":\"Susan\",\"last_name\":\"Newton\",\"gender\":\"Female\",\"date_of_birth\":\"2012-02-01\",\"blood_group\":\"A+\",\"nationality\":\"Jordan\",\"phone_number\":\"776.879.3410x163\",\"email\":\"parkerruiz@yahoo.com\",\"address\":\"602 Carpenter Well Apt. 277, Henryland, ME 57277\",\"city\":\"South Bryan\",\"state\":\"Nevada\",\"postal_code\":\"89127\",\"admission_number\":\"ADM1005\",\"admission_date\":\"2025-03-21\",\"class\":\"7\",\"section\":\"C\",\"roll_number\":\"38\",\"academic_year\":\"2024-2025\",\"father_name\":\"Todd Hudson\",\"mother_name\":\"Miss Summer Gross\",\"parent_occupation\":\"Interior and spatial designer\",\"standard_id\":6}'),
(1136, 26, 8, 'ADM1006', 'Duplicate entry \'ADM1006\' for key \'admission_number\'', '{\"first_name\":\"Erica\",\"last_name\":\"Murphy\",\"gender\":\"Other\",\"date_of_birth\":\"2006-11-19\",\"blood_group\":\"O-\",\"nationality\":\"Australia\",\"phone_number\":\"(602)592-9662\",\"email\":\"wweaver@yahoo.com\",\"address\":\"990 Suarez Common Apt. 170, Mooneyfort, AL 67352\",\"city\":\"Bishopside\",\"state\":\"Kentucky\",\"postal_code\":\"18026\",\"admission_number\":\"ADM1006\",\"admission_date\":\"2024-04-18\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"65\",\"academic_year\":\"2023-2024\",\"father_name\":\"Timothy Gallagher\",\"mother_name\":\"Sharon Robertson\",\"parent_occupation\":\"Psychiatric nurse\",\"standard_id\":6}'),
(1137, 26, 9, 'ADM1007', 'Duplicate entry \'ADM1007\' for key \'admission_number\'', '{\"first_name\":\"Mario\",\"last_name\":\"Gray\",\"gender\":\"Other\",\"date_of_birth\":\"2011-11-28\",\"blood_group\":\"O-\",\"nationality\":\"Angola\",\"phone_number\":\"416-927-2234x7543\",\"email\":\"cwood@yahoo.com\",\"address\":\"9644 Dunn Well, Lake Cynthia, MA 38078\",\"city\":\"Scottstad\",\"state\":\"New Mexico\",\"postal_code\":\"07695\",\"admission_number\":\"ADM1007\",\"admission_date\":\"2024-06-20\",\"class\":\"5\",\"section\":\"B\",\"roll_number\":\"93\",\"academic_year\":\"2024-2025\",\"father_name\":\"Matthew Reese\",\"mother_name\":\"Marie Moreno\",\"parent_occupation\":\"Surveyor, building control\",\"standard_id\":2}'),
(1138, 26, 10, 'ADM1008', 'Duplicate entry \'ADM1008\' for key \'admission_number\'', '{\"first_name\":\"Erin\",\"last_name\":\"White\",\"gender\":\"Other\",\"date_of_birth\":\"2013-10-27\",\"blood_group\":\"AB-\",\"nationality\":\"Portugal\",\"phone_number\":\"600.883.9762\",\"email\":\"melindastokes@porter.com\",\"address\":\"01252 Davidson Divide Suite 515, Martinburgh, MD 70009\",\"city\":\"South Christinabury\",\"state\":\"Kentucky\",\"postal_code\":\"67345\",\"admission_number\":\"ADM1008\",\"admission_date\":\"2025-05-07\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"49\",\"academic_year\":\"2024-2025\",\"father_name\":\"Marc Vargas\",\"mother_name\":\"Casey Carney\",\"parent_occupation\":\"Engineer, agricultural\",\"standard_id\":10}'),
(1139, 26, 11, 'ADM1009', 'Duplicate entry \'ADM1009\' for key \'admission_number\'', '{\"first_name\":\"Wendy\",\"last_name\":\"Sanford\",\"gender\":\"Female\",\"date_of_birth\":\"2008-07-09\",\"blood_group\":\"O-\",\"nationality\":\"Latvia\",\"phone_number\":\"784.795.9410\",\"email\":\"ryanknox@goodman.com\",\"address\":\"3261 Donna Roads, Hillport, ND 51589\",\"city\":\"Johnsonbury\",\"state\":\"Minnesota\",\"postal_code\":\"45159\",\"admission_number\":\"ADM1009\",\"admission_date\":\"2023-08-12\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"69\",\"academic_year\":\"2024-2025\",\"father_name\":\"Aaron Kidd\",\"mother_name\":\"Monica Petersen\",\"parent_occupation\":\"Analytical chemist\",\"standard_id\":6}'),
(1140, 26, 12, 'ADM1010', 'Duplicate entry \'ADM1010\' for key \'admission_number\'', '{\"first_name\":\"Nicole\",\"last_name\":\"Martinez\",\"gender\":\"Male\",\"date_of_birth\":\"2007-08-15\",\"blood_group\":\"A-\",\"nationality\":\"Kuwait\",\"phone_number\":\"001-782-027-3601x20018\",\"email\":\"james44@ross-wheeler.info\",\"address\":\"71394 Robert Prairie, Baileyview, AZ 35441\",\"city\":\"Griffinmouth\",\"state\":\"West Virginia\",\"postal_code\":\"58903\",\"admission_number\":\"ADM1010\",\"admission_date\":\"2023-10-08\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"50\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mr. Michael Jordan\",\"mother_name\":\"Anna Moore\",\"parent_occupation\":\"Designer, industrial/product\",\"standard_id\":1}'),
(1141, 26, 13, 'ADM1011', 'Duplicate entry \'ADM1011\' for key \'admission_number\'', '{\"first_name\":\"Steven\",\"last_name\":\"Silva\",\"gender\":\"Female\",\"date_of_birth\":\"2015-04-20\",\"blood_group\":\"A-\",\"nationality\":\"Saint Vincent and the Grenadines\",\"phone_number\":\"+1-568-805-1156x1761\",\"email\":\"amanda23@gmail.com\",\"address\":\"1267 Davenport Circle, Greeneborough, WY 57902\",\"city\":\"Booneville\",\"state\":\"Iowa\",\"postal_code\":\"17475\",\"admission_number\":\"ADM1011\",\"admission_date\":\"2024-11-25\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"52\",\"academic_year\":\"2023-2024\",\"father_name\":\"Justin Lee\",\"mother_name\":\"Rachel Gill\",\"parent_occupation\":\"Air cabin crew\",\"standard_id\":3}'),
(1142, 26, 14, 'ADM1012', 'Duplicate entry \'ADM1012\' for key \'admission_number\'', '{\"first_name\":\"James\",\"last_name\":\"Campbell\",\"gender\":\"Female\",\"date_of_birth\":\"2015-05-14\",\"blood_group\":\"O-\",\"nationality\":\"Sri Lanka\",\"phone_number\":\"+1-527-885-5810\",\"email\":\"watsonrebecca@mack.net\",\"address\":\"87428 Joseph Vista Apt. 028, West Lynn, FL 23705\",\"city\":\"Lake Dianaside\",\"state\":\"Wyoming\",\"postal_code\":\"68171\",\"admission_number\":\"ADM1012\",\"admission_date\":\"2023-11-29\",\"class\":\"8\",\"section\":\"C\",\"roll_number\":\"34\",\"academic_year\":\"2023-2024\",\"father_name\":\"Timothy Chavez\",\"mother_name\":\"Mrs. Nicole Coleman\",\"parent_occupation\":\"Scientist, biomedical\",\"standard_id\":7}'),
(1143, 26, 15, 'ADM1013', 'Duplicate entry \'ADM1013\' for key \'admission_number\'', '{\"first_name\":\"Connie\",\"last_name\":\"Jackson\",\"gender\":\"Male\",\"date_of_birth\":\"2009-05-11\",\"blood_group\":\"AB+\",\"nationality\":\"Georgia\",\"phone_number\":\"(399)975-8520\",\"email\":\"daltonmedina@gmail.com\",\"address\":\"915 Valerie Motorway Apt. 060, West Megan, NE 55884\",\"city\":\"Brooksland\",\"state\":\"Connecticut\",\"postal_code\":\"63033\",\"admission_number\":\"ADM1013\",\"admission_date\":\"2024-05-01\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"32\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mark Edwards\",\"mother_name\":\"Brooke Johnson\",\"parent_occupation\":\"Dancer\",\"standard_id\":2}'),
(1144, 26, 16, 'ADM1014', 'Duplicate entry \'ADM1014\' for key \'admission_number\'', '{\"first_name\":\"Francisco\",\"last_name\":\"Fisher\",\"gender\":\"Female\",\"date_of_birth\":\"2010-06-11\",\"blood_group\":\"O-\",\"nationality\":\"Montserrat\",\"phone_number\":\"164-065-7649\",\"email\":\"courtneydavis@davis.com\",\"address\":\"42435 Steven Spring Suite 591, Port Monicaton, NV 09788\",\"city\":\"Williamsland\",\"state\":\"Utah\",\"postal_code\":\"61975\",\"admission_number\":\"ADM1014\",\"admission_date\":\"2024-12-01\",\"class\":\"8\",\"section\":\"C\",\"roll_number\":\"27\",\"academic_year\":\"2023-2024\",\"father_name\":\"Antonio Marsh\",\"mother_name\":\"Amanda Washington\",\"parent_occupation\":\"Media buyer\",\"standard_id\":5}'),
(1145, 26, 17, 'ADM1015', 'Duplicate entry \'ADM1015\' for key \'admission_number\'', '{\"first_name\":\"Ashley\",\"last_name\":\"Brandt\",\"gender\":\"Female\",\"date_of_birth\":\"2013-09-06\",\"blood_group\":\"A-\",\"nationality\":\"Puerto Rico\",\"phone_number\":\"+1-028-800-6316x39377\",\"email\":\"anthonymurray@hotmail.com\",\"address\":\"925 Stevens Mill Apt. 706, North Kimberlybury, FL 85652\",\"city\":\"New Lanceland\",\"state\":\"Arizona\",\"postal_code\":\"92027\",\"admission_number\":\"ADM1015\",\"admission_date\":\"2024-10-03\",\"class\":\"8\",\"section\":\"A\",\"roll_number\":\"65\",\"academic_year\":\"2023-2024\",\"father_name\":\"Jason Conway\",\"mother_name\":\"Amanda Miller\",\"parent_occupation\":\"Hotel manager\",\"standard_id\":7}'),
(1146, 26, 18, 'ADM1016', 'Duplicate entry \'ADM1016\' for key \'admission_number\'', '{\"first_name\":\"Marcus\",\"last_name\":\"Clay\",\"gender\":\"Female\",\"date_of_birth\":\"2006-08-23\",\"blood_group\":\"O-\",\"nationality\":\"Korea\",\"phone_number\":\"001-349-425-9639x6045\",\"email\":\"jonathanparks@roberts.com\",\"address\":\"254 Carter Drive Apt. 783, Holmesport, AL 46944\",\"city\":\"Port Elizabeth\",\"state\":\"Nebraska\",\"postal_code\":\"18345\",\"admission_number\":\"ADM1016\",\"admission_date\":\"2024-01-28\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"72\",\"academic_year\":\"2024-2025\",\"father_name\":\"Joseph Martinez\",\"mother_name\":\"Susan Riley\",\"parent_occupation\":\"Biomedical scientist\",\"standard_id\":8}'),
(1147, 26, 19, 'ADM1017', 'Duplicate entry \'ADM1017\' for key \'admission_number\'', '{\"first_name\":\"Mark\",\"last_name\":\"Clark\",\"gender\":\"Female\",\"date_of_birth\":\"2006-11-08\",\"blood_group\":\"B-\",\"nationality\":\"Spain\",\"phone_number\":\"1857664662\",\"email\":\"ngarza@gmail.com\",\"address\":\"5459 Cassandra Throughway Apt. 774, Maryland, NV 14180\",\"city\":\"East Tammybury\",\"state\":\"Washington\",\"postal_code\":\"11030\",\"admission_number\":\"ADM1017\",\"admission_date\":\"2025-05-10\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"15\",\"academic_year\":\"2023-2024\",\"father_name\":\"Joseph Ray\",\"mother_name\":\"Lisa Alvarado\",\"parent_occupation\":\"Politician\'s assistant\",\"standard_id\":9}'),
(1148, 26, 20, 'ADM1018', 'Duplicate entry \'ADM1018\' for key \'admission_number\'', '{\"first_name\":\"Jenna\",\"last_name\":\"Rice\",\"gender\":\"Female\",\"date_of_birth\":\"2009-03-02\",\"blood_group\":\"B+\",\"nationality\":\"Philippines\",\"phone_number\":\"001-073-828-9904\",\"email\":\"pamelaburke@hotmail.com\",\"address\":\"171 Dalton Key Suite 196, Michellefurt, MA 99180\",\"city\":\"West Cody\",\"state\":\"Michigan\",\"postal_code\":\"74966\",\"admission_number\":\"ADM1018\",\"admission_date\":\"2023-06-17\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"74\",\"academic_year\":\"2024-2025\",\"father_name\":\"Eric Shaw\",\"mother_name\":\"Kimberly Payne\",\"parent_occupation\":\"English as a second language teacher\",\"standard_id\":4}'),
(1149, 26, 21, 'ADM1019', 'Duplicate entry \'ADM1019\' for key \'admission_number\'', '{\"first_name\":\"Robin\",\"last_name\":\"Hicks\",\"gender\":\"Other\",\"date_of_birth\":\"2015-07-02\",\"blood_group\":\"B+\",\"nationality\":\"Morocco\",\"phone_number\":\"088-123-9296x26444\",\"email\":\"hernandezkeith@hotmail.com\",\"address\":\"6288 Garrett Pine, Lewismouth, GA 16789\",\"city\":\"Bennettmouth\",\"state\":\"Connecticut\",\"postal_code\":\"62014\",\"admission_number\":\"ADM1019\",\"admission_date\":\"2023-05-22\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"16\",\"academic_year\":\"2023-2024\",\"father_name\":\"Tanner Shaw\",\"mother_name\":\"Ms. Tara Rowe\",\"parent_occupation\":\"Contractor\",\"standard_id\":3}'),
(1150, 26, 22, 'ADM1020', 'Duplicate entry \'ADM1020\' for key \'admission_number\'', '{\"first_name\":\"Jennifer\",\"last_name\":\"Salazar\",\"gender\":\"Male\",\"date_of_birth\":\"2010-09-16\",\"blood_group\":\"A+\",\"nationality\":\"Liechtenstein\",\"phone_number\":\"+1-129-496-2687x86734\",\"email\":\"anthonyjohnson@hotmail.com\",\"address\":\"358 Timothy Springs, North Courtneyberg, AL 29250\",\"city\":\"Jacquelinefort\",\"state\":\"Nebraska\",\"postal_code\":\"84380\",\"admission_number\":\"ADM1020\",\"admission_date\":\"2023-12-31\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"89\",\"academic_year\":\"2024-2025\",\"father_name\":\"Jeff Mack\",\"mother_name\":\"Jasmine Stephenson\",\"parent_occupation\":\"Print production planner\",\"standard_id\":10}'),
(1151, 26, 23, 'ADM1021', 'Duplicate entry \'ADM1021\' for key \'admission_number\'', '{\"first_name\":\"Nathan\",\"last_name\":\"Rodriguez\",\"gender\":\"Male\",\"date_of_birth\":\"2019-10-28\",\"blood_group\":\"B-\",\"nationality\":\"Mauritius\",\"phone_number\":\"659-855-6327x85414\",\"email\":\"jmcdonald@hotmail.com\",\"address\":\"16065 Lane Prairie Suite 459, Mathewsmouth, NV 81440\",\"city\":\"South Taylorfort\",\"state\":\"Arkansas\",\"postal_code\":\"83347\",\"admission_number\":\"ADM1021\",\"admission_date\":\"2024-05-18\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"27\",\"academic_year\":\"2023-2024\",\"father_name\":\"Patrick Brown\",\"mother_name\":\"Michele Callahan\",\"parent_occupation\":\"Human resources officer\",\"standard_id\":2}'),
(1152, 26, 24, 'ADM1022', 'Duplicate entry \'ADM1022\' for key \'admission_number\'', '{\"first_name\":\"Matthew\",\"last_name\":\"Torres\",\"gender\":\"Other\",\"date_of_birth\":\"2016-01-30\",\"blood_group\":\"B+\",\"nationality\":\"Gabon\",\"phone_number\":\"+1-003-847-4329x729\",\"email\":\"ilarson@dunlap.com\",\"address\":\"0277 Michael Expressway Suite 585, Heatherton, MN 84808\",\"city\":\"Port Andrea\",\"state\":\"Nevada\",\"postal_code\":\"79567\",\"admission_number\":\"ADM1022\",\"admission_date\":\"2023-09-03\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"58\",\"academic_year\":\"2023-2024\",\"father_name\":\"Aaron Wood\",\"mother_name\":\"Danielle Nichols\",\"parent_occupation\":\"Race relations officer\",\"standard_id\":2}'),
(1153, 26, 25, 'ADM1023', 'Duplicate entry \'ADM1023\' for key \'admission_number\'', '{\"first_name\":\"Cynthia\",\"last_name\":\"Johnson\",\"gender\":\"Other\",\"date_of_birth\":\"2012-09-27\",\"blood_group\":\"O-\",\"nationality\":\"United Arab Emirates\",\"phone_number\":\"359-222-3597x5579\",\"email\":\"ijackson@gmail.com\",\"address\":\"93462 Justin Shore, Randolphborough, KS 09259\",\"city\":\"Lake Alyssaburgh\",\"state\":\"Wyoming\",\"postal_code\":\"07474\",\"admission_number\":\"ADM1023\",\"admission_date\":\"2023-12-29\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"29\",\"academic_year\":\"2023-2024\",\"father_name\":\"Joseph Mcbride\",\"mother_name\":\"Regina Cowan\",\"parent_occupation\":\"Geophysical data processor\",\"standard_id\":3}'),
(1154, 26, 26, 'ADM1024', 'Duplicate entry \'ADM1024\' for key \'admission_number\'', '{\"first_name\":\"Amber\",\"last_name\":\"Morton\",\"gender\":\"Female\",\"date_of_birth\":\"2018-08-22\",\"blood_group\":\"AB-\",\"nationality\":\"France\",\"phone_number\":\"+1-895-795-0921x683\",\"email\":\"hernandezdonald@webster.com\",\"address\":\"85096 Smith Dam Suite 146, Lake Matthew, NE 69062\",\"city\":\"North Audrey\",\"state\":\"Vermont\",\"postal_code\":\"08138\",\"admission_number\":\"ADM1024\",\"admission_date\":\"2023-07-24\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"17\",\"academic_year\":\"2024-2025\",\"father_name\":\"Derek Cardenas\",\"mother_name\":\"Bailey Carter\",\"parent_occupation\":\"Medical sales representative\",\"standard_id\":8}'),
(1155, 26, 27, 'ADM1025', 'Duplicate entry \'ADM1025\' for key \'admission_number\'', '{\"first_name\":\"Valerie\",\"last_name\":\"Mills\",\"gender\":\"Male\",\"date_of_birth\":\"2008-09-09\",\"blood_group\":\"O-\",\"nationality\":\"Mauritius\",\"phone_number\":\"(009)278-5353\",\"email\":\"tdawson@smith.info\",\"address\":\"167 Long Street, Amyport, WI 24092\",\"city\":\"Cathyton\",\"state\":\"Wisconsin\",\"postal_code\":\"95602\",\"admission_number\":\"ADM1025\",\"admission_date\":\"2024-03-05\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"22\",\"academic_year\":\"2024-2025\",\"father_name\":\"Tracy Mccoy\",\"mother_name\":\"Casey Allen\",\"parent_occupation\":\"Phytotherapist\",\"standard_id\":6}'),
(1156, 26, 28, 'ADM1026', 'Duplicate entry \'ADM1026\' for key \'admission_number\'', '{\"first_name\":\"Jessica\",\"last_name\":\"West\",\"gender\":\"Female\",\"date_of_birth\":\"2017-10-15\",\"blood_group\":\"A+\",\"nationality\":\"New Caledonia\",\"phone_number\":\"224.849.6491x181\",\"email\":\"lbutler@turner-lewis.net\",\"address\":\"7099 Amy Port Suite 646, Martinport, IN 49409\",\"city\":\"Aguirrechester\",\"state\":\"Delaware\",\"postal_code\":\"25961\",\"admission_number\":\"ADM1026\",\"admission_date\":\"2023-10-23\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"21\",\"academic_year\":\"2023-2024\",\"father_name\":\"David Stone\",\"mother_name\":\"Kristen Morgan\",\"parent_occupation\":\"Recruitment consultant\",\"standard_id\":3}'),
(1157, 26, 29, 'ADM1027', 'Duplicate entry \'ADM1027\' for key \'admission_number\'', '{\"first_name\":\"Miguel\",\"last_name\":\"Meyers\",\"gender\":\"Other\",\"date_of_birth\":\"2018-07-23\",\"blood_group\":\"O-\",\"nationality\":\"Guam\",\"phone_number\":\"+1-703-524-7224x14355\",\"email\":\"michael51@garcia-jones.com\",\"address\":\"514 Kerr Knolls Suite 609, East Amy, MN 67586\",\"city\":\"Barberborough\",\"state\":\"Ohio\",\"postal_code\":\"61424\",\"admission_number\":\"ADM1027\",\"admission_date\":\"2024-06-29\",\"class\":\"3\",\"section\":\"A\",\"roll_number\":\"93\",\"academic_year\":\"2024-2025\",\"father_name\":\"Robert Johnson\",\"mother_name\":\"Joan Gamble\",\"parent_occupation\":\"Information systems manager\",\"standard_id\":7}'),
(1158, 26, 30, 'ADM1028', 'Duplicate entry \'ADM1028\' for key \'admission_number\'', '{\"first_name\":\"Justin\",\"last_name\":\"Foster\",\"gender\":\"Other\",\"date_of_birth\":\"2010-08-17\",\"blood_group\":\"AB-\",\"nationality\":\"Switzerland\",\"phone_number\":\"001-237-541-6916x4594\",\"email\":\"ijarvis@gmail.com\",\"address\":\"3865 Lee Locks Apt. 607, Coreytown, OR 53567\",\"city\":\"West Lisaside\",\"state\":\"Minnesota\",\"postal_code\":\"54304\",\"admission_number\":\"ADM1028\",\"admission_date\":\"2024-01-17\",\"class\":\"3\",\"section\":\"C\",\"roll_number\":\"51\",\"academic_year\":\"2023-2024\",\"father_name\":\"Nathan Ross\",\"mother_name\":\"Alexandra Beasley\",\"parent_occupation\":\"Risk manager\",\"standard_id\":7}'),
(1159, 26, 31, 'ADM1029', 'Duplicate entry \'ADM1029\' for key \'admission_number\'', '{\"first_name\":\"Angelica\",\"last_name\":\"Randall\",\"gender\":\"Other\",\"date_of_birth\":\"2012-01-07\",\"blood_group\":\"B-\",\"nationality\":\"Russian Federation\",\"phone_number\":\"(864)387-3345x460\",\"email\":\"ibrady@rodriguez.com\",\"address\":\"8248 Cook Stream Apt. 255, New Courtney, NJ 37840\",\"city\":\"Lisaview\",\"state\":\"Alabama\",\"postal_code\":\"71108\",\"admission_number\":\"ADM1029\",\"admission_date\":\"2024-04-06\",\"class\":\"3\",\"section\":\"C\",\"roll_number\":\"64\",\"academic_year\":\"2023-2024\",\"father_name\":\"Austin Clarke\",\"mother_name\":\"Mrs. Tracie Boyd\",\"parent_occupation\":\"Software engineer\",\"standard_id\":1}'),
(1160, 26, 32, 'ADM1030', 'Duplicate entry \'ADM1030\' for key \'admission_number\'', '{\"first_name\":\"Cynthia\",\"last_name\":\"Mckinney\",\"gender\":\"Female\",\"date_of_birth\":\"2010-10-06\",\"blood_group\":\"O-\",\"nationality\":\"Ukraine\",\"phone_number\":\"+1-213-962-6311x257\",\"email\":\"carlos38@davis.com\",\"address\":\"964 Dudley Plaza, Davisport, MT 26742\",\"city\":\"North Jacobberg\",\"state\":\"Utah\",\"postal_code\":\"51603\",\"admission_number\":\"ADM1030\",\"admission_date\":\"2023-09-24\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"17\",\"academic_year\":\"2023-2024\",\"father_name\":\"Guy Goodwin\",\"mother_name\":\"Susan Monroe\",\"parent_occupation\":\"Insurance underwriter\",\"standard_id\":3}'),
(1161, 26, 33, 'ADM1031', 'Duplicate entry \'ADM1031\' for key \'admission_number\'', '{\"first_name\":\"Ricardo\",\"last_name\":\"Wong\",\"gender\":\"Male\",\"date_of_birth\":\"2014-03-22\",\"blood_group\":\"A-\",\"nationality\":\"Malta\",\"phone_number\":\"001-210-770-6734x3843\",\"email\":\"royosborn@yahoo.com\",\"address\":\"70440 Huynh Keys, Kevinport, NH 41386\",\"city\":\"Nealberg\",\"state\":\"Wyoming\",\"postal_code\":\"78154\",\"admission_number\":\"ADM1031\",\"admission_date\":\"2023-10-04\",\"class\":\"2\",\"section\":\"B\",\"roll_number\":\"55\",\"academic_year\":\"2024-2025\",\"father_name\":\"Benjamin Simmons\",\"mother_name\":\"Angela Boyd\",\"parent_occupation\":\"Dance movement psychotherapist\",\"standard_id\":2}'),
(1162, 26, 34, 'ADM1032', 'Duplicate entry \'ADM1032\' for key \'admission_number\'', '{\"first_name\":\"Kurt\",\"last_name\":\"Turner\",\"gender\":\"Other\",\"date_of_birth\":\"2011-11-17\",\"blood_group\":\"A-\",\"nationality\":\"Canada\",\"phone_number\":\"001-159-618-4011x8368\",\"email\":\"richardfarmer@cooper.com\",\"address\":\"762 Schultz Station Suite 283, West Jeffrey, MD 48192\",\"city\":\"Port Patrickland\",\"state\":\"Illinois\",\"postal_code\":\"26613\",\"admission_number\":\"ADM1032\",\"admission_date\":\"2024-01-19\",\"class\":\"2\",\"section\":\"B\",\"roll_number\":\"83\",\"academic_year\":\"2024-2025\",\"father_name\":\"Howard Hurst\",\"mother_name\":\"Julia Martinez\",\"parent_occupation\":\"Surveyor, insurance\",\"standard_id\":10}'),
(1163, 26, 35, 'ADM1033', 'Duplicate entry \'ADM1033\' for key \'admission_number\'', '{\"first_name\":\"Rebecca\",\"last_name\":\"Jones\",\"gender\":\"Male\",\"date_of_birth\":\"2010-11-10\",\"blood_group\":\"AB-\",\"nationality\":\"Mayotte\",\"phone_number\":\"9974905490\",\"email\":\"william46@burns-miller.com\",\"address\":\"50146 Erin Points, Acevedohaven, WV 27095\",\"city\":\"South Mark\",\"state\":\"South Dakota\",\"postal_code\":\"73464\",\"admission_number\":\"ADM1033\",\"admission_date\":\"2024-04-04\",\"class\":\"6\",\"section\":\"A\",\"roll_number\":\"58\",\"academic_year\":\"2024-2025\",\"father_name\":\"David Wright\",\"mother_name\":\"Deanna Harrison\",\"parent_occupation\":\"Engineer, site\",\"standard_id\":9}'),
(1164, 26, 36, 'ADM1034', 'Duplicate entry \'ADM1034\' for key \'admission_number\'', '{\"first_name\":\"Jennifer\",\"last_name\":\"Gomez\",\"gender\":\"Other\",\"date_of_birth\":\"2020-05-03\",\"blood_group\":\"AB-\",\"nationality\":\"Netherlands\",\"phone_number\":\"647-569-5519x079\",\"email\":\"murphychristine@hotmail.com\",\"address\":\"656 Briana Landing, East Gregoryton, CA 47293\",\"city\":\"New Stephaniebury\",\"state\":\"Tennessee\",\"postal_code\":\"86416\",\"admission_number\":\"ADM1034\",\"admission_date\":\"2023-06-07\",\"class\":\"8\",\"section\":\"A\",\"roll_number\":\"13\",\"academic_year\":\"2023-2024\",\"father_name\":\"Nicholas Kane\",\"mother_name\":\"Denise Martin\",\"parent_occupation\":\"Stage manager\",\"standard_id\":9}'),
(1165, 26, 37, 'ADM1035', 'Duplicate entry \'ADM1035\' for key \'admission_number\'', '{\"first_name\":\"Margaret\",\"last_name\":\"Bauer\",\"gender\":\"Male\",\"date_of_birth\":\"2010-12-14\",\"blood_group\":\"AB+\",\"nationality\":\"Montserrat\",\"phone_number\":\"(125)864-2123\",\"email\":\"kristin76@gmail.com\",\"address\":\"761 Marie Wall Suite 715, Amyton, SD 85904\",\"city\":\"Beckerberg\",\"state\":\"Georgia\",\"postal_code\":\"87137\",\"admission_number\":\"ADM1035\",\"admission_date\":\"2024-05-09\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"98\",\"academic_year\":\"2023-2024\",\"father_name\":\"Michael Conley\",\"mother_name\":\"Katie Kennedy\",\"parent_occupation\":\"Chemical engineer\",\"standard_id\":7}'),
(1166, 26, 38, 'ADM1036', 'Duplicate entry \'ADM1036\' for key \'admission_number\'', '{\"first_name\":\"Matthew\",\"last_name\":\"Cooper\",\"gender\":\"Female\",\"date_of_birth\":\"2007-06-03\",\"blood_group\":\"B-\",\"nationality\":\"Barbados\",\"phone_number\":\"747-876-6967x804\",\"email\":\"wporter@johnston.com\",\"address\":\"USNV Garcia, FPO AP 33964\",\"city\":\"Port Amandaside\",\"state\":\"Virginia\",\"postal_code\":\"57227\",\"admission_number\":\"ADM1036\",\"admission_date\":\"2024-04-27\",\"class\":\"1\",\"section\":\"A\",\"roll_number\":\"92\",\"academic_year\":\"2023-2024\",\"father_name\":\"Jonathan Carter\",\"mother_name\":\"Brooke Porter\",\"parent_occupation\":\"Statistician\",\"standard_id\":10}');
INSERT INTO `upload_failed_rows` (`id`, `upload_id`, `row_number`, `admission_number`, `error_message`, `data`) VALUES
(1167, 26, 39, 'ADM1037', 'Duplicate entry \'ADM1037\' for key \'admission_number\'', '{\"first_name\":\"Victor\",\"last_name\":\"Bates\",\"gender\":\"Female\",\"date_of_birth\":\"2010-09-30\",\"blood_group\":\"AB+\",\"nationality\":\"Benin\",\"phone_number\":\"(196)627-4034x58486\",\"email\":\"fsimon@heath.org\",\"address\":\"4311 Catherine Lodge, New Paulside, CT 45963\",\"city\":\"West Michaelfurt\",\"state\":\"Ohio\",\"postal_code\":\"40776\",\"admission_number\":\"ADM1037\",\"admission_date\":\"2024-10-31\",\"class\":\"4\",\"section\":\"A\",\"roll_number\":\"88\",\"academic_year\":\"2023-2024\",\"father_name\":\"Andrew Walker\",\"mother_name\":\"Kelly Fletcher\",\"parent_occupation\":\"Diagnostic radiographer\",\"standard_id\":7}'),
(1168, 26, 40, 'ADM1038', 'Duplicate entry \'ADM1038\' for key \'admission_number\'', '{\"first_name\":\"Wanda\",\"last_name\":\"Tucker\",\"gender\":\"Other\",\"date_of_birth\":\"2018-10-16\",\"blood_group\":\"O+\",\"nationality\":\"Tonga\",\"phone_number\":\"5772455470\",\"email\":\"bthornton@phillips-mason.com\",\"address\":\"08069 Bradford Lodge, West Tracyport, MI 21992\",\"city\":\"Benjaminshire\",\"state\":\"Illinois\",\"postal_code\":\"26146\",\"admission_number\":\"ADM1038\",\"admission_date\":\"2025-02-07\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"16\",\"academic_year\":\"2024-2025\",\"father_name\":\"Anthony Ramirez\",\"mother_name\":\"Michelle Riley DDS\",\"parent_occupation\":\"Nurse, learning disability\",\"standard_id\":8}'),
(1169, 26, 41, 'ADM1039', 'Duplicate entry \'ADM1039\' for key \'admission_number\'', '{\"first_name\":\"Stephanie\",\"last_name\":\"Shields\",\"gender\":\"Male\",\"date_of_birth\":\"2014-11-23\",\"blood_group\":\"A-\",\"nationality\":\"Egypt\",\"phone_number\":\"+1-737-566-1254\",\"email\":\"anthonyhughes@cameron-russell.com\",\"address\":\"1728 Daniel Corner, North Jamie, AL 60439\",\"city\":\"West Michelle\",\"state\":\"Oklahoma\",\"postal_code\":\"98849\",\"admission_number\":\"ADM1039\",\"admission_date\":\"2024-01-01\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"11\",\"academic_year\":\"2024-2025\",\"father_name\":\"John Shah\",\"mother_name\":\"Lindsey Nelson\",\"parent_occupation\":\"Veterinary surgeon\",\"standard_id\":5}'),
(1170, 26, 42, 'ADM1040', 'Duplicate entry \'ADM1040\' for key \'admission_number\'', '{\"first_name\":\"Jonathan\",\"last_name\":\"Rhodes\",\"gender\":\"Other\",\"date_of_birth\":\"2008-12-31\",\"blood_group\":\"B-\",\"nationality\":\"French Southern Territories\",\"phone_number\":\"(284)406-8249\",\"email\":\"zhorton@olsen-brandt.com\",\"address\":\"55786 Knight Crossroad Suite 268, Montoyaside, OH 45999\",\"city\":\"Taylorfurt\",\"state\":\"Arizona\",\"postal_code\":\"70281\",\"admission_number\":\"ADM1040\",\"admission_date\":\"2024-11-17\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"80\",\"academic_year\":\"2023-2024\",\"father_name\":\"Matthew Garcia\",\"mother_name\":\"Jessica Owens\",\"parent_occupation\":\"Customer service manager\",\"standard_id\":1}'),
(1171, 26, 43, 'ADM1041', 'Duplicate entry \'ADM1041\' for key \'admission_number\'', '{\"first_name\":\"Melissa\",\"last_name\":\"Benson\",\"gender\":\"Other\",\"date_of_birth\":\"2008-06-13\",\"blood_group\":\"O-\",\"nationality\":\"Botswana\",\"phone_number\":\"6173680420\",\"email\":\"gregorysellers@gmail.com\",\"address\":\"5571 Powell Plains Apt. 642, Tonyachester, RI 25930\",\"city\":\"Olsonmouth\",\"state\":\"Washington\",\"postal_code\":\"12667\",\"admission_number\":\"ADM1041\",\"admission_date\":\"2024-01-04\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"48\",\"academic_year\":\"2023-2024\",\"father_name\":\"Robert West\",\"mother_name\":\"Sabrina Williams\",\"parent_occupation\":\"Logistics and distribution manager\",\"standard_id\":7}'),
(1172, 26, 44, 'ADM1042', 'Duplicate entry \'ADM1042\' for key \'admission_number\'', '{\"first_name\":\"Kaylee\",\"last_name\":\"Estrada\",\"gender\":\"Other\",\"date_of_birth\":\"2007-08-16\",\"blood_group\":\"A-\",\"nationality\":\"Sweden\",\"phone_number\":\"3978860276\",\"email\":\"gentryjustin@gmail.com\",\"address\":\"0491 Baker Island Apt. 566, Carlmouth, MT 51061\",\"city\":\"Walshview\",\"state\":\"Kentucky\",\"postal_code\":\"85099\",\"admission_number\":\"ADM1042\",\"admission_date\":\"2025-01-21\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"22\",\"academic_year\":\"2023-2024\",\"father_name\":\"Ryan Smith\",\"mother_name\":\"Angela Smith\",\"parent_occupation\":\"Chartered certified accountant\",\"standard_id\":6}'),
(1173, 26, 45, 'ADM1043', 'Duplicate entry \'ADM1043\' for key \'admission_number\'', '{\"first_name\":\"Jonathan\",\"last_name\":\"Nixon\",\"gender\":\"Male\",\"date_of_birth\":\"2007-10-13\",\"blood_group\":\"O-\",\"nationality\":\"Norway\",\"phone_number\":\"001-341-264-5675x155\",\"email\":\"heidiramos@hotmail.com\",\"address\":\"92864 Davis Cape Suite 453, Smithberg, TX 07871\",\"city\":\"North Emma\",\"state\":\"Montana\",\"postal_code\":\"52745\",\"admission_number\":\"ADM1043\",\"admission_date\":\"2024-05-04\",\"class\":\"1\",\"section\":\"B\",\"roll_number\":\"44\",\"academic_year\":\"2023-2024\",\"father_name\":\"William Mitchell\",\"mother_name\":\"Jessica Martinez\",\"parent_occupation\":\"Sports coach\",\"standard_id\":5}'),
(1174, 26, 46, 'ADM1044', 'Duplicate entry \'ADM1044\' for key \'admission_number\'', '{\"first_name\":\"Sandra\",\"last_name\":\"Parks\",\"gender\":\"Male\",\"date_of_birth\":\"2015-11-19\",\"blood_group\":\"B-\",\"nationality\":\"Fiji\",\"phone_number\":\"001-219-192-4985\",\"email\":\"jerickson@gmail.com\",\"address\":\"3952 Vasquez Motorway, Lake Anthony, WI 99438\",\"city\":\"Port Glenn\",\"state\":\"Wisconsin\",\"postal_code\":\"13492\",\"admission_number\":\"ADM1044\",\"admission_date\":\"2023-06-11\",\"class\":\"1\",\"section\":\"A\",\"roll_number\":\"79\",\"academic_year\":\"2023-2024\",\"father_name\":\"Shane Sloan\",\"mother_name\":\"Christina Hansen\",\"parent_occupation\":\"Agricultural consultant\",\"standard_id\":2}'),
(1175, 26, 47, 'ADM1045', 'Duplicate entry \'ADM1045\' for key \'admission_number\'', '{\"first_name\":\"Timothy\",\"last_name\":\"Perez\",\"gender\":\"Other\",\"date_of_birth\":\"2014-12-27\",\"blood_group\":\"B-\",\"nationality\":\"Armenia\",\"phone_number\":\"(931)161-0039x6793\",\"email\":\"cmcmillan@gmail.com\",\"address\":\"02864 Flynn Valleys Suite 971, Natalieburgh, RI 57043\",\"city\":\"West Raymondside\",\"state\":\"New Mexico\",\"postal_code\":\"49050\",\"admission_number\":\"ADM1045\",\"admission_date\":\"2023-11-11\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"54\",\"academic_year\":\"2024-2025\",\"father_name\":\"Patrick Turner\",\"mother_name\":\"Nicole Nguyen\",\"parent_occupation\":\"Insurance broker\",\"standard_id\":2}'),
(1176, 26, 48, 'ADM1046', 'Duplicate entry \'ADM1046\' for key \'admission_number\'', '{\"first_name\":\"Kristen\",\"last_name\":\"Harris\",\"gender\":\"Male\",\"date_of_birth\":\"2015-08-25\",\"blood_group\":\"A-\",\"nationality\":\"Dominican Republic\",\"phone_number\":\"+1-116-681-7506x497\",\"email\":\"david30@gmail.com\",\"address\":\"Unit 4709 Box 7874, DPO AP 77020\",\"city\":\"Lake Josephmouth\",\"state\":\"North Carolina\",\"postal_code\":\"28416\",\"admission_number\":\"ADM1046\",\"admission_date\":\"2025-03-24\",\"class\":\"7\",\"section\":\"C\",\"roll_number\":\"21\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mr. Ian Quinn\",\"mother_name\":\"Jennifer Murphy\",\"parent_occupation\":\"Copywriter, advertising\",\"standard_id\":1}'),
(1177, 26, 49, 'ADM1047', 'Duplicate entry \'ADM1047\' for key \'admission_number\'', '{\"first_name\":\"Michael\",\"last_name\":\"Mejia\",\"gender\":\"Female\",\"date_of_birth\":\"2017-11-07\",\"blood_group\":\"O+\",\"nationality\":\"Nauru\",\"phone_number\":\"+1-627-851-0037x3390\",\"email\":\"stevenjohnson@gmail.com\",\"address\":\"1808 Brown Divide, Williamsonmouth, AR 70729\",\"city\":\"Juanside\",\"state\":\"Montana\",\"postal_code\":\"67046\",\"admission_number\":\"ADM1047\",\"admission_date\":\"2024-06-25\",\"class\":\"5\",\"section\":\"B\",\"roll_number\":\"31\",\"academic_year\":\"2024-2025\",\"father_name\":\"Gary Anderson\",\"mother_name\":\"Amber Smith\",\"parent_occupation\":\"Lexicographer\",\"standard_id\":10}'),
(1178, 26, 50, 'ADM1048', 'Duplicate entry \'ADM1048\' for key \'admission_number\'', '{\"first_name\":\"Adam\",\"last_name\":\"Marsh\",\"gender\":\"Female\",\"date_of_birth\":\"2015-08-16\",\"blood_group\":\"A+\",\"nationality\":\"New Caledonia\",\"phone_number\":\"295.264.1330\",\"email\":\"brenda73@yahoo.com\",\"address\":\"0053 Jerry Street Apt. 482, Mortonside, CO 79894\",\"city\":\"Garciabury\",\"state\":\"Illinois\",\"postal_code\":\"75855\",\"admission_number\":\"ADM1048\",\"admission_date\":\"2025-02-23\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"53\",\"academic_year\":\"2023-2024\",\"father_name\":\"Jeffery Garza\",\"mother_name\":\"Jacqueline Nelson\",\"parent_occupation\":\"Nature conservation officer\",\"standard_id\":1}'),
(1179, 26, 51, 'ADM1049', 'Duplicate entry \'ADM1049\' for key \'admission_number\'', '{\"first_name\":\"Danielle\",\"last_name\":\"Martin\",\"gender\":\"Male\",\"date_of_birth\":\"2011-10-27\",\"blood_group\":\"O+\",\"nationality\":\"Bouvet Island (Bouvetoya)\",\"phone_number\":\"500-421-9012\",\"email\":\"williamsjon@crawford-turner.com\",\"address\":\"6661 Cisneros Falls, Michellemouth, KS 22126\",\"city\":\"North Joan\",\"state\":\"Massachusetts\",\"postal_code\":\"45299\",\"admission_number\":\"ADM1049\",\"admission_date\":\"2023-10-09\",\"class\":\"5\",\"section\":\"C\",\"roll_number\":\"69\",\"academic_year\":\"2024-2025\",\"father_name\":\"Carl Williams\",\"mother_name\":\"Patricia Ford\",\"parent_occupation\":\"Theme park manager\",\"standard_id\":8}'),
(1180, 27, 2, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"Name:\",\"__EMPTY_5\":\"Date:\"}'),
(1181, 27, 3, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"Phone No:\"}'),
(1182, 27, 4, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"Email Id:\"}'),
(1183, 27, 5, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"I hereby agree to support the Undergarments Project for girls in Sri Lanka.\"}'),
(1184, 27, 6, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"SL.NO\",\"__EMPTY_2\":\"NAME\",\"__EMPTY_5\":\"SIGNATURE\",\"__EMPTY_7\":\"AMOUNT\"}'),
(1185, 27, 7, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":1}'),
(1186, 27, 8, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":2}'),
(1187, 27, 9, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":3}'),
(1188, 27, 10, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":4}'),
(1189, 27, 11, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":5}'),
(1190, 27, 12, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":6}'),
(1191, 27, 13, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":7}'),
(1192, 27, 14, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":8}'),
(1193, 27, 15, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":9}'),
(1194, 27, 16, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":10}'),
(1195, 27, 17, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":11}'),
(1196, 27, 18, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":12}'),
(1197, 27, 19, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":13}'),
(1198, 27, 20, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":14}'),
(1199, 27, 21, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":15}'),
(1200, 27, 22, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_2\":\"TOTAL\"}'),
(1201, 27, 23, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_5\":\"Signature\"}'),
(1202, 27, 24, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"Office Use &\"}'),
(1203, 27, 25, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"Received  $_____________\"}'),
(1204, 27, 26, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"From                                        on_____/_______/_______towards Undergarments\"}'),
(1205, 27, 27, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"Project for girls in Sri Lanka.\"}'),
(1206, 27, 28, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_6\":\"Signature\"}'),
(1207, 27, 29, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_4\":\"Payment Methods:\"}'),
(1208, 27, 30, NULL, 'Column \'first_name\' cannot be null', '{\"__EMPTY_1\":\"e-tranfer : donationsfc@gmail  +   Cheque: Sarvaam Foundation Canada + Paypal : donationsfc@gmail\"}'),
(1209, 28, 2, 'ADM1000', 'Duplicate entry \'ADM1000\' for key \'admission_number\'', '{\"first_name\":\"Daniel\",\"last_name\":\"Thomas\",\"gender\":\"Female\",\"date_of_birth\":\"2011-07-04\",\"blood_group\":\"A-\",\"nationality\":\"Uganda\",\"phone_number\":\"871.273.6529x889\",\"email\":\"janthony@yahoo.com\",\"address\":\"40871 Murray Circle Suite 652, Olivermouth, GA 27572\",\"city\":\"East Russell\",\"state\":\"Delaware\",\"postal_code\":\"52189\",\"admission_number\":\"ADM1000\",\"admission_date\":\"2024-08-08\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"84\",\"academic_year\":\"2023-2024\",\"father_name\":\"Thomas Walker\",\"mother_name\":\"Amy Stevens\",\"parent_occupation\":\"Training and development officer\",\"standard_id\":7}'),
(1210, 28, 3, 'ADM1001', 'Duplicate entry \'ADM1001\' for key \'admission_number\'', '{\"first_name\":\"Julie\",\"last_name\":\"Williams\",\"gender\":\"Other\",\"date_of_birth\":\"2015-05-24\",\"blood_group\":\"O+\",\"nationality\":\"Italy\",\"phone_number\":\"+1-241-176-2913x265\",\"email\":\"riverastefanie@gmail.com\",\"address\":\"451 Tina Mount Apt. 089, Williamsontown, ME 41407\",\"city\":\"Erikatown\",\"state\":\"Massachusetts\",\"postal_code\":\"41589\",\"admission_number\":\"ADM1001\",\"admission_date\":\"2023-08-20\",\"class\":\"4\",\"section\":\"A\",\"roll_number\":\"22\",\"academic_year\":\"2023-2024\",\"father_name\":\"Devin Sawyer\",\"mother_name\":\"Susan Garcia\",\"parent_occupation\":\"Equality and diversity officer\",\"standard_id\":7}'),
(1211, 28, 4, 'ADM1002', 'Duplicate entry \'ADM1002\' for key \'admission_number\'', '{\"first_name\":\"Scott\",\"last_name\":\"Robertson\",\"gender\":\"Female\",\"date_of_birth\":\"2017-11-14\",\"blood_group\":\"O-\",\"nationality\":\"Sao Tome and Principe\",\"phone_number\":\"(752)682-3594\",\"email\":\"bgriffin@pena.com\",\"address\":\"09717 Adams Crest, Reyesfurt, ME 60571\",\"city\":\"Johnhaven\",\"state\":\"New Jersey\",\"postal_code\":\"54184\",\"admission_number\":\"ADM1002\",\"admission_date\":\"2023-12-24\",\"class\":\"2\",\"section\":\"B\",\"roll_number\":\"62\",\"academic_year\":\"2023-2024\",\"father_name\":\"Christopher Lynch\",\"mother_name\":\"Amy Perkins\",\"parent_occupation\":\"Computer games developer\",\"standard_id\":1}'),
(1212, 28, 5, 'ADM1003', 'Duplicate entry \'ADM1003\' for key \'admission_number\'', '{\"first_name\":\"Lisa\",\"last_name\":\"Robinson\",\"gender\":\"Male\",\"date_of_birth\":\"2015-04-27\",\"blood_group\":\"B+\",\"nationality\":\"Togo\",\"phone_number\":\"+1-911-242-4612x74505\",\"email\":\"philip49@gmail.com\",\"address\":\"7902 William Mission Apt. 650, Collinsbury, VA 85927\",\"city\":\"South Jacob\",\"state\":\"Michigan\",\"postal_code\":\"71766\",\"admission_number\":\"ADM1003\",\"admission_date\":\"2024-03-31\",\"class\":\"6\",\"section\":\"C\",\"roll_number\":\"57\",\"academic_year\":\"2023-2024\",\"father_name\":\"Richard Lee\",\"mother_name\":\"Karen Hancock\",\"parent_occupation\":\"Administrator\",\"standard_id\":5}'),
(1213, 28, 6, 'ADM1004', 'Duplicate entry \'ADM1004\' for key \'admission_number\'', '{\"first_name\":\"Steven\",\"last_name\":\"Lopez\",\"gender\":\"Female\",\"date_of_birth\":\"2008-08-13\",\"blood_group\":\"A-\",\"nationality\":\"Cayman Islands\",\"phone_number\":\"(683)793-1521x40726\",\"email\":\"heidismith@hughes.com\",\"address\":\"09790 Mason Valley, Rosstown, IN 61010\",\"city\":\"South Christopher\",\"state\":\"New Hampshire\",\"postal_code\":\"01035\",\"admission_number\":\"ADM1004\",\"admission_date\":\"2024-11-23\",\"class\":\"2\",\"section\":\"C\",\"roll_number\":\"73\",\"academic_year\":\"2023-2024\",\"father_name\":\"Richard Watkins\",\"mother_name\":\"Amy Robinson\",\"parent_occupation\":\"Engineer, chemical\",\"standard_id\":1}'),
(1214, 28, 7, 'ADM1005', 'Duplicate entry \'ADM1005\' for key \'admission_number\'', '{\"first_name\":\"Susan\",\"last_name\":\"Newton\",\"gender\":\"Female\",\"date_of_birth\":\"2012-02-01\",\"blood_group\":\"A+\",\"nationality\":\"Jordan\",\"phone_number\":\"776.879.3410x163\",\"email\":\"parkerruiz@yahoo.com\",\"address\":\"602 Carpenter Well Apt. 277, Henryland, ME 57277\",\"city\":\"South Bryan\",\"state\":\"Nevada\",\"postal_code\":\"89127\",\"admission_number\":\"ADM1005\",\"admission_date\":\"2025-03-21\",\"class\":\"7\",\"section\":\"C\",\"roll_number\":\"38\",\"academic_year\":\"2024-2025\",\"father_name\":\"Todd Hudson\",\"mother_name\":\"Miss Summer Gross\",\"parent_occupation\":\"Interior and spatial designer\",\"standard_id\":6}'),
(1215, 28, 8, 'ADM1006', 'Duplicate entry \'ADM1006\' for key \'admission_number\'', '{\"first_name\":\"Erica\",\"last_name\":\"Murphy\",\"gender\":\"Other\",\"date_of_birth\":\"2006-11-19\",\"blood_group\":\"O-\",\"nationality\":\"Australia\",\"phone_number\":\"(602)592-9662\",\"email\":\"wweaver@yahoo.com\",\"address\":\"990 Suarez Common Apt. 170, Mooneyfort, AL 67352\",\"city\":\"Bishopside\",\"state\":\"Kentucky\",\"postal_code\":\"18026\",\"admission_number\":\"ADM1006\",\"admission_date\":\"2024-04-18\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"65\",\"academic_year\":\"2023-2024\",\"father_name\":\"Timothy Gallagher\",\"mother_name\":\"Sharon Robertson\",\"parent_occupation\":\"Psychiatric nurse\",\"standard_id\":6}'),
(1216, 28, 9, 'ADM1007', 'Duplicate entry \'ADM1007\' for key \'admission_number\'', '{\"first_name\":\"Mario\",\"last_name\":\"Gray\",\"gender\":\"Other\",\"date_of_birth\":\"2011-11-28\",\"blood_group\":\"O-\",\"nationality\":\"Angola\",\"phone_number\":\"416-927-2234x7543\",\"email\":\"cwood@yahoo.com\",\"address\":\"9644 Dunn Well, Lake Cynthia, MA 38078\",\"city\":\"Scottstad\",\"state\":\"New Mexico\",\"postal_code\":\"07695\",\"admission_number\":\"ADM1007\",\"admission_date\":\"2024-06-20\",\"class\":\"5\",\"section\":\"B\",\"roll_number\":\"93\",\"academic_year\":\"2024-2025\",\"father_name\":\"Matthew Reese\",\"mother_name\":\"Marie Moreno\",\"parent_occupation\":\"Surveyor, building control\",\"standard_id\":2}'),
(1217, 28, 10, 'ADM1008', 'Duplicate entry \'ADM1008\' for key \'admission_number\'', '{\"first_name\":\"Erin\",\"last_name\":\"White\",\"gender\":\"Other\",\"date_of_birth\":\"2013-10-27\",\"blood_group\":\"AB-\",\"nationality\":\"Portugal\",\"phone_number\":\"600.883.9762\",\"email\":\"melindastokes@porter.com\",\"address\":\"01252 Davidson Divide Suite 515, Martinburgh, MD 70009\",\"city\":\"South Christinabury\",\"state\":\"Kentucky\",\"postal_code\":\"67345\",\"admission_number\":\"ADM1008\",\"admission_date\":\"2025-05-07\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"49\",\"academic_year\":\"2024-2025\",\"father_name\":\"Marc Vargas\",\"mother_name\":\"Casey Carney\",\"parent_occupation\":\"Engineer, agricultural\",\"standard_id\":10}'),
(1218, 28, 11, 'ADM1009', 'Duplicate entry \'ADM1009\' for key \'admission_number\'', '{\"first_name\":\"Wendy\",\"last_name\":\"Sanford\",\"gender\":\"Female\",\"date_of_birth\":\"2008-07-09\",\"blood_group\":\"O-\",\"nationality\":\"Latvia\",\"phone_number\":\"784.795.9410\",\"email\":\"ryanknox@goodman.com\",\"address\":\"3261 Donna Roads, Hillport, ND 51589\",\"city\":\"Johnsonbury\",\"state\":\"Minnesota\",\"postal_code\":\"45159\",\"admission_number\":\"ADM1009\",\"admission_date\":\"2023-08-12\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"69\",\"academic_year\":\"2024-2025\",\"father_name\":\"Aaron Kidd\",\"mother_name\":\"Monica Petersen\",\"parent_occupation\":\"Analytical chemist\",\"standard_id\":6}'),
(1219, 28, 12, 'ADM1010', 'Duplicate entry \'ADM1010\' for key \'admission_number\'', '{\"first_name\":\"Nicole\",\"last_name\":\"Martinez\",\"gender\":\"Male\",\"date_of_birth\":\"2007-08-15\",\"blood_group\":\"A-\",\"nationality\":\"Kuwait\",\"phone_number\":\"001-782-027-3601x20018\",\"email\":\"james44@ross-wheeler.info\",\"address\":\"71394 Robert Prairie, Baileyview, AZ 35441\",\"city\":\"Griffinmouth\",\"state\":\"West Virginia\",\"postal_code\":\"58903\",\"admission_number\":\"ADM1010\",\"admission_date\":\"2023-10-08\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"50\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mr. Michael Jordan\",\"mother_name\":\"Anna Moore\",\"parent_occupation\":\"Designer, industrial/product\",\"standard_id\":1}'),
(1220, 28, 13, 'ADM1011', 'Duplicate entry \'ADM1011\' for key \'admission_number\'', '{\"first_name\":\"Steven\",\"last_name\":\"Silva\",\"gender\":\"Female\",\"date_of_birth\":\"2015-04-20\",\"blood_group\":\"A-\",\"nationality\":\"Saint Vincent and the Grenadines\",\"phone_number\":\"+1-568-805-1156x1761\",\"email\":\"amanda23@gmail.com\",\"address\":\"1267 Davenport Circle, Greeneborough, WY 57902\",\"city\":\"Booneville\",\"state\":\"Iowa\",\"postal_code\":\"17475\",\"admission_number\":\"ADM1011\",\"admission_date\":\"2024-11-25\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"52\",\"academic_year\":\"2023-2024\",\"father_name\":\"Justin Lee\",\"mother_name\":\"Rachel Gill\",\"parent_occupation\":\"Air cabin crew\",\"standard_id\":3}'),
(1221, 28, 14, 'ADM1012', 'Duplicate entry \'ADM1012\' for key \'admission_number\'', '{\"first_name\":\"James\",\"last_name\":\"Campbell\",\"gender\":\"Female\",\"date_of_birth\":\"2015-05-14\",\"blood_group\":\"O-\",\"nationality\":\"Sri Lanka\",\"phone_number\":\"+1-527-885-5810\",\"email\":\"watsonrebecca@mack.net\",\"address\":\"87428 Joseph Vista Apt. 028, West Lynn, FL 23705\",\"city\":\"Lake Dianaside\",\"state\":\"Wyoming\",\"postal_code\":\"68171\",\"admission_number\":\"ADM1012\",\"admission_date\":\"2023-11-29\",\"class\":\"8\",\"section\":\"C\",\"roll_number\":\"34\",\"academic_year\":\"2023-2024\",\"father_name\":\"Timothy Chavez\",\"mother_name\":\"Mrs. Nicole Coleman\",\"parent_occupation\":\"Scientist, biomedical\",\"standard_id\":7}'),
(1222, 28, 15, 'ADM1013', 'Duplicate entry \'ADM1013\' for key \'admission_number\'', '{\"first_name\":\"Connie\",\"last_name\":\"Jackson\",\"gender\":\"Male\",\"date_of_birth\":\"2009-05-11\",\"blood_group\":\"AB+\",\"nationality\":\"Georgia\",\"phone_number\":\"(399)975-8520\",\"email\":\"daltonmedina@gmail.com\",\"address\":\"915 Valerie Motorway Apt. 060, West Megan, NE 55884\",\"city\":\"Brooksland\",\"state\":\"Connecticut\",\"postal_code\":\"63033\",\"admission_number\":\"ADM1013\",\"admission_date\":\"2024-05-01\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"32\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mark Edwards\",\"mother_name\":\"Brooke Johnson\",\"parent_occupation\":\"Dancer\",\"standard_id\":2}'),
(1223, 28, 16, 'ADM1014', 'Duplicate entry \'ADM1014\' for key \'admission_number\'', '{\"first_name\":\"Francisco\",\"last_name\":\"Fisher\",\"gender\":\"Female\",\"date_of_birth\":\"2010-06-11\",\"blood_group\":\"O-\",\"nationality\":\"Montserrat\",\"phone_number\":\"164-065-7649\",\"email\":\"courtneydavis@davis.com\",\"address\":\"42435 Steven Spring Suite 591, Port Monicaton, NV 09788\",\"city\":\"Williamsland\",\"state\":\"Utah\",\"postal_code\":\"61975\",\"admission_number\":\"ADM1014\",\"admission_date\":\"2024-12-01\",\"class\":\"8\",\"section\":\"C\",\"roll_number\":\"27\",\"academic_year\":\"2023-2024\",\"father_name\":\"Antonio Marsh\",\"mother_name\":\"Amanda Washington\",\"parent_occupation\":\"Media buyer\",\"standard_id\":5}'),
(1224, 28, 17, 'ADM1015', 'Duplicate entry \'ADM1015\' for key \'admission_number\'', '{\"first_name\":\"Ashley\",\"last_name\":\"Brandt\",\"gender\":\"Female\",\"date_of_birth\":\"2013-09-06\",\"blood_group\":\"A-\",\"nationality\":\"Puerto Rico\",\"phone_number\":\"+1-028-800-6316x39377\",\"email\":\"anthonymurray@hotmail.com\",\"address\":\"925 Stevens Mill Apt. 706, North Kimberlybury, FL 85652\",\"city\":\"New Lanceland\",\"state\":\"Arizona\",\"postal_code\":\"92027\",\"admission_number\":\"ADM1015\",\"admission_date\":\"2024-10-03\",\"class\":\"8\",\"section\":\"A\",\"roll_number\":\"65\",\"academic_year\":\"2023-2024\",\"father_name\":\"Jason Conway\",\"mother_name\":\"Amanda Miller\",\"parent_occupation\":\"Hotel manager\",\"standard_id\":7}'),
(1225, 28, 18, 'ADM1016', 'Duplicate entry \'ADM1016\' for key \'admission_number\'', '{\"first_name\":\"Marcus\",\"last_name\":\"Clay\",\"gender\":\"Female\",\"date_of_birth\":\"2006-08-23\",\"blood_group\":\"O-\",\"nationality\":\"Korea\",\"phone_number\":\"001-349-425-9639x6045\",\"email\":\"jonathanparks@roberts.com\",\"address\":\"254 Carter Drive Apt. 783, Holmesport, AL 46944\",\"city\":\"Port Elizabeth\",\"state\":\"Nebraska\",\"postal_code\":\"18345\",\"admission_number\":\"ADM1016\",\"admission_date\":\"2024-01-28\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"72\",\"academic_year\":\"2024-2025\",\"father_name\":\"Joseph Martinez\",\"mother_name\":\"Susan Riley\",\"parent_occupation\":\"Biomedical scientist\",\"standard_id\":8}'),
(1226, 28, 19, 'ADM1017', 'Duplicate entry \'ADM1017\' for key \'admission_number\'', '{\"first_name\":\"Mark\",\"last_name\":\"Clark\",\"gender\":\"Female\",\"date_of_birth\":\"2006-11-08\",\"blood_group\":\"B-\",\"nationality\":\"Spain\",\"phone_number\":\"1857664662\",\"email\":\"ngarza@gmail.com\",\"address\":\"5459 Cassandra Throughway Apt. 774, Maryland, NV 14180\",\"city\":\"East Tammybury\",\"state\":\"Washington\",\"postal_code\":\"11030\",\"admission_number\":\"ADM1017\",\"admission_date\":\"2025-05-10\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"15\",\"academic_year\":\"2023-2024\",\"father_name\":\"Joseph Ray\",\"mother_name\":\"Lisa Alvarado\",\"parent_occupation\":\"Politician\'s assistant\",\"standard_id\":9}'),
(1227, 28, 20, 'ADM1018', 'Duplicate entry \'ADM1018\' for key \'admission_number\'', '{\"first_name\":\"Jenna\",\"last_name\":\"Rice\",\"gender\":\"Female\",\"date_of_birth\":\"2009-03-02\",\"blood_group\":\"B+\",\"nationality\":\"Philippines\",\"phone_number\":\"001-073-828-9904\",\"email\":\"pamelaburke@hotmail.com\",\"address\":\"171 Dalton Key Suite 196, Michellefurt, MA 99180\",\"city\":\"West Cody\",\"state\":\"Michigan\",\"postal_code\":\"74966\",\"admission_number\":\"ADM1018\",\"admission_date\":\"2023-06-17\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"74\",\"academic_year\":\"2024-2025\",\"father_name\":\"Eric Shaw\",\"mother_name\":\"Kimberly Payne\",\"parent_occupation\":\"English as a second language teacher\",\"standard_id\":4}'),
(1228, 28, 21, 'ADM1019', 'Duplicate entry \'ADM1019\' for key \'admission_number\'', '{\"first_name\":\"Robin\",\"last_name\":\"Hicks\",\"gender\":\"Other\",\"date_of_birth\":\"2015-07-02\",\"blood_group\":\"B+\",\"nationality\":\"Morocco\",\"phone_number\":\"088-123-9296x26444\",\"email\":\"hernandezkeith@hotmail.com\",\"address\":\"6288 Garrett Pine, Lewismouth, GA 16789\",\"city\":\"Bennettmouth\",\"state\":\"Connecticut\",\"postal_code\":\"62014\",\"admission_number\":\"ADM1019\",\"admission_date\":\"2023-05-22\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"16\",\"academic_year\":\"2023-2024\",\"father_name\":\"Tanner Shaw\",\"mother_name\":\"Ms. Tara Rowe\",\"parent_occupation\":\"Contractor\",\"standard_id\":3}'),
(1229, 28, 22, 'ADM1020', 'Duplicate entry \'ADM1020\' for key \'admission_number\'', '{\"first_name\":\"Jennifer\",\"last_name\":\"Salazar\",\"gender\":\"Male\",\"date_of_birth\":\"2010-09-16\",\"blood_group\":\"A+\",\"nationality\":\"Liechtenstein\",\"phone_number\":\"+1-129-496-2687x86734\",\"email\":\"anthonyjohnson@hotmail.com\",\"address\":\"358 Timothy Springs, North Courtneyberg, AL 29250\",\"city\":\"Jacquelinefort\",\"state\":\"Nebraska\",\"postal_code\":\"84380\",\"admission_number\":\"ADM1020\",\"admission_date\":\"2023-12-31\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"89\",\"academic_year\":\"2024-2025\",\"father_name\":\"Jeff Mack\",\"mother_name\":\"Jasmine Stephenson\",\"parent_occupation\":\"Print production planner\",\"standard_id\":10}'),
(1230, 28, 23, 'ADM1021', 'Duplicate entry \'ADM1021\' for key \'admission_number\'', '{\"first_name\":\"Nathan\",\"last_name\":\"Rodriguez\",\"gender\":\"Male\",\"date_of_birth\":\"2019-10-28\",\"blood_group\":\"B-\",\"nationality\":\"Mauritius\",\"phone_number\":\"659-855-6327x85414\",\"email\":\"jmcdonald@hotmail.com\",\"address\":\"16065 Lane Prairie Suite 459, Mathewsmouth, NV 81440\",\"city\":\"South Taylorfort\",\"state\":\"Arkansas\",\"postal_code\":\"83347\",\"admission_number\":\"ADM1021\",\"admission_date\":\"2024-05-18\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"27\",\"academic_year\":\"2023-2024\",\"father_name\":\"Patrick Brown\",\"mother_name\":\"Michele Callahan\",\"parent_occupation\":\"Human resources officer\",\"standard_id\":2}'),
(1231, 28, 24, 'ADM1022', 'Duplicate entry \'ADM1022\' for key \'admission_number\'', '{\"first_name\":\"Matthew\",\"last_name\":\"Torres\",\"gender\":\"Other\",\"date_of_birth\":\"2016-01-30\",\"blood_group\":\"B+\",\"nationality\":\"Gabon\",\"phone_number\":\"+1-003-847-4329x729\",\"email\":\"ilarson@dunlap.com\",\"address\":\"0277 Michael Expressway Suite 585, Heatherton, MN 84808\",\"city\":\"Port Andrea\",\"state\":\"Nevada\",\"postal_code\":\"79567\",\"admission_number\":\"ADM1022\",\"admission_date\":\"2023-09-03\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"58\",\"academic_year\":\"2023-2024\",\"father_name\":\"Aaron Wood\",\"mother_name\":\"Danielle Nichols\",\"parent_occupation\":\"Race relations officer\",\"standard_id\":2}'),
(1232, 28, 25, 'ADM1023', 'Duplicate entry \'ADM1023\' for key \'admission_number\'', '{\"first_name\":\"Cynthia\",\"last_name\":\"Johnson\",\"gender\":\"Other\",\"date_of_birth\":\"2012-09-27\",\"blood_group\":\"O-\",\"nationality\":\"United Arab Emirates\",\"phone_number\":\"359-222-3597x5579\",\"email\":\"ijackson@gmail.com\",\"address\":\"93462 Justin Shore, Randolphborough, KS 09259\",\"city\":\"Lake Alyssaburgh\",\"state\":\"Wyoming\",\"postal_code\":\"07474\",\"admission_number\":\"ADM1023\",\"admission_date\":\"2023-12-29\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"29\",\"academic_year\":\"2023-2024\",\"father_name\":\"Joseph Mcbride\",\"mother_name\":\"Regina Cowan\",\"parent_occupation\":\"Geophysical data processor\",\"standard_id\":3}'),
(1233, 28, 26, 'ADM1024', 'Duplicate entry \'ADM1024\' for key \'admission_number\'', '{\"first_name\":\"Amber\",\"last_name\":\"Morton\",\"gender\":\"Female\",\"date_of_birth\":\"2018-08-22\",\"blood_group\":\"AB-\",\"nationality\":\"France\",\"phone_number\":\"+1-895-795-0921x683\",\"email\":\"hernandezdonald@webster.com\",\"address\":\"85096 Smith Dam Suite 146, Lake Matthew, NE 69062\",\"city\":\"North Audrey\",\"state\":\"Vermont\",\"postal_code\":\"08138\",\"admission_number\":\"ADM1024\",\"admission_date\":\"2023-07-24\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"17\",\"academic_year\":\"2024-2025\",\"father_name\":\"Derek Cardenas\",\"mother_name\":\"Bailey Carter\",\"parent_occupation\":\"Medical sales representative\",\"standard_id\":8}'),
(1234, 28, 27, 'ADM1025', 'Duplicate entry \'ADM1025\' for key \'admission_number\'', '{\"first_name\":\"Valerie\",\"last_name\":\"Mills\",\"gender\":\"Male\",\"date_of_birth\":\"2008-09-09\",\"blood_group\":\"O-\",\"nationality\":\"Mauritius\",\"phone_number\":\"(009)278-5353\",\"email\":\"tdawson@smith.info\",\"address\":\"167 Long Street, Amyport, WI 24092\",\"city\":\"Cathyton\",\"state\":\"Wisconsin\",\"postal_code\":\"95602\",\"admission_number\":\"ADM1025\",\"admission_date\":\"2024-03-05\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"22\",\"academic_year\":\"2024-2025\",\"father_name\":\"Tracy Mccoy\",\"mother_name\":\"Casey Allen\",\"parent_occupation\":\"Phytotherapist\",\"standard_id\":6}'),
(1235, 28, 28, 'ADM1026', 'Duplicate entry \'ADM1026\' for key \'admission_number\'', '{\"first_name\":\"Jessica\",\"last_name\":\"West\",\"gender\":\"Female\",\"date_of_birth\":\"2017-10-15\",\"blood_group\":\"A+\",\"nationality\":\"New Caledonia\",\"phone_number\":\"224.849.6491x181\",\"email\":\"lbutler@turner-lewis.net\",\"address\":\"7099 Amy Port Suite 646, Martinport, IN 49409\",\"city\":\"Aguirrechester\",\"state\":\"Delaware\",\"postal_code\":\"25961\",\"admission_number\":\"ADM1026\",\"admission_date\":\"2023-10-23\",\"class\":\"4\",\"section\":\"C\",\"roll_number\":\"21\",\"academic_year\":\"2023-2024\",\"father_name\":\"David Stone\",\"mother_name\":\"Kristen Morgan\",\"parent_occupation\":\"Recruitment consultant\",\"standard_id\":3}'),
(1236, 28, 29, 'ADM1027', 'Duplicate entry \'ADM1027\' for key \'admission_number\'', '{\"first_name\":\"Miguel\",\"last_name\":\"Meyers\",\"gender\":\"Other\",\"date_of_birth\":\"2018-07-23\",\"blood_group\":\"O-\",\"nationality\":\"Guam\",\"phone_number\":\"+1-703-524-7224x14355\",\"email\":\"michael51@garcia-jones.com\",\"address\":\"514 Kerr Knolls Suite 609, East Amy, MN 67586\",\"city\":\"Barberborough\",\"state\":\"Ohio\",\"postal_code\":\"61424\",\"admission_number\":\"ADM1027\",\"admission_date\":\"2024-06-29\",\"class\":\"3\",\"section\":\"A\",\"roll_number\":\"93\",\"academic_year\":\"2024-2025\",\"father_name\":\"Robert Johnson\",\"mother_name\":\"Joan Gamble\",\"parent_occupation\":\"Information systems manager\",\"standard_id\":7}'),
(1237, 28, 30, 'ADM1028', 'Duplicate entry \'ADM1028\' for key \'admission_number\'', '{\"first_name\":\"Justin\",\"last_name\":\"Foster\",\"gender\":\"Other\",\"date_of_birth\":\"2010-08-17\",\"blood_group\":\"AB-\",\"nationality\":\"Switzerland\",\"phone_number\":\"001-237-541-6916x4594\",\"email\":\"ijarvis@gmail.com\",\"address\":\"3865 Lee Locks Apt. 607, Coreytown, OR 53567\",\"city\":\"West Lisaside\",\"state\":\"Minnesota\",\"postal_code\":\"54304\",\"admission_number\":\"ADM1028\",\"admission_date\":\"2024-01-17\",\"class\":\"3\",\"section\":\"C\",\"roll_number\":\"51\",\"academic_year\":\"2023-2024\",\"father_name\":\"Nathan Ross\",\"mother_name\":\"Alexandra Beasley\",\"parent_occupation\":\"Risk manager\",\"standard_id\":7}'),
(1238, 28, 31, 'ADM1029', 'Duplicate entry \'ADM1029\' for key \'admission_number\'', '{\"first_name\":\"Angelica\",\"last_name\":\"Randall\",\"gender\":\"Other\",\"date_of_birth\":\"2012-01-07\",\"blood_group\":\"B-\",\"nationality\":\"Russian Federation\",\"phone_number\":\"(864)387-3345x460\",\"email\":\"ibrady@rodriguez.com\",\"address\":\"8248 Cook Stream Apt. 255, New Courtney, NJ 37840\",\"city\":\"Lisaview\",\"state\":\"Alabama\",\"postal_code\":\"71108\",\"admission_number\":\"ADM1029\",\"admission_date\":\"2024-04-06\",\"class\":\"3\",\"section\":\"C\",\"roll_number\":\"64\",\"academic_year\":\"2023-2024\",\"father_name\":\"Austin Clarke\",\"mother_name\":\"Mrs. Tracie Boyd\",\"parent_occupation\":\"Software engineer\",\"standard_id\":1}'),
(1239, 28, 32, 'ADM1030', 'Duplicate entry \'ADM1030\' for key \'admission_number\'', '{\"first_name\":\"Cynthia\",\"last_name\":\"Mckinney\",\"gender\":\"Female\",\"date_of_birth\":\"2010-10-06\",\"blood_group\":\"O-\",\"nationality\":\"Ukraine\",\"phone_number\":\"+1-213-962-6311x257\",\"email\":\"carlos38@davis.com\",\"address\":\"964 Dudley Plaza, Davisport, MT 26742\",\"city\":\"North Jacobberg\",\"state\":\"Utah\",\"postal_code\":\"51603\",\"admission_number\":\"ADM1030\",\"admission_date\":\"2023-09-24\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"17\",\"academic_year\":\"2023-2024\",\"father_name\":\"Guy Goodwin\",\"mother_name\":\"Susan Monroe\",\"parent_occupation\":\"Insurance underwriter\",\"standard_id\":3}'),
(1240, 28, 33, 'ADM1031', 'Duplicate entry \'ADM1031\' for key \'admission_number\'', '{\"first_name\":\"Ricardo\",\"last_name\":\"Wong\",\"gender\":\"Male\",\"date_of_birth\":\"2014-03-22\",\"blood_group\":\"A-\",\"nationality\":\"Malta\",\"phone_number\":\"001-210-770-6734x3843\",\"email\":\"royosborn@yahoo.com\",\"address\":\"70440 Huynh Keys, Kevinport, NH 41386\",\"city\":\"Nealberg\",\"state\":\"Wyoming\",\"postal_code\":\"78154\",\"admission_number\":\"ADM1031\",\"admission_date\":\"2023-10-04\",\"class\":\"2\",\"section\":\"B\",\"roll_number\":\"55\",\"academic_year\":\"2024-2025\",\"father_name\":\"Benjamin Simmons\",\"mother_name\":\"Angela Boyd\",\"parent_occupation\":\"Dance movement psychotherapist\",\"standard_id\":2}'),
(1241, 28, 34, 'ADM1032', 'Duplicate entry \'ADM1032\' for key \'admission_number\'', '{\"first_name\":\"Kurt\",\"last_name\":\"Turner\",\"gender\":\"Other\",\"date_of_birth\":\"2011-11-17\",\"blood_group\":\"A-\",\"nationality\":\"Canada\",\"phone_number\":\"001-159-618-4011x8368\",\"email\":\"richardfarmer@cooper.com\",\"address\":\"762 Schultz Station Suite 283, West Jeffrey, MD 48192\",\"city\":\"Port Patrickland\",\"state\":\"Illinois\",\"postal_code\":\"26613\",\"admission_number\":\"ADM1032\",\"admission_date\":\"2024-01-19\",\"class\":\"2\",\"section\":\"B\",\"roll_number\":\"83\",\"academic_year\":\"2024-2025\",\"father_name\":\"Howard Hurst\",\"mother_name\":\"Julia Martinez\",\"parent_occupation\":\"Surveyor, insurance\",\"standard_id\":10}'),
(1242, 28, 35, 'ADM1033', 'Duplicate entry \'ADM1033\' for key \'admission_number\'', '{\"first_name\":\"Rebecca\",\"last_name\":\"Jones\",\"gender\":\"Male\",\"date_of_birth\":\"2010-11-10\",\"blood_group\":\"AB-\",\"nationality\":\"Mayotte\",\"phone_number\":\"9974905490\",\"email\":\"william46@burns-miller.com\",\"address\":\"50146 Erin Points, Acevedohaven, WV 27095\",\"city\":\"South Mark\",\"state\":\"South Dakota\",\"postal_code\":\"73464\",\"admission_number\":\"ADM1033\",\"admission_date\":\"2024-04-04\",\"class\":\"6\",\"section\":\"A\",\"roll_number\":\"58\",\"academic_year\":\"2024-2025\",\"father_name\":\"David Wright\",\"mother_name\":\"Deanna Harrison\",\"parent_occupation\":\"Engineer, site\",\"standard_id\":9}'),
(1243, 28, 36, 'ADM1034', 'Duplicate entry \'ADM1034\' for key \'admission_number\'', '{\"first_name\":\"Jennifer\",\"last_name\":\"Gomez\",\"gender\":\"Other\",\"date_of_birth\":\"2020-05-03\",\"blood_group\":\"AB-\",\"nationality\":\"Netherlands\",\"phone_number\":\"647-569-5519x079\",\"email\":\"murphychristine@hotmail.com\",\"address\":\"656 Briana Landing, East Gregoryton, CA 47293\",\"city\":\"New Stephaniebury\",\"state\":\"Tennessee\",\"postal_code\":\"86416\",\"admission_number\":\"ADM1034\",\"admission_date\":\"2023-06-07\",\"class\":\"8\",\"section\":\"A\",\"roll_number\":\"13\",\"academic_year\":\"2023-2024\",\"father_name\":\"Nicholas Kane\",\"mother_name\":\"Denise Martin\",\"parent_occupation\":\"Stage manager\",\"standard_id\":9}'),
(1244, 28, 37, 'ADM1035', 'Duplicate entry \'ADM1035\' for key \'admission_number\'', '{\"first_name\":\"Margaret\",\"last_name\":\"Bauer\",\"gender\":\"Male\",\"date_of_birth\":\"2010-12-14\",\"blood_group\":\"AB+\",\"nationality\":\"Montserrat\",\"phone_number\":\"(125)864-2123\",\"email\":\"kristin76@gmail.com\",\"address\":\"761 Marie Wall Suite 715, Amyton, SD 85904\",\"city\":\"Beckerberg\",\"state\":\"Georgia\",\"postal_code\":\"87137\",\"admission_number\":\"ADM1035\",\"admission_date\":\"2024-05-09\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"98\",\"academic_year\":\"2023-2024\",\"father_name\":\"Michael Conley\",\"mother_name\":\"Katie Kennedy\",\"parent_occupation\":\"Chemical engineer\",\"standard_id\":7}'),
(1245, 28, 38, 'ADM1036', 'Duplicate entry \'ADM1036\' for key \'admission_number\'', '{\"first_name\":\"Matthew\",\"last_name\":\"Cooper\",\"gender\":\"Female\",\"date_of_birth\":\"2007-06-03\",\"blood_group\":\"B-\",\"nationality\":\"Barbados\",\"phone_number\":\"747-876-6967x804\",\"email\":\"wporter@johnston.com\",\"address\":\"USNV Garcia, FPO AP 33964\",\"city\":\"Port Amandaside\",\"state\":\"Virginia\",\"postal_code\":\"57227\",\"admission_number\":\"ADM1036\",\"admission_date\":\"2024-04-27\",\"class\":\"1\",\"section\":\"A\",\"roll_number\":\"92\",\"academic_year\":\"2023-2024\",\"father_name\":\"Jonathan Carter\",\"mother_name\":\"Brooke Porter\",\"parent_occupation\":\"Statistician\",\"standard_id\":10}'),
(1246, 28, 39, 'ADM1037', 'Duplicate entry \'ADM1037\' for key \'admission_number\'', '{\"first_name\":\"Victor\",\"last_name\":\"Bates\",\"gender\":\"Female\",\"date_of_birth\":\"2010-09-30\",\"blood_group\":\"AB+\",\"nationality\":\"Benin\",\"phone_number\":\"(196)627-4034x58486\",\"email\":\"fsimon@heath.org\",\"address\":\"4311 Catherine Lodge, New Paulside, CT 45963\",\"city\":\"West Michaelfurt\",\"state\":\"Ohio\",\"postal_code\":\"40776\",\"admission_number\":\"ADM1037\",\"admission_date\":\"2024-10-31\",\"class\":\"4\",\"section\":\"A\",\"roll_number\":\"88\",\"academic_year\":\"2023-2024\",\"father_name\":\"Andrew Walker\",\"mother_name\":\"Kelly Fletcher\",\"parent_occupation\":\"Diagnostic radiographer\",\"standard_id\":7}'),
(1247, 28, 40, 'ADM1038', 'Duplicate entry \'ADM1038\' for key \'admission_number\'', '{\"first_name\":\"Wanda\",\"last_name\":\"Tucker\",\"gender\":\"Other\",\"date_of_birth\":\"2018-10-16\",\"blood_group\":\"O+\",\"nationality\":\"Tonga\",\"phone_number\":\"5772455470\",\"email\":\"bthornton@phillips-mason.com\",\"address\":\"08069 Bradford Lodge, West Tracyport, MI 21992\",\"city\":\"Benjaminshire\",\"state\":\"Illinois\",\"postal_code\":\"26146\",\"admission_number\":\"ADM1038\",\"admission_date\":\"2025-02-07\",\"class\":\"3\",\"section\":\"B\",\"roll_number\":\"16\",\"academic_year\":\"2024-2025\",\"father_name\":\"Anthony Ramirez\",\"mother_name\":\"Michelle Riley DDS\",\"parent_occupation\":\"Nurse, learning disability\",\"standard_id\":8}'),
(1248, 28, 41, 'ADM1039', 'Duplicate entry \'ADM1039\' for key \'admission_number\'', '{\"first_name\":\"Stephanie\",\"last_name\":\"Shields\",\"gender\":\"Male\",\"date_of_birth\":\"2014-11-23\",\"blood_group\":\"A-\",\"nationality\":\"Egypt\",\"phone_number\":\"+1-737-566-1254\",\"email\":\"anthonyhughes@cameron-russell.com\",\"address\":\"1728 Daniel Corner, North Jamie, AL 60439\",\"city\":\"West Michelle\",\"state\":\"Oklahoma\",\"postal_code\":\"98849\",\"admission_number\":\"ADM1039\",\"admission_date\":\"2024-01-01\",\"class\":\"6\",\"section\":\"B\",\"roll_number\":\"11\",\"academic_year\":\"2024-2025\",\"father_name\":\"John Shah\",\"mother_name\":\"Lindsey Nelson\",\"parent_occupation\":\"Veterinary surgeon\",\"standard_id\":5}'),
(1249, 28, 42, 'ADM1040', 'Duplicate entry \'ADM1040\' for key \'admission_number\'', '{\"first_name\":\"Jonathan\",\"last_name\":\"Rhodes\",\"gender\":\"Other\",\"date_of_birth\":\"2008-12-31\",\"blood_group\":\"B-\",\"nationality\":\"French Southern Territories\",\"phone_number\":\"(284)406-8249\",\"email\":\"zhorton@olsen-brandt.com\",\"address\":\"55786 Knight Crossroad Suite 268, Montoyaside, OH 45999\",\"city\":\"Taylorfurt\",\"state\":\"Arizona\",\"postal_code\":\"70281\",\"admission_number\":\"ADM1040\",\"admission_date\":\"2024-11-17\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"80\",\"academic_year\":\"2023-2024\",\"father_name\":\"Matthew Garcia\",\"mother_name\":\"Jessica Owens\",\"parent_occupation\":\"Customer service manager\",\"standard_id\":1}'),
(1250, 28, 43, 'ADM1041', 'Duplicate entry \'ADM1041\' for key \'admission_number\'', '{\"first_name\":\"Melissa\",\"last_name\":\"Benson\",\"gender\":\"Other\",\"date_of_birth\":\"2008-06-13\",\"blood_group\":\"O-\",\"nationality\":\"Botswana\",\"phone_number\":\"6173680420\",\"email\":\"gregorysellers@gmail.com\",\"address\":\"5571 Powell Plains Apt. 642, Tonyachester, RI 25930\",\"city\":\"Olsonmouth\",\"state\":\"Washington\",\"postal_code\":\"12667\",\"admission_number\":\"ADM1041\",\"admission_date\":\"2024-01-04\",\"class\":\"5\",\"section\":\"A\",\"roll_number\":\"48\",\"academic_year\":\"2023-2024\",\"father_name\":\"Robert West\",\"mother_name\":\"Sabrina Williams\",\"parent_occupation\":\"Logistics and distribution manager\",\"standard_id\":7}'),
(1251, 28, 44, 'ADM1042', 'Duplicate entry \'ADM1042\' for key \'admission_number\'', '{\"first_name\":\"Kaylee\",\"last_name\":\"Estrada\",\"gender\":\"Other\",\"date_of_birth\":\"2007-08-16\",\"blood_group\":\"A-\",\"nationality\":\"Sweden\",\"phone_number\":\"3978860276\",\"email\":\"gentryjustin@gmail.com\",\"address\":\"0491 Baker Island Apt. 566, Carlmouth, MT 51061\",\"city\":\"Walshview\",\"state\":\"Kentucky\",\"postal_code\":\"85099\",\"admission_number\":\"ADM1042\",\"admission_date\":\"2025-01-21\",\"class\":\"4\",\"section\":\"B\",\"roll_number\":\"22\",\"academic_year\":\"2023-2024\",\"father_name\":\"Ryan Smith\",\"mother_name\":\"Angela Smith\",\"parent_occupation\":\"Chartered certified accountant\",\"standard_id\":6}'),
(1252, 28, 45, 'ADM1043', 'Duplicate entry \'ADM1043\' for key \'admission_number\'', '{\"first_name\":\"Jonathan\",\"last_name\":\"Nixon\",\"gender\":\"Male\",\"date_of_birth\":\"2007-10-13\",\"blood_group\":\"O-\",\"nationality\":\"Norway\",\"phone_number\":\"001-341-264-5675x155\",\"email\":\"heidiramos@hotmail.com\",\"address\":\"92864 Davis Cape Suite 453, Smithberg, TX 07871\",\"city\":\"North Emma\",\"state\":\"Montana\",\"postal_code\":\"52745\",\"admission_number\":\"ADM1043\",\"admission_date\":\"2024-05-04\",\"class\":\"1\",\"section\":\"B\",\"roll_number\":\"44\",\"academic_year\":\"2023-2024\",\"father_name\":\"William Mitchell\",\"mother_name\":\"Jessica Martinez\",\"parent_occupation\":\"Sports coach\",\"standard_id\":5}'),
(1253, 28, 46, 'ADM1044', 'Duplicate entry \'ADM1044\' for key \'admission_number\'', '{\"first_name\":\"Sandra\",\"last_name\":\"Parks\",\"gender\":\"Male\",\"date_of_birth\":\"2015-11-19\",\"blood_group\":\"B-\",\"nationality\":\"Fiji\",\"phone_number\":\"001-219-192-4985\",\"email\":\"jerickson@gmail.com\",\"address\":\"3952 Vasquez Motorway, Lake Anthony, WI 99438\",\"city\":\"Port Glenn\",\"state\":\"Wisconsin\",\"postal_code\":\"13492\",\"admission_number\":\"ADM1044\",\"admission_date\":\"2023-06-11\",\"class\":\"1\",\"section\":\"A\",\"roll_number\":\"79\",\"academic_year\":\"2023-2024\",\"father_name\":\"Shane Sloan\",\"mother_name\":\"Christina Hansen\",\"parent_occupation\":\"Agricultural consultant\",\"standard_id\":2}'),
(1254, 28, 47, 'ADM1045', 'Duplicate entry \'ADM1045\' for key \'admission_number\'', '{\"first_name\":\"Timothy\",\"last_name\":\"Perez\",\"gender\":\"Other\",\"date_of_birth\":\"2014-12-27\",\"blood_group\":\"B-\",\"nationality\":\"Armenia\",\"phone_number\":\"(931)161-0039x6793\",\"email\":\"cmcmillan@gmail.com\",\"address\":\"02864 Flynn Valleys Suite 971, Natalieburgh, RI 57043\",\"city\":\"West Raymondside\",\"state\":\"New Mexico\",\"postal_code\":\"49050\",\"admission_number\":\"ADM1045\",\"admission_date\":\"2023-11-11\",\"class\":\"8\",\"section\":\"B\",\"roll_number\":\"54\",\"academic_year\":\"2024-2025\",\"father_name\":\"Patrick Turner\",\"mother_name\":\"Nicole Nguyen\",\"parent_occupation\":\"Insurance broker\",\"standard_id\":2}'),
(1255, 28, 48, 'ADM1046', 'Duplicate entry \'ADM1046\' for key \'admission_number\'', '{\"first_name\":\"Kristen\",\"last_name\":\"Harris\",\"gender\":\"Male\",\"date_of_birth\":\"2015-08-25\",\"blood_group\":\"A-\",\"nationality\":\"Dominican Republic\",\"phone_number\":\"+1-116-681-7506x497\",\"email\":\"david30@gmail.com\",\"address\":\"Unit 4709 Box 7874, DPO AP 77020\",\"city\":\"Lake Josephmouth\",\"state\":\"North Carolina\",\"postal_code\":\"28416\",\"admission_number\":\"ADM1046\",\"admission_date\":\"2025-03-24\",\"class\":\"7\",\"section\":\"C\",\"roll_number\":\"21\",\"academic_year\":\"2024-2025\",\"father_name\":\"Mr. Ian Quinn\",\"mother_name\":\"Jennifer Murphy\",\"parent_occupation\":\"Copywriter, advertising\",\"standard_id\":1}'),
(1256, 28, 49, 'ADM1047', 'Duplicate entry \'ADM1047\' for key \'admission_number\'', '{\"first_name\":\"Michael\",\"last_name\":\"Mejia\",\"gender\":\"Female\",\"date_of_birth\":\"2017-11-07\",\"blood_group\":\"O+\",\"nationality\":\"Nauru\",\"phone_number\":\"+1-627-851-0037x3390\",\"email\":\"stevenjohnson@gmail.com\",\"address\":\"1808 Brown Divide, Williamsonmouth, AR 70729\",\"city\":\"Juanside\",\"state\":\"Montana\",\"postal_code\":\"67046\",\"admission_number\":\"ADM1047\",\"admission_date\":\"2024-06-25\",\"class\":\"5\",\"section\":\"B\",\"roll_number\":\"31\",\"academic_year\":\"2024-2025\",\"father_name\":\"Gary Anderson\",\"mother_name\":\"Amber Smith\",\"parent_occupation\":\"Lexicographer\",\"standard_id\":10}'),
(1257, 28, 50, 'ADM1048', 'Duplicate entry \'ADM1048\' for key \'admission_number\'', '{\"first_name\":\"Adam\",\"last_name\":\"Marsh\",\"gender\":\"Female\",\"date_of_birth\":\"2015-08-16\",\"blood_group\":\"A+\",\"nationality\":\"New Caledonia\",\"phone_number\":\"295.264.1330\",\"email\":\"brenda73@yahoo.com\",\"address\":\"0053 Jerry Street Apt. 482, Mortonside, CO 79894\",\"city\":\"Garciabury\",\"state\":\"Illinois\",\"postal_code\":\"75855\",\"admission_number\":\"ADM1048\",\"admission_date\":\"2025-02-23\",\"class\":\"2\",\"section\":\"A\",\"roll_number\":\"53\",\"academic_year\":\"2023-2024\",\"father_name\":\"Jeffery Garza\",\"mother_name\":\"Jacqueline Nelson\",\"parent_occupation\":\"Nature conservation officer\",\"standard_id\":1}');
INSERT INTO `upload_failed_rows` (`id`, `upload_id`, `row_number`, `admission_number`, `error_message`, `data`) VALUES
(1258, 28, 51, 'ADM1049', 'Duplicate entry \'ADM1049\' for key \'admission_number\'', '{\"first_name\":\"Danielle\",\"last_name\":\"Martin\",\"gender\":\"Male\",\"date_of_birth\":\"2011-10-27\",\"blood_group\":\"O+\",\"nationality\":\"Bouvet Island (Bouvetoya)\",\"phone_number\":\"500-421-9012\",\"email\":\"williamsjon@crawford-turner.com\",\"address\":\"6661 Cisneros Falls, Michellemouth, KS 22126\",\"city\":\"North Joan\",\"state\":\"Massachusetts\",\"postal_code\":\"45299\",\"admission_number\":\"ADM1049\",\"admission_date\":\"2023-10-09\",\"class\":\"5\",\"section\":\"C\",\"roll_number\":\"69\",\"academic_year\":\"2024-2025\",\"father_name\":\"Carl Williams\",\"mother_name\":\"Patricia Ford\",\"parent_occupation\":\"Theme park manager\",\"standard_id\":8}');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('superadmin','admin','teacher','staff') DEFAULT 'staff',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'Daneil', 'daniel@claret.com', '$2b$10$RtKjZD16xmMvI08eH3aZ4uPQAJil.uqrgdImib29fI/EKAB8X0McG', 'superadmin', '2025-05-19 10:55:15');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `academic_records`
--
ALTER TABLE `academic_records`
  ADD PRIMARY KEY (`record_id`),
  ADD KEY `student_id` (`student_id`);

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `fees`
--
ALTER TABLE `fees`
  ADD PRIMARY KEY (`id`),
  ADD KEY `standard_id` (`standard_id`),
  ADD KEY `fk_fees_course` (`course_id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_students_id` (`students_id`),
  ADD KEY `fk_fees_id` (`fees_id`);

--
-- Indexes for table `standards`
--
ALTER TABLE `standards`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`student_id`),
  ADD UNIQUE KEY `admission_number` (`admission_number`),
  ADD KEY `fk_standard` (`standard_id`),
  ADD KEY `fk_students_course` (`course_id`);

--
-- Indexes for table `student_fees`
--
ALTER TABLE `student_fees`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`),
  ADD KEY `fee_id` (`fee_id`);

--
-- Indexes for table `tokens`
--
ALTER TABLE `tokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `uploads`
--
ALTER TABLE `uploads`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `upload_failed_rows`
--
ALTER TABLE `upload_failed_rows`
  ADD PRIMARY KEY (`id`),
  ADD KEY `upload_id` (`upload_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `academic_records`
--
ALTER TABLE `academic_records`
  MODIFY `record_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=142;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `fees`
--
ALTER TABLE `fees`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT for table `standards`
--
ALTER TABLE `standards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `student_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1582;

--
-- AUTO_INCREMENT for table `student_fees`
--
ALTER TABLE `student_fees`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `tokens`
--
ALTER TABLE `tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `uploads`
--
ALTER TABLE `uploads`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `upload_failed_rows`
--
ALTER TABLE `upload_failed_rows`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1259;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `academic_records`
--
ALTER TABLE `academic_records`
  ADD CONSTRAINT `academic_records_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE;

--
-- Constraints for table `fees`
--
ALTER TABLE `fees`
  ADD CONSTRAINT `fees_ibfk_1` FOREIGN KEY (`standard_id`) REFERENCES `standards` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_fees_course` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`);

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_fees_id` FOREIGN KEY (`fees_id`) REFERENCES `fees` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_students_id` FOREIGN KEY (`students_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE;

--
-- Constraints for table `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `fk_standard` FOREIGN KEY (`standard_id`) REFERENCES `standards` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_students_course` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`);

--
-- Constraints for table `student_fees`
--
ALTER TABLE `student_fees`
  ADD CONSTRAINT `student_fees_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`),
  ADD CONSTRAINT `student_fees_ibfk_2` FOREIGN KEY (`fee_id`) REFERENCES `fees` (`id`);

--
-- Constraints for table `tokens`
--
ALTER TABLE `tokens`
  ADD CONSTRAINT `tokens_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE;

--
-- Constraints for table `upload_failed_rows`
--
ALTER TABLE `upload_failed_rows`
  ADD CONSTRAINT `upload_failed_rows_ibfk_1` FOREIGN KEY (`upload_id`) REFERENCES `uploads` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
