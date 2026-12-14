-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Creato il: Dic 14, 2026 alle 11:27
-- Versione del server: 10.4.32-MariaDB
-- Versione PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `unisafari`
--

-- --------------------------------------------------------

--
-- Struttura della tabella `animali`
--

CREATE TABLE `animali` (
  `codice` int(11) NOT NULL,
  `nome` varchar(80) NOT NULL,
  `specie` varchar(80) NOT NULL,
  `peso` double NOT NULL,
  `recinto_codice` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `animali`
--

INSERT INTO `animali` (`codice`, `nome`, `specie`, `peso`, `recinto_codice`) VALUES
(1, 'Jumbo', 'Elefante', 4264.4, 1),
(2, 'Mara', 'Elefante', 3586, 1),
(3, 'Bomba', 'Elefante', 3637.6, 1),
(4, 'Kiko', 'Giraffa', 1028.5, 2),
(5, 'Zawadi', 'Giraffa', 859.6, 2),
(6, 'Jaffa', 'Giraffa', 1126.8, 2),
(7, 'Nala', 'Giraffa', 995.9, 2),
(8, 'Geraldine', 'Giraffa', 884.2, 2),
(9, 'Zora', 'Zebra', 390.3, 3),
(10, 'Stripe', 'Zebra', 258.2, 3),
(11, 'Rafiki', 'Zebra', 261.4, 3),
(12, 'Marty', 'Zebra', 373.9, 3),
(13, 'Bibi', 'Zebra', 392.8, 3),
(14, 'Dora', 'Zebra', 285.7, 3),
(15, 'Zuma', 'Zebra', 333, 3),
(16, 'Banana', 'Scimmia', 6.7, 4),
(17, 'Momo', 'Scimmia', 10.5, 4),
(18, 'Cita', 'Scimmia', 31.7, 4),
(19, 'Titti', 'Scimmia', 16.6, 4),
(20, 'Rocco', 'Scimmia', 8.7, 4),
(21, 'Gino', 'Scimmia', 10.5, 4),
(22, 'Nina', 'Scimmia', 33.3, 4),
(23, 'Lilli', 'Scimmia', 7.2, 4),
(24, 'Gigi', 'Scimmia', 32.2, 4),
(25, 'Mimi', 'Scimmia', 22.6, 4),
(26, 'Pippo', 'Scimmia', 24, 4),
(27, 'Tarzan', 'Scimmia', 13.7, 4),
(28, 'Kiki', 'Scimmia', 25.4, 4),
(29, 'Fufi', 'Scimmia', 15.2, 4),
(30, 'Coco', 'Scimmia', 22.6, 4),
(31, 'Leo', 'Tartaruga', 84.3, 5),
(32, 'Donatello', 'Tartaruga', 108.4, 5),
(33, 'Speedy', 'Tartaruga', 33.3, 5),
(34, 'Guscio', 'Tartaruga', 27.3, 5),
(35, 'Ugo', 'Tartaruga', 48.8, 5),
(36, 'Gilda', 'Tartaruga', 13.6, 5),
(37, 'Dante', 'Tartaruga', 92.7, 5),
(38, 'Nonna Rosa', 'Tartaruga', 105.1, 5),
(39, 'Mina', 'Tartaruga', 74.2, 5),
(40, 'Tommaso', 'Tartaruga', 108.9, 5),
(41, 'Tato', 'Tartaruga', 91.9, 5),
(42, 'Tina', 'Tartaruga', 93.8, 5),
(43, 'Raffaello', 'Tartaruga', 27.8, 5),
(44, 'Bruno', 'Tartaruga', 75.5, 5),
(45, 'Nemo', 'Tartaruga', 21.4, 5),
(46, 'Perla', 'Tartaruga', 78.2, 5),
(47, 'Olga', 'Tartaruga', 12.7, 5),
(48, 'Lenta', 'Tartaruga', 100.6, 5),
(49, 'Pina', 'Tartaruga', 72, 5),
(50, 'Sasso', 'Tartaruga', 77.6, 5),
(58, 'Spencer', 'Elefante', 500, 1);

-- --------------------------------------------------------

--
-- Struttura della tabella `distributori`
--

CREATE TABLE `distributori` (
  `codice` int(11) NOT NULL,
  `nome` varchar(150) NOT NULL,
  `tipo` varchar(30) NOT NULL,
  `percentuale` int(11) NOT NULL,
  `recinto_codice` int(11) NOT NULL,
  `utente_email` varchar(150) DEFAULT NULL,
  `alimento` varchar(150) NOT NULL,
  `unita` varchar(10) NOT NULL,
  `capacita` double NOT NULL,
  `erogazione_media` double NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `distributori`
--

INSERT INTO `distributori` (`codice`, `nome`, `tipo`, `percentuale`, `recinto_codice`, `utente_email`, `alimento`, `unita`, `capacita`, `erogazione_media`) VALUES
(1, 'Distributore di cibo - Savana degli Elefanti', 'cibo', 12, 1, 'riccardo.costa@hotmail.com', 'Noccioline tostate non salate', 'kg', 200, 15),
(2, 'Distributore di cibo - Altopiano delle Giraffe', 'cibo', 19, 2, 'mauro.martini@icloud.com', 'Foglie di acacia', 'kg', 150, 10),
(3, 'Distributore di cibo - Pianura delle Zebre', 'cibo', 44, 3, 'alba.pizzo@icloud.com', 'Fieno', 'kg', 180, 12),
(4, 'Distributore di cibo - Foresta delle Scimmie', 'cibo', 43, 4, 'riccardo.costa@hotmail.com', 'Banane', 'kg', 60, 4),
(5, 'Distributore di cibo - Stagno delle Tartarughe', 'cibo', 30, 5, 'mauro.martini@icloud.com', 'Lattuga', 'kg', 25, 1.5);

-- --------------------------------------------------------

--
-- Struttura della tabella `eventi`
--

CREATE TABLE `eventi` (
  `codice` int(11) NOT NULL,
  `titolo` varchar(150) NOT NULL,
  `data_ora` datetime NOT NULL,
  `tipo` varchar(40) NOT NULL,
  `recinto_codice` int(11) DEFAULT NULL,
  `distributore_codice` int(11) DEFAULT NULL,
  `utente_email` varchar(150) DEFAULT NULL,
  `nota_aggiuntiva` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `eventi`
--

INSERT INTO `eventi` (`codice`, `titolo`, `data_ora`, `tipo`, `recinto_codice`, `distributore_codice`, `utente_email`, `nota_aggiuntiva`) VALUES
(1, 'Pasto Giraffe', '2026-11-05 13:00:00', 'pasto', 2, NULL, 'riccardo.costa@hotmail.com', NULL),
(3, 'Ricarica Distributore Noccioline', '2026-11-24 16:30:00', 'ricarica', 1, 1, 'riccardo.costa@hotmail.com', NULL),
(4, 'Ispezione recinzione esterna', '2026-11-25 09:00:00', 'ispezione', 2, NULL, 'pio.morrone@gmail.com', NULL),
(5, 'Manutenzione', '2026-11-27 10:00:00', 'manutenzione', 4, 4, 'riccardo.costa@hotmail.com', NULL),
(6, 'Ricarica Distributore Foglie di acacia', '2026-11-26 08:30:00', 'ricarica', 2, 2, 'mauro.martini@icloud.com', NULL),
(10, 'Visita veterinaria Elefanti', '2026-11-12 11:45:00', 'visita_veterinaria', 1, NULL, 'gabriele.deluca@gmail.com', NULL),
(11, 'Visita veterinaria Zebre', '2026-11-21 13:00:00', 'visita_veterinaria', 3, NULL, 'vittorio.petrillo@yahoo.com', NULL),
(12, 'Visita veterinaria Scimmie', '2026-11-26 14:30:00', 'visita_veterinaria', 4, NULL, 'cristiano.sartori@gmail.com', NULL),
(13, 'Visita veterinaria Tartarughe', '2026-11-08 13:30:00', 'visita_veterinaria', 5, NULL, 'vittorio.petrillo@yahoo.com', NULL),
(14, 'Pulizia recinto Elefanti', '2026-11-27 08:00:00', 'pulizia', 1, NULL, 'franco.cattaneo@icloud.com', NULL),
(15, 'Pulizia recinto Zebre', '2026-11-26 08:00:00', 'pulizia', 3, NULL, 'alba.pizzo@icloud.com', NULL),
(16, 'Pulizia recinto Tartarughe', '2026-11-27 07:00:00', 'pulizia', 5, NULL, 'viola.carbone@yahoo.com', NULL);

-- --------------------------------------------------------

--
-- Struttura della tabella `manutenzioni`
--

CREATE TABLE `manutenzioni` (
  `codice` int(11) NOT NULL,
  `distributore_codice` int(11) NOT NULL,
  `tecnico_email` varchar(150) NOT NULL,
  `data_ora` datetime NOT NULL,
  `interventi` text NOT NULL,
  `prossima_revisione` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `manutenzioni`
--

INSERT INTO `manutenzioni` (`codice`, `distributore_codice`, `tecnico_email`, `data_ora`, `interventi`, `prossima_revisione`) VALUES
(1, 1, 'mario.rossi@unisafari.it', '2026-10-19 11:30:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-11-18'),
(2, 1, 'mario.rossi@unisafari.it', '2026-11-18 11:30:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-12-18'),
(7, 2, 'chiara.benedetti@unisafari.it', '2026-10-16 13:15:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-11-15'),
(8, 2, 'mario.rossi@unisafari.it', '2026-11-15 13:15:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-12-15'),
(13, 3, 'elena.marchetti@unisafari.it', '2026-10-23 13:30:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-11-22'),
(14, 3, 'chiara.benedetti@unisafari.it', '2026-11-22 13:30:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-12-22'),
(19, 4, 'elena.marchetti@unisafari.it', '2026-09-28 10:00:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-10-28'),
(20, 4, 'chiara.benedetti@unisafari.it', '2026-10-28 10:00:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-11-27'),
(25, 5, 'mario.rossi@unisafari.it', '2026-10-04 14:30:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-11-03'),
(26, 5, 'chiara.benedetti@unisafari.it', '2026-11-03 14:30:00', 'Pulizia tramoggia, lubrificazione ingranaggi coclea, ricalibrazione cella di carico.', '2026-12-03');

-- --------------------------------------------------------

--
-- Struttura della tabella `programmazione`
--

CREATE TABLE `programmazione` (
  `codice` int(11) NOT NULL,
  `nome` varchar(100) NOT NULL,
  `orario` time NOT NULL,
  `utente_email` varchar(150) DEFAULT NULL,
  `codice_recinto` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `programmazione`
--

INSERT INTO `programmazione` (`codice`, `nome`, `orario`, `utente_email`, `codice_recinto`) VALUES
(1, 'Colazione elefanti', '07:30:00', 'cristiano.sartori@gmail.com', 1),
(2, 'Pranzo elefanti', '12:30:00', 'gabriele.deluca@gmail.com', 1),
(3, 'Cena elefanti', '17:30:00', 'vittorio.petrillo@yahoo.com', 1),
(4, 'Colazione giraffe', '08:00:00', 'nicoletta.rinaldi@gmail.com', 2),
(5, 'Pranzo giraffe', '13:00:00', 'riccardo.costa@hotmail.com', 2),
(6, 'Cena giraffe', '17:00:00', 'franco.cattaneo@icloud.com', 2),
(7, 'Colazione zebre', '07:45:00', 'vittoria.valente@gmail.com', 3),
(8, 'Pranzo zebre', '12:45:00', 'mauro.martini@icloud.com', 3),
(9, 'Cena zebre', '17:15:00', 'viola.carbone@yahoo.com', 3),
(10, 'Colazione scimmie', '08:30:00', 'pio.morrone@gmail.com', 4),
(11, 'Pranzo scimmie', '12:00:00', 'alba.pizzo@icloud.com', 4),
(12, 'Merenda scimmie', '16:00:00', 'milena.gentile@gmail.com', 4),
(13, 'Colazione tartarughe', '09:00:00', 'eleonora.gatti@icloud.com', 5),
(14, 'Pranzo tartarughe', '13:00:00', 'cristiano.sartori@gmail.com', 5),
(15, 'Cena tartarughe', '17:00:00', 'gabriele.deluca@gmail.com', 5);

-- --------------------------------------------------------

--
-- Struttura della tabella `programmazione_distributori`
--

CREATE TABLE `programmazione_distributori` (
  `programmazione_codice` int(11) NOT NULL,
  `distributore_codice` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `programmazione_distributori`
--

INSERT INTO `programmazione_distributori` (`programmazione_codice`, `distributore_codice`) VALUES
(1, 1),
(2, 1),
(3, 1),
(4, 2),
(5, 2),
(6, 2),
(7, 3),
(8, 3),
(9, 3),
(10, 4),
(11, 4),
(13, 5),
(14, 5),
(15, 5);

-- --------------------------------------------------------

--
-- Struttura della tabella `recinti`
--

CREATE TABLE `recinti` (
  `codice` int(11) NOT NULL,
  `nome` varchar(100) NOT NULL,
  `dimensione` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `recinti`
--

INSERT INTO `recinti` (`codice`, `nome`, `dimensione`) VALUES
(1, 'Savana degli Elefanti', 5440),
(2, 'Altopiano delle Giraffe', 4220),
(3, 'Pianura delle Zebre', 3190),
(4, 'Foresta delle Scimmie', 1700),
(5, 'Stagno delle Tartarughe', 790);

-- --------------------------------------------------------

--
-- Struttura della tabella `sensori`
--

CREATE TABLE `sensori` (
  `codice` int(11) NOT NULL,
  `distributore_codice` int(11) NOT NULL,
  `nome` varchar(100) NOT NULL,
  `tipo` varchar(100) NOT NULL,
  `sigla` varchar(20) NOT NULL,
  `valore` double DEFAULT NULL,
  `unita_misura` varchar(20) DEFAULT NULL,
  `soglia_min` double DEFAULT NULL,
  `soglia_max` double DEFAULT NULL,
  `stato` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `sensori`
--

INSERT INTO `sensori` (`codice`, `distributore_codice`, `nome`, `tipo`, `sigla`, `valore`, `unita_misura`, `soglia_min`, `soglia_max`, `stato`) VALUES
(1, 1, 'Livello Silo', 'Sensore Ultrasuoni', 'US-01', 12, '%', 20, NULL, 'allarme'),
(2, 1, 'Sensore Umidità Silo', 'Umidità', 'LC-101', 200, '%', 20, 70, 'attivo'),
(3, 1, 'Temperatura Erogatore', 'Termocoppia', 'TC-01', 46, '°C', 5, 30, 'allarme'),
(4, 2, 'Livello Silo', 'Sensore Ultrasuoni', 'US-02', 19, '%', 20, NULL, 'allarme'),
(5, 2, 'Peso Tramoggia', 'Cella di Carico', 'LC-102', 28.5, 'kg', NULL, 150, 'attivo'),
(6, 2, 'Temperatura Erogatore', 'Termocoppia', 'TC-02', 16.2, '°C', 5, 30, 'attivo'),
(7, 3, 'Livello Silo', 'Sensore Ultrasuoni', 'US-03', 44, '%', 20, NULL, 'attivo'),
(8, 3, 'Peso Tramoggia', 'Cella di Carico', 'LC-103', 79.2, 'kg', NULL, 180, 'attivo'),
(9, 3, 'Temperatura Erogatore', 'Termocoppia', 'TC-03', 22.2, '°C', 5, 30, 'attivo'),
(10, 4, 'Livello Silo', 'Sensore Ultrasuoni', 'US-04', 43, '%', 20, NULL, 'attivo'),
(11, 4, 'Peso Tramoggia', 'Cella di Carico', 'LC-104', 25.8, 'kg', NULL, 60, 'attivo'),
(12, 4, 'Temperatura Erogatore', 'Termocoppia', 'TC-04', 20.3, '°C', 5, 30, 'attivo'),
(13, 5, 'Livello Silo', 'Sensore Ultrasuoni', 'US-05', 30, '%', 20, NULL, 'attivo'),
(14, 5, 'Peso Tramoggia', 'Cella di Carico', 'LC-105', 7.5, 'kg', NULL, 25, 'attivo'),
(15, 5, 'Temperatura Erogatore', 'Termocoppia', 'TC-05', 15.4, '°C', 5, 30, 'attivo');

-- --------------------------------------------------------

--
-- Struttura della tabella `utente`
--

CREATE TABLE `utente` (
  `email` varchar(150) NOT NULL,
  `nome` varchar(80) NOT NULL,
  `cognome` varchar(80) NOT NULL,
  `telefono` varchar(30) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `ruolo` varchar(30) NOT NULL,
  `username` varchar(80) NOT NULL,
  `notif_recinti_email` tinyint(1) NOT NULL,
  `notif_recinti_sms` tinyint(1) NOT NULL,
  `notif_distributori_email` tinyint(1) NOT NULL,
  `notif_distributori_sms` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `utente`
--

INSERT INTO `utente` (`email`, `nome`, `cognome`, `telefono`, `password`, `ruolo`, `username`, `notif_recinti_email`, `notif_recinti_sms`, `notif_distributori_email`, `notif_distributori_sms`) VALUES
('alba.pizzo@icloud.com', 'Alba', 'Pizzo', '+39 5708186590', '$2b$10$e9nPbQfKaO1jwxz0TZgwAuhv45j5wIGORYbirnqCbHBxderrF38ZC', 'guardiano', 'alba.pizzo', 1, 0, 1, 1),
('anita.luciano@gmail.com', 'Anita', 'Luciano', '+39 5944657923', '$2b$10$e9nPbQfKaO1jwxz0TZgwAuhv45j5wIGORYbirnqCbHBxderrF38ZC', 'amministratore', 'anita.luciano', 1, 0, 1, 0),
('chiara.benedetti@unisafari.it', 'Chiara', 'Benedetti', '+39 3401122334', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'tecnico', 'chiara.benedetti', 0, 0, 1, 1),
('cristiano.sartori@gmail.com', 'Cristiano', 'Sartori', '+39 8292199310', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'veterinario', 'cristiano.sartori', 1, 0, 1, 0),
('davide.agostini@gmail.com', 'Davide', 'Agostini', '+39 4193371572', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'amministratore', 'davide.agostini', 1, 0, 1, 0),
('elena.marchetti@unisafari.it', 'Elena', 'Marchetti', '+39 3401122331', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'tecnico', 'elena.marchetti', 0, 0, 1, 1),
('eleonora.gatti@icloud.com', 'Eleonora', 'Gatti', '+39 6247682616', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'eleonora.gatti', 1, 0, 1, 1),
('franco.cattaneo@icloud.com', 'Franco', 'Cattaneo', '+39 3927673736', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'franco.cattaneo', 1, 0, 1, 0),
('gabriele.deluca@gmail.com', 'Gabriele', 'De Luca', '+39 3596044487', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'veterinario', 'gabriele.deluca', 1, 0, 0, 0),
('iacopo.cavedon@gmail.com', 'Iacopo', 'Cavedon', '+39 3703237814', '$2b$10$yEl2gusaRvoJoQyAShvp9.JRKfkp7I9d/hbVv04YUEhHfxLKGvB2y', 'amministratore', 'iacopo.cavedon', 1, 0, 1, 0),
('mario.rossi@unisafari.it', 'Mario', 'Rossi', '+39 3401122333', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'tecnico', 'mario.rossi', 0, 0, 1, 1),
('mauro.martini@icloud.com', 'Mauro', 'Martini', '+39 0532918175', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'mauro.martini', 1, 0, 1, 1),
('milena.gentile@gmail.com', 'Milena', 'Gentile', '+39 4039403707', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'milena.gentile', 1, 0, 1, 0),
('nicoletta.rinaldi@gmail.com', 'Nicoletta', 'Rinaldi', '+39 8418544246', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'veterinario', 'nicoletta.rinaldi', 1, 0, 1, 0),
('paolo.ferri@unisafari.it', 'Paolo', 'Ferri', '+39 3401122332', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'tecnico', 'paolo.ferri', 0, 0, 1, 1),
('pio.morrone@gmail.com', 'Pio', 'Morrone', '+39 2242306634', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'pio.morrone', 1, 0, 1, 0),
('riccardo.costa@hotmail.com', 'Riccardo', 'Costa', '+39 3464775929', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'riccardo.costa', 1, 0, 1, 1),
('viola.carbone@yahoo.com', 'Viola', 'Carbone', '+39 0191809253', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'viola.carbone', 1, 0, 1, 0),
('vittoria.valente@gmail.com', 'Vittoria', 'Valente', '+39 9811237518', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'guardiano', 'vittoria.valente', 1, 0, 1, 1),
('vittorio.petrillo@yahoo.com', 'Vittorio', 'Petrillo', '+39 6563697264', '$2b$10$ROh0AeG4dYCPQKK6iJJ2t.lyfO5Iyzvq46xFt.3k8MJ/z3FwbBDTm', 'veterinario', 'vittorio.petrillo', 1, 0, 1, 0);

--
-- Indici per le tabelle scaricate
--

--
-- Indici per le tabelle `animali`
--
ALTER TABLE `animali`
  ADD PRIMARY KEY (`codice`),
  ADD KEY `fk_animali_recinto` (`recinto_codice`);

--
-- Indici per le tabelle `distributori`
--
ALTER TABLE `distributori`
  ADD PRIMARY KEY (`codice`),
  ADD KEY `fk_distributori_recinto` (`recinto_codice`),
  ADD KEY `fk_distributori_utente` (`utente_email`);

--
-- Indici per le tabelle `eventi`
--
ALTER TABLE `eventi`
  ADD PRIMARY KEY (`codice`),
  ADD KEY `fk_eventi_recinto` (`recinto_codice`),
  ADD KEY `fk_eventi_distributore` (`distributore_codice`),
  ADD KEY `fk_eventi_utente` (`utente_email`);

--
-- Indici per le tabelle `manutenzioni`
--
ALTER TABLE `manutenzioni`
  ADD PRIMARY KEY (`codice`),
  ADD KEY `fk_manutenzioni_distributore` (`distributore_codice`),
  ADD KEY `fk_manutenzioni_utente` (`tecnico_email`);

--
-- Indici per le tabelle `programmazione`
--
ALTER TABLE `programmazione`
  ADD PRIMARY KEY (`codice`),
  ADD KEY `fk_programmazione_utente` (`utente_email`),
  ADD KEY `fk_programmazione_recinto` (`codice_recinto`);

--
-- Indici per le tabelle `programmazione_distributori`
--
ALTER TABLE `programmazione_distributori`
  ADD PRIMARY KEY (`programmazione_codice`,`distributore_codice`),
  ADD KEY `fk_pd_distributore` (`distributore_codice`);

--
-- Indici per le tabelle `recinti`
--
ALTER TABLE `recinti`
  ADD PRIMARY KEY (`codice`);

--
-- Indici per le tabelle `sensori`
--
ALTER TABLE `sensori`
  ADD PRIMARY KEY (`codice`),
  ADD KEY `fk_sensori_distributore` (`distributore_codice`);

--
-- Indici per le tabelle `utente`
--
ALTER TABLE `utente`
  ADD PRIMARY KEY (`email`),
  ADD UNIQUE KEY `uq_utente_username` (`username`);

--
-- AUTO_INCREMENT per le tabelle scaricate
--

--
-- AUTO_INCREMENT per la tabella `animali`
--
ALTER TABLE `animali`
  MODIFY `codice` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=60;

--
-- AUTO_INCREMENT per la tabella `distributori`
--
ALTER TABLE `distributori`
  MODIFY `codice` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT per la tabella `eventi`
--
ALTER TABLE `eventi`
  MODIFY `codice` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT per la tabella `manutenzioni`
--
ALTER TABLE `manutenzioni`
  MODIFY `codice` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT per la tabella `programmazione`
--
ALTER TABLE `programmazione`
  MODIFY `codice` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT per la tabella `recinti`
--
ALTER TABLE `recinti`
  MODIFY `codice` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT per la tabella `sensori`
--
ALTER TABLE `sensori`
  MODIFY `codice` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- Limiti per le tabelle scaricate
--

--
-- Limiti per la tabella `animali`
--
ALTER TABLE `animali`
  ADD CONSTRAINT `fk_animali_recinto` FOREIGN KEY (`recinto_codice`) REFERENCES `recinti` (`codice`);

--
-- Limiti per la tabella `distributori`
--
ALTER TABLE `distributori`
  ADD CONSTRAINT `fk_distributori_recinto` FOREIGN KEY (`recinto_codice`) REFERENCES `recinti` (`codice`),
  ADD CONSTRAINT `fk_distributori_utente` FOREIGN KEY (`utente_email`) REFERENCES `utente` (`email`);

--
-- Limiti per la tabella `eventi`
--
ALTER TABLE `eventi`
  ADD CONSTRAINT `fk_eventi_distributore` FOREIGN KEY (`distributore_codice`) REFERENCES `distributori` (`codice`),
  ADD CONSTRAINT `fk_eventi_recinto` FOREIGN KEY (`recinto_codice`) REFERENCES `recinti` (`codice`),
  ADD CONSTRAINT `fk_eventi_utente` FOREIGN KEY (`utente_email`) REFERENCES `utente` (`email`);

--
-- Limiti per la tabella `manutenzioni`
--
ALTER TABLE `manutenzioni`
  ADD CONSTRAINT `fk_manutenzioni_distributore` FOREIGN KEY (`distributore_codice`) REFERENCES `distributori` (`codice`),
  ADD CONSTRAINT `fk_manutenzioni_utente` FOREIGN KEY (`tecnico_email`) REFERENCES `utente` (`email`);

--
-- Limiti per la tabella `programmazione`
--
ALTER TABLE `programmazione`
  ADD CONSTRAINT `fk_programmazione_recinto` FOREIGN KEY (`codice_recinto`) REFERENCES `recinti` (`codice`),
  ADD CONSTRAINT `fk_programmazione_utente` FOREIGN KEY (`utente_email`) REFERENCES `utente` (`email`);

--
-- Limiti per la tabella `programmazione_distributori`
--
ALTER TABLE `programmazione_distributori`
  ADD CONSTRAINT `fk_pd_distributore` FOREIGN KEY (`distributore_codice`) REFERENCES `distributori` (`codice`),
  ADD CONSTRAINT `fk_pd_programmazione` FOREIGN KEY (`programmazione_codice`) REFERENCES `programmazione` (`codice`);

--
-- Limiti per la tabella `sensori`
--
ALTER TABLE `sensori`
  ADD CONSTRAINT `fk_sensori_distributore` FOREIGN KEY (`distributore_codice`) REFERENCES `distributori` (`codice`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
