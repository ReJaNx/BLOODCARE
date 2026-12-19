# Moduli 4 – Testimi i aplikacioneve

## 1. Plani i testimit

- **Qellimi:** Te kontrollohet nese funksionet kryesore te aplikacionit BLOODCARE punojne siç pritet.
- **Fusheveprimi:** Shfaqja e permbajtjes, formulari, CRUD, kerkimi, filtrimi, statistikat dhe ruajtja lokale.
- **Mjedisi:** Google Chrome / Microsoft Edge, kompjuter dhe telefon, Visual Studio Code.
- **Te dhenat:** Emra dhe qytete fiktive, grupet e gjakut A+, A-, B+, B-, AB+, AB-, O+, O-.
- **Orari:** Pas perfundimit te programimit dhe para publikimit.
- **Kriteret e perfundimit:** Testet kryesore kalojne dhe nuk ka gabime bllokuese.

## 2. Dy kerkesa te paqarta dhe rishkrimi

- **E paqarte:** "Regjistro dhurues."
  - **E qarte:** Formulari kerkon emer, grup gjaku, qytet dhe date. Nuk ruan regjistrimin kur mungon nje fushe.

- **E paqarte:** "Kerko dhurues."
  - **E qarte:** Kerkimi filtron listen sipas emrit ose qytetit dhe filtri i grupit kufizon rezultatet sipas grupit te zgjedhur.

## 3. Vleresimi i rrezikut

Shkalla: Gjasa 1–3, demi 1–3. Rezultati = gjasa × demi.

| Funksioni | Gjasa | Demi | Rezultati | Prioriteti |
|---|---:|---:|---:|---|
| Ruajtja ne localStorage | 2 | 3 | 6 | Larte |
| Validimi i formularit | 2 | 2 | 4 | Mesatar |
| Fshirja e dhuruesit | 2 | 2 | 4 | Mesatar |
| Filtrimi i listes | 1 | 2 | 2 | Ulet |

## 4. Skenaret e testimit

1. Shto dhurues me te gjitha fushat e sakta.
2. Provo formularin me nje fushe te zbrazet.
3. Ndrysho qytetin e nje dhuruesi.
4. Fshij nje dhurues dhe kontrollo listen.
5. Kerko emer qe ekziston.
6. Filtro sipas grupit O+.
7. Rifresko faqen dhe kontrollo ruajtjen e te dhenave.

## 5. Dhjete test cases

| ID | Parakushtet | Hapat / te dhenat | Rezultati i pritur |
|---|---|---|---|
| TC01 | Faqja e hapur | Ploteso te gjitha fushat sakte | Dhuruesi shtohet |
| TC02 | Faqja e hapur | Lere emrin bosh | Shfletuesi kerkon plotesimin |
| TC03 | Faqja e hapur | Shkruaj emer me 1 karakter | Shfaqet mesazhi i validimit |
| TC04 | Ka dhurues | Ndrysho qytetin | Te dhenat perditesohen |
| TC05 | Ka dhurues | Kliko Fshij dhe konfirmo | Dhuruesi largohet |
| TC06 | Ka disa dhurues | Kerko emer ekzistues | Shfaqet perputhja |
| TC07 | Ka grupe te ndryshme | Zgjidh AB+ | Shfaqen vetem dhuruesit AB+ |
| TC08 | Ka te dhena te ruajtura | Rifresko faqen | Te dhenat mbeten |
| TC09 | Nuk ka perputhje | Kerko tekst te panjohur | Shfaqet mesazhi bosh |
| TC10 | Faqja ne telefon | Hap menune dhe navigo | Menyja hapet dhe mbyllet |

## 6. Klasat e ekuivalences dhe vlerat kufitare

Fusha "Emri" ka kufirin minimal 2 karaktere dhe maksimal 60 karaktere.

- **E pavlefshme:** 0 karaktere, 1 karakter dhe mbi 60 karaktere.
- **E vlefshme:** 2 deri ne 60 karaktere.
- **Vlerat kufitare:** 1, 2, 60 dhe 61 karaktere.

## 7. Matrica e gjurmueshmerise

| Kerkesa | Test cases |
|---|---|
| Shtimi i dhuruesit | TC01, TC02, TC03 |
| Ndryshimi i dhuruesit | TC04 |
| Fshirja e dhuruesit | TC05 |
| Kerkimi dhe filtrimi | TC06, TC07, TC09 |
| Ruajtja lokale | TC08 |
| Pershtatja ne telefon | TC10 |

## 8. Rezultatet e testimit praktik

Gjate testimit praktik te aplikacionit BLOODCARE u kontrolluan funksionet kryesore:

| Nr. | Testimi | Rezultati |
|---|---|---|
| 1 | Shtimi i dhuruesit | Kaloi |
| 2 | Ndryshimi i dhuruesit | Kaloi |
| 3 | Fshirja e dhuruesit | Kaloi |
| 4 | Kerkimi dhe filtrimi | Kaloi |
| 5 | Ruajtja me localStorage | Kaloi |

## 9. Testimi i databazes SQL

Databaza u testua ne platformen online SQLize me MySQL 8.0.

### Testi 1 – Foreign Key

U provua regjistrimi i nje dhuruesi me grupi_id = 9999, i cili nuk ekziston ne tabelen grupet_gjakut.

**Rezultati:** Databaza e refuzoi regjistrimin dhe shfaqi gabimin e Foreign Key.

**Perfundimi:** Foreign Key funksionon si duhet.

### Testi 2 – CHECK

U provua regjistrimi i nje pjesemarrjeje me statusin "Gabim", i cili nuk eshte status i lejuar.

Statuset e lejuara jane:
- Regjistruar
- Anuluar
- Pjesemarres

**Rezultati:** Databaza e refuzoi regjistrimin dhe shfaqi gabimin `Check constraint 'chk_statusi' is violated`.

**Perfundimi:** CHECK funksionon si duhet.

### Deshmite e testimit

- `screenshots/test-foreign-key.png`
- `screenshots/test-check.png`

## 10. Perfundimi i testimit

Pas testimit te aplikacionit dhe databazes, u vertetua se funksionet kryesore te BLOODCARE punojne sipas kerkesave te projektit.

Testet Foreign Key dhe CHECK u realizuan me sukses, duke vertetuar se databaza nuk pranon te dhena qe nuk i plotesojne kushtet e percaktuara.