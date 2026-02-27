-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 27, 2026 at 05:58 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `library_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `books`
--

CREATE TABLE `books` (
  `bid` int(11) NOT NULL,
  `btitle` varchar(255) NOT NULL,
  `cid` int(11) NOT NULL,
  `bqty` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `books`
--

INSERT INTO `books` (`bid`, `btitle`, `cid`, `bqty`) VALUES
(16, 'เกี่ยวกับแมวตัวหนึ่ง', 4, 0),
(17, 'เขียน Python 101', 3, 1),
(18, 'เคมีสำเร็จรูป', 7, 1),
(19, 'มาเขียน React จาก 0', 3, 1),
(20, 'library of freedom', 4, 0);

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `cid` int(11) NOT NULL,
  `cname` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`cid`, `cname`) VALUES
(3, 'คอมพิวเตอร์'),
(4, 'นิยาย'),
(7, 'วิทยาศาสตร์');

-- --------------------------------------------------------

--
-- Table structure for table `transections`
--

CREATE TABLE `transections` (
  `tid` int(11) NOT NULL,
  `uid` int(11) NOT NULL,
  `bid` int(11) NOT NULL,
  `tlend` datetime DEFAULT NULL,
  `trest` datetime DEFAULT NULL,
  `tstat` varchar(50) DEFAULT 'borrowed',
  `tqty` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transections`
--

INSERT INTO `transections` (`tid`, `uid`, `bid`, `tlend`, `trest`, `tstat`, `tqty`) VALUES
(13, 11, 16, '2026-02-27 10:18:07', '2026-03-05 23:59:59', 'borrowed', 1),
(14, 9, 17, '2026-02-27 10:18:58', '2026-02-27 10:19:40', 'returned', 0),
(15, 10, 19, '2026-02-27 10:21:04', '2026-02-27 10:21:21', 'returned', 0),
(16, 10, 20, '2026-02-27 10:21:30', '2026-02-28 23:59:59', 'borrowed', 1),
(17, 11, 18, '2026-02-27 10:56:30', '2026-02-27 10:56:50', 'returned', 0);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') DEFAULT 'user',
  `department` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `department`, `created_at`) VALUES
(9, 'Mongkol', '67319010042@skntc.ac.th', '$2b$10$6fv.MLEkTgYX5d2HGSmUSeIws1FTVXQ0dYaRQNmVoYviD3/fzls6S', 'admin', 'General', '2026-02-27 03:07:22'),
(10, 'สมชาย', 'suphamanee81@gmail.com', '$2b$10$xAO8RO1XzV4GPeUPQRIpAuDKzzgXrXxVWTshzHjB9MM8ov/MOI9ri', 'user', 'General', '2026-02-27 03:15:54'),
(11, 'ผู้ใช้ท่านหนึ่ง', 'library@xam.com', '$2b$10$JnnUYLZW.FbhGc4quf6.p.G/TulSkgqPBMUQadmj9O/3sVuzu/5Py', 'user', 'General', '2026-02-27 03:17:41');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`bid`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`cid`),
  ADD UNIQUE KEY `cname` (`cname`);

--
-- Indexes for table `transections`
--
ALTER TABLE `transections`
  ADD PRIMARY KEY (`tid`),
  ADD KEY `bid` (`bid`),
  ADD KEY `fk_transections_users` (`uid`);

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
-- AUTO_INCREMENT for table `books`
--
ALTER TABLE `books`
  MODIFY `bid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `cid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `transections`
--
ALTER TABLE `transections`
  MODIFY `tid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `transections`
--
ALTER TABLE `transections`
  ADD CONSTRAINT `fk_transections_users` FOREIGN KEY (`uid`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `transections_ibfk_2` FOREIGN KEY (`bid`) REFERENCES `books` (`bid`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
