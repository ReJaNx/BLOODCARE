# Moduli 5 – Publikimi i aplikacioneve

## 1. Repository
Repository publik me emrin `bloodcare`. Struktura permban `index.html`, `css/`, `js/`, `database/`, `docs/`, README, LICENSE dhe `.gitignore`.

## 2. README
README kryesor ndodhet ne rrenjen e projektit. Para dorezimit ploteso autorin, klasen, lidhjen e GitHub Pages dhe pamjet reale te ekranit.

## 3. GitHub Pages
1. Krijo repository publik ne GitHub.
2. Ngarko te gjithe permbajtjen e projektit.
3. Hape Settings → Pages.
4. Te Build and deployment zgjidh Deploy from a branch.
5. Zgjidh branch `main` dhe folder `/ (root)`.
6. Ruaj dhe prit publikimin.
7. Hape lidhjen e krijuar dhe testo faqen.

## 4. Smoke test
- Faqja kryesore hapet pa gabim.
- Menyja funksionon ne telefon.
- Seksioni i grupeve shfaq tete grupet.
- Formulari shton nje regjistrim fiktiv.
- Kerkimi dhe filtri japin rezultatet e duhura.
- Ndryshimi/fshirja dhe ruajtja pas rifreskimit funksionojne.

## 5. Plani i publikimit
- Mjedisi i zhvillimit: Visual Studio Code dhe shfletuesi.
- Mjedisi i publikimit: GitHub Pages.
- Hapat: testim lokal, commit, push ne `main`, kontroll i faqes se publikuar.
- Komponentet serverike: GitHub Pages sherben skedare statike; nuk ka backend ose server databaze ne kete prototip.
- Siguria: mos publiko te dhena personale; mos perdor te dhena reale shendetesore; `localStorage` nuk eshte i pershtatshem per te dhena sensitive.
- Rollback: nese versioni i ri ka problem, rikthe commit-in e fundit funksional ne GitHub dhe publiko serish.

## 6. Lista e materialeve te jashtme
- Nuk perdoren fotografi, biblioteka ose ikona te jashtme.
- Perdoren simbole tekstuale dhe fonti sistemor Arial.
- Licenca e projektit: MIT.
