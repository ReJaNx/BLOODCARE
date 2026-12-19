# Moduli 1 – Bazat e zhvillimit te aplikacioneve

## 1. Pershkrimi i aplikacionit
BLOODCARE eshte aplikacion web edukues per dhurimin e gjakut. Ai informon perdoruesit per grupet e gjakut dhe aksionet, ndersa ofron nje regjister demonstrues per dhuruesit. Problemi qe synon te trajtoje eshte mungesa e nje vendi te thjeshte ku vizitoret mund te gjejne informacione te organizuara. Perdoruesit jane nxenes dhe qytetare qe kerkojne informacione. Ky version eshte prototip shkollor web.

## 2. Arkitektura
- Frontend: HTML, CSS dhe JavaScript ne shfletues.
- Backend: nuk ka backend aktiv ne kete prototip statik.
- Baza e te dhenave: `localStorage` per demonstrimin ne shfletues; skema SQL paraqitet veçmas ne `database/`.

## 3. Fazat SDLC
1. Planifikimi: percaktova temen dhe qellimin e aplikacionit.
2. Analiza: identifikova perdoruesit dhe funksionet e nevojshme.
3. Dizajnimi: planifikova faqet, formularin dhe tabelat.
4. Zhvillimi: krijova strukturen HTML, dizajnin CSS dhe logjiken JavaScript.
5. Testimi: kontrollova formularin, kerkimin, filtrimin dhe veprimet CRUD.
6. Publikimi: pergatita projektin per GitHub dhe GitHub Pages.

## 4. Flowchart dhe pseudokod
Flowchart i funksionit te regjistrimit:
```mermaid
flowchart TD
 A([Fillimi]) --> B[Lexo fushat e formularit]
 B --> C{A jane plotesuar sakte?}
 C -- Jo --> D[Shfaq mesazh gabimi]
 D --> B
 C -- Po --> E{A ekziston ID per ndryshim?}
 E -- Po --> F[Ndrysho dhuruesin]
 E -- Jo --> G[Shto dhuruesin]
 F --> H[Ruaj ne localStorage]
 G --> H
 H --> I[Shfaq listen e perditesuar]
 I --> J([Fundi])
```

Pseudokodi:
```text
FILLIMI
  LEXO emrin, grupin, qytetin dhe daten
  NESE fushat nuk jane plotesuar
    SHFAQ gabimin
  PERNDRYSHE
    PER çdo dhurues ne liste
      NESE ID perputhet
        NDRYSHO te dhenat
      FUNDI NESE
    FUNDI PER
    NESE nuk u gjet ID per ndryshim
      SHTO dhurues te ri
    FUNDI NESE
    RUAJ listen
  FUNDI NESE
FUNDI
```

## 5. Teknologjite
- HTML: krijon strukturen dhe permbajtjen.
- CSS: percakton ngjyrat, madhesite dhe pershtatjen ne pajisje.
- JavaScript: kontrollon formularin, kerkimin, filtrimin dhe ruajtjen.
- SQL: pershkruan strukturen relacionale te databazes.

## 6. Tabelat
`grupet_gjakut`: identifikuesi dhe kodi i grupit.
`dhuruesit`: emri demonstrues, qyteti, grupi dhe data e regjistrimit.
`aksionet`: titulli, lokacioni, data dhe pershkrimi.
`pjesemarrjet`: lidhja mes dhuruesve dhe aksioneve, me status.

## 7. Licenca dhe materialet
Projekti perdor licencen MIT. Permbajtja grafike eshte krijuar me HTML/CSS dhe simbole tekstuale; nuk jane perdorur fotografi ose fonte te jashtme. Fonti Arial eshte font sistemor dhe licencohet nga ofruesi i sistemit operativ.

## 8. Llogaritja e çmimit – shembull
- Planifikim: 2 ore
- Dizajnim: 3 ore
- Programim: 6 ore
- Testim: 2 ore
- Dokumentim dhe publikim: 2 ore
- Gjithsej: 15 ore × 5 € = 75 €
- Shpenzime: 0 €
- Fitimi i llogaritur: 0 €
- Çmimi orientues i punes: 75 €
Ky eshte vleresim shkollor, jo oferte tregtare.
