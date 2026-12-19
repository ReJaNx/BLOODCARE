
USE bloodcare;

-- Grupet e gjakut
INSERT INTO grupet_gjakut (kodi) VALUES
('A+'),
('A-'),
('B+'),
('B-'),
('AB+'),
('AB-'),
('O+'),
('O-');

-- Dhuruesit
INSERT INTO dhuruesit (emri, qyteti, grupi_id, data_regjistrimit) VALUES
('Arben Shembull', 'Prishtine', 1, '2026-12-01'),
('Lira Shembull', 'Prizren', 5, '2026-12-02'),
('Dren Shembull', 'Peje', 7, '2026-12-03'),
('Era Shembull', 'Gjilan', 3, '2026-12-04'),
('Blerim Shembull', 'Gjakove', 2, '2026-12-05');

-- Aksionet
INSERT INTO aksionet (titulli, lokacioni, data_aksionit, pershkrimi) VALUES
('Aksion informues ne shkolle', 'Prishtine', '2027-01-15', 'Aktivitet edukues demonstrues'),
('Fushata e dhurimit', 'Prizren', '2027-02-10', 'Aktivitet demonstrues per dhurimin e gjakut'),
('Dita e vetedijesimit', 'Peje', '2027-03-05', 'Aktivitet informues'),
('Aksion informues ne Gjilan', 'Gjilan', '2027-04-12', 'Aktivitet edukues demonstrues'),
('Fushata e pranveres', 'Gjakove', '2027-05-20', 'Aktivitet demonstrues per projektin');

-- Pjesemarrjet
INSERT INTO pjesemarrjet (dhurues_id, aksion_id, statusi) VALUES
(1, 1, 'Regjistruar'),
(2, 1, 'Pjesemarres'),
(3, 2, 'Regjistruar'),
(4, 2, 'Anuluar'),
(5, 3, 'Regjistruar');
