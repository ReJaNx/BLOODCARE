# Moduli 2 – Dizajnimi i aplikacioneve

## 1. Palet e interesit
- Vizitoret: lexojne informacionet dhe shikojne grupet.
- Dhuruesit demonstrues: paraqiten ne regjistrin e prototipit.
- Organizatoret: japin informacion per aksionet.
- Administratori i projektit: menaxhon te dhenat demonstrative.
- Mesimdhenesi: vlereson funksionet dhe dokumentimin.

## 2. Kerkesat funksionale
1. Sistemi shfaq informacion per dhurimin e gjakut.
2. Sistemi shfaq tete grupet e gjakut.
3. Perdoruesi mund te shtoje nje dhurues demonstrues.
4. Perdoruesi mund te ndryshoje ose fshije nje dhurues.
5. Perdoruesi mund te kerkoje dhe filtroje dhuruesit.
6. Sistemi shfaq aksionet dhe numrin e dhuruesve.

## 3. Kerkesat jofunksionale
1. Faqja duhet te pershtatet ne telefon dhe kompjuter.
2. Nderfaqja duhet te jete e thjeshte dhe e kuptueshme.
3. Te dhenat e prototipit ruhen lokalisht ne shfletues dhe nuk duhet te perdoren te dhena reale shendetesore.

## 4. User stories
- Si vizitor, dua te lexoj per dhurimin e gjakut, qe te kuptoj rendesine e tij.
- Si vizitor, dua te shoh grupet e gjakut, qe te njihem me emertimet.
- Si perdorues testues, dua te regjistroj nje dhurues fiktiv, qe te provoj formularin.
- Si perdorues testues, dua te ndryshoj ose fshij nje regjistrim, qe te menaxhoj listen.
- Si vizitor, dua te kerkoj sipas emrit ose grupit, qe te gjej nje regjistrim ne demonstrim.

## 5. Skica e ekranit kryesor
```text
+----------------------------------------------------+
| BLOODCARE     Ballina Rreth Grupet Dhuruesit Aksionet |
+----------------------------------------------------+
| Nje dhurim i vogel, nje jete e shpetuar             |
| [Regjistrohu si dhurues]                 ♥          |
+----------------------------------------------------+
|  Dhurues: 0       Aksione: 3       Grupe: 8         |
+----------------------------------------------------+
| Rreth nesh | Grupet | Formulari | Lista | Aksionet  |
+----------------------------------------------------+
```

## 6. Entitetet dhe atributet
| Entiteti | Atributi | Tipi | Rregulli |
|---|---|---|---|
| Grupet | id | INT | PK, AUTO_INCREMENT |
| Grupet | kodi | VARCHAR(3) | NOT NULL, UNIQUE |
| Dhuruesit | id | INT | PK, AUTO_INCREMENT |
| Dhuruesit | emri | VARCHAR(60) | NOT NULL |
| Dhuruesit | qyteti | VARCHAR(50) | NOT NULL |
| Dhuruesit | grupi_id | INT | NOT NULL, FK |
| Dhuruesit | data_regjistrimit | DATE | NOT NULL |
| Aksionet | id | INT | PK, AUTO_INCREMENT |
| Aksionet | titulli | VARCHAR(100) | NOT NULL |
| Aksionet | lokacioni | VARCHAR(100) | NOT NULL |
| Aksionet | data_aksionit | DATE | NOT NULL |
| Pjesemarrjet | id | INT | PK, AUTO_INCREMENT |
| Pjesemarrjet | dhurues_id | INT | FK, NOT NULL |
| Pjesemarrjet | aksion_id | INT | FK, NOT NULL |
| Pjesemarrjet | statusi | VARCHAR(20) | DEFAULT, CHECK |

## 7. Matrica CRUD
| Roli | Dhuruesit | Aksionet | Grupet |
|---|---|---|---|
| Vizitor | Read | Read | Read |
| Administrues demonstrues | Create, Read, Update, Delete | Read | Read |

## 8. ERD
```mermaid
erDiagram
  GRUPET_GJAKUT ||--o{ DHURUESIT : ka
  DHURUESIT ||--o{ PJESMARRJET : regjistrohet
  AKSIONET ||--o{ PJESMARRJET : perfshin
  GRUPET_GJAKUT {
    int id PK
    varchar kodi UK
  }
  DHURUESIT {
    int id PK
    varchar emri
    varchar qyteti
    int grupi_id FK
    date data_regjistrimit
  }
  AKSIONET {
    int id PK
    varchar titulli
    varchar lokacioni
    date data_aksionit
  }
  PJESMARRJET {
    int id PK
    int dhurues_id FK
    int aksion_id FK
    varchar statusi
  }
```
Marredheniet: nje grup mund te kete shume dhurues (1:N). Dhuruesit dhe aksionet lidhen N:M permes tabeles `pjesemarrjet`.

## 9. Normalizimi deri ne 3NF
Tabela jo e mire: `Regjistrimi(emri, grupi, aksioni, lokacioni, data_aksionit)`.
- Anomalia e perditesimit: lokacioni perseritet per çdo dhurues.
- Anomalia e futjes: nuk mund te ruhet aksioni pa dhurues.
- Anomalia e fshirjes: fshirja e dhuruesit te fundit mund te humbe te dhenat e aksionit.

Ndarja:
- 1NF: çdo fushe ka vlere atomike dhe nuk ka lista brenda nje fushe.
- 2NF: te dhenat e dhuruesit, grupit dhe aksionit ndahen ne tabela te veçanta; atributet varen nga çelesi i plote.
- 3NF: atributet jo-çeles varen vetem nga çelesi primar dhe jo nga atributet e tjera jo-çeles. Perdoren kater tabelat ne `database/schema.sql`.

## 10. SQL dhe prova
Ekzekuto `database/schema.sql` dhe pastaj `database/seed.sql` ne phpMyAdmin.
Prova negative 1: provo te shtosh nje dhurues me `grupi_id = 9999`; pritet refuzim nga foreign key.
Prova negative 2: provo te shtosh pjesemarrje me statusin `Gabim`; pritet refuzim nga CHECK (nese versioni i MySQL e zbaton CHECK).
