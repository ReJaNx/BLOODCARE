CREATE DATABASE IF NOT EXISTS bloodcare
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bloodcare;

CREATE TABLE grupet_gjakut (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kodi VARCHAR(3) NOT NULL UNIQUE
);

CREATE TABLE dhuruesit (
  id INT AUTO_INCREMENT PRIMARY KEY,
  emri VARCHAR(60) NOT NULL,
  qyteti VARCHAR(50) NOT NULL,
  grupi_id INT NOT NULL,
  data_regjistrimit DATE NOT NULL,
  CONSTRAINT fk_dhurues_grupi FOREIGN KEY (grupi_id)
    REFERENCES grupet_gjakut(id)
);

CREATE TABLE aksionet (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulli VARCHAR(100) NOT NULL,
  lokacioni VARCHAR(100) NOT NULL,
  data_aksionit DATE NOT NULL,
  pershkrimi VARCHAR(255) DEFAULT ''
);

CREATE TABLE pjesemarrjet (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dhurues_id INT NOT NULL,
  aksion_id INT NOT NULL,
  statusi VARCHAR(20) NOT NULL DEFAULT 'Regjistruar',
  CONSTRAINT chk_statusi CHECK (statusi IN ('Regjistruar','Anuluar','Pjesemarres')),
  CONSTRAINT fk_pjesemarrje_dhurues FOREIGN KEY (dhurues_id) REFERENCES dhuruesit(id),
  CONSTRAINT fk_pjesemarrje_aksion FOREIGN KEY (aksion_id) REFERENCES aksionet(id),
  CONSTRAINT uq_pjesemarrja UNIQUE (dhurues_id, aksion_id)
);
