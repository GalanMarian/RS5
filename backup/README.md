# Audi RS5 Sportback 2018 · Sonoma Green — landing page

Pagină statică de prezentare/vânzare. Fără build, fără dependențe, fără framework.
Se încarcă direct dintr-un folder pe orice hosting (Netlify, Vercel, GitHub Pages, cPanel, S3).

---

## Publicare pe Netlify

Site-ul e configurat pentru **https://rs5-samuel-sandu.netlify.app** — URL-ul apare deja în
canonical, Open Graph, Twitter Card, JSON-LD, `sitemap.xml` și `robots.txt`.

Nu există pas de build. Trei variante, toate echivalente:

1. **`rs.zip`** — arhiva gata de urcat, trasă direct în Netlify. Conține exact fișierele
   publicabile (fără `.git`, `.DS_Store` sau arhiva însăși): 224 de fișiere, 12,3 MB.
2. **folderul** tras în Netlify (drag & drop) — atenție, urcă și `.DS_Store` și `rs.zip`.
3. **repo-ul** conectat la Netlify.

`netlify.toml` (inclus în arhivă) setează publish dir, cache de un an pe `/images` și
`/assets/fonts`, și antetele de securitate.

Regenerarea arhivei, după orice modificare:

```bash
cd RS5 && rm -f rs.zip && zip -r -q -X rs.zip index.html politica-confidentialitate.html README.md netlify.toml robots.txt site.webmanifest sitemap.xml favicon.svg apple-touch-icon.png assets images -x '*.DS_Store'
```

După primul deploy, trimite sitemap-ul în Google Search Console:
`https://rs5-samuel-sandu.netlify.app/sitemap.xml`

Dacă mai târziu muți pe domeniu propriu, înlocuiește peste tot:

```bash
grep -rl "rs5-samuel-sandu.netlify.app" . | xargs sed -i 's|https://rs5-samuel-sandu.netlify.app|https://DOMENIUL-TAU.ro|g'
```

## De confirmat înainte de publicare

| Unde | Ce |
|---|---|
| **Dotări** | Listă tipică pentru configurația RS5. Bifează ce are exemplarul și taie ce nu are. |
| **Comparativ** | Cifre oficiale de producător pentru 2018. Verifică-le dacă vrei să le modifici. |
| **Numărul de înmatriculare** | Vizibil în fotografiile de câmp (SV 013848). În cele 37 de poze de studio este acoperit de plăcuța dealerului. |
| **Sigla RCC** | Logoul centrului de detailing apare pe perete și pe plăcuța de pe mașină în pozele de studio, inclusiv în heroul de telefon. |
| **Harta** | Placeholder grafic stilizat. Poți pune un `<iframe>` Google Maps cu `loading="lazy"` în locul lui (`.map` din `index.html`, secțiunea `#locatie`). |

---

## Structură

```
index.html                       pagina principală
politica-confidentialitate.html  pagină legală (noindex)
assets/
  style.css                      design system + layout
  app.js                         interacțiuni, vanilla JS
  fonts/                         Inter variabil, self-hosted (latin + latin-ext)
images/
  hero-w700/1100/1600/2400.webp  hero desktop (poza cu calul)
  hero-m-w540/720/900.webp       hero mobil, cadru de studio 9:16 nativ
  thumb-NN-w400/760.webp         67 miniaturi galerie, raport natural
  rs5-NN-lb.webp                 67 fotografii mari, pentru lightbox
  rs5-01-w800/1600.webp          imaginea din secțiunea de prezentare
  og-cover.jpg                   1200×630 pentru Facebook/WhatsApp/Twitter
favicon.svg, apple-touch-icon.png, site.webmanifest   emblema RS 5
robots.txt, sitemap.xml, netlify.toml
```

---

## Secțiuni

Hero → cifre cheie → prezentare → **galerie (67 foto)** → specificații → performanță →
dotări → de ce această mașină → **comparativ cu rivalii** → **cum decurge achiziția** →
**locație (Dumbrăveni, Suceava)** → întrebări frecvente → contact → footer.

---

## Hero

Două fotografii diferite **și două machete diferite**. Imaginea se alege prin
`<picture>` + `media`, deci se descarcă una singură:

- **desktop** (≥761 px): poza cu calul, orizontală — `hero-w*.webp`
- **telefon** (≤760 px): cadru de studio, trei sferturi față, vertical 9:16 nativ
  (sursa e chiar 9:16, deci nu există decupaj) — `hero-m-w*.webp`. Aceeași fotografie
  (`rs5-57`) e și prima imagine din datele structurate, și baza pentru `og-cover.jpg`.

Heroul de desktop a rămas fotografia de câmp: sursele de studio au 900 px lățime și nu
pot acoperi cei 1600–2400 px ceruți de banda orizontală.

| | desktop (≥761 px) | telefon (≤760 px) |
|---|---|---|
| Machetă | text **peste** fotografie, jos-stânga | text **sub** fotografie |
| Fotografie | full-bleed, `100svh` | bandă de `58svh`, mașina întreagă |
| Gradient | scrim complet peste imagine | doar sus, cât să se citească bara de navigare |
| Parallax | da, 0.16 × scroll | nu (ar lăsa o dungă goală sub navigație) |

Pe telefon textul stătea peste imagine și acoperea aproape toată mașina. Acum fotografia
ocupă banda de sus, iar chip-urile, titlul, subtitlul și prețul vin dedesubt, pe fundalul
paginii — la 375×812 prețul și butonul „Ușor negociabil" rămân în primul ecran.

Peste imagine nu mai există niciun buton, pe niciun ecran. **Singurul set principal de CTA
stă în banda `.hero-cta`, imediat sub hero** — pe desktop cele două butoane sunt pe un rând,
alături de „Samuel Sandu · Dumbrăveni, Suceava"; pe telefon sunt unul sub altul, pe toată
lățimea. Deasupra rămâne mereu și butonul de telefon din bara de navigație.

Pe telefon, sub imagine rămân trei chip-uri, titlul, subtitlul și prețul. Sunt ascunse:
linia de detalii tehnice, chip-urile care se repetau în subtitlu (Full PPF, Pachet Carbon),
breadcrumb-ul vizual (`BreadcrumbList` din JSON-LD rămâne pentru Google) și butonul flotant
WhatsApp (se suprapunea peste preț și e oricum dublat de bara fixă de jos). Breadcrumb-ul și
linia tehnică s-ar putea reafișa acum, că textul nu mai stă peste fotografie — dar ar împinge
prețul sub prima vizualizare.

În banda de sub hero, pe telefon butoanele stau două pe un rând cu etichete scurte
(„Sună" / „WhatsApp", prin `.u-wide`), iar locația e separată de o linie fină. Bara fixă de
jos apare abia după ce banda iese din ecran, ca să nu existe două rânduri de CTA simultan.

Prețul din hero **nu** este animat: un contor l-ar afișa greșit circa 1,5 s la fiecare
încărcare. Contoarele rămân doar pe banda de cifre și pe cardurile de performanță.

Pe desktop, gradientul de peste fotografie lasă partea de sus aproape curată și se închide
brusc abia sub mașină. Pe telefon a rămas doar umbra de sus (40% din înălțimea imaginii),
pentru bara de navigație: textul stă pe fundalul paginii, deci contrastul e cel maxim al
temei, iar mașina nu mai are nimic peste ea.

---

## Logo

Emblema **RS 5** — paralelogram roșu (`#e2000f`) plus literele înclinate 18°, ca pe hayon.
Literele nu sunt text, ci contur vectorial extras din Inter 800 (`fontTools`, axa `wght`
instanțiată la 800, apoi întindere 1.22× pe orizontală ca să se apropie de Audi Type, care e
mai lat). Deci logoul arată identic chiar dacă fontul web nu s-a încărcat încă.

- **în pagină**: simbolul `#i-rs5` din sprite, folosit în bara de navigație și în subsol.
  Paralelogramul are roșul fix, literele iau `currentColor` — deci se adaptează la fundal.
- **favicon.svg**: doar `RS` pe pătrat rotunjit închis. Emblema întreagă devine ilizibilă la
  16 px, iar `RS` se mai distinge.
- **apple-touch-icon.png**: 180×180, emblema completă pe pătrat plin (iOS pune el colțurile).

Inelele Audi (`#i-rings`) au fost scoase: emblema le înlocuiește, iar două logouri unul lângă
altul încărcau bara.

Scripturile de imagine (`mklogo.py` pentru emblemă, `crop.py` + `ogcard.py` pentru cardul de
share) stau tot în `../RS5-foto-sursa/`, lângă fotografiile originale.

Conturul e deja scris în `index.html` și în `favicon.svg`, deci site-ul nu depinde de nimic.
Dacă vrei alte proporții (înclinare, întindere, spațiul dinaintea cifrei), scriptul care le
generează e în `../RS5-foto-sursa/mklogo.py` — cere doar `fonttools` și `brotli`.

---

## Contact configurat

- **Samuel Sandu — 0754 577 636**
- Apel: `tel:+40754577636`
- WhatsApp: `https://wa.me/40754577636` cu mesaj precompletat
- Locație vizionare: **Dumbrăveni, județul Suceava**

Doar telefon și WhatsApp. Formularul de contact **nu trimite date nicăieri** — compune un mesaj
și deschide WhatsApp cu el precompletat. Nu există backend, cookies sau tracking.

Pentru a schimba numărul: caută `40754577636` și `0754 577 636` în `index.html`, `assets/app.js`,
`politica-confidentialitate.html`.

---

## Galerie

Două seturi de fotografii, în aceeași grilă: **30 la lumină naturală** (câmp, Dumbrăveni)
și **37 în centrul de detailing** (verticale 9:16, cu numărul de înmatriculare acoperit).
În fiecare categorie, **pozele de studio vin primele**, apoi cele de câmp.

**Masonry cu rapoarte naturale** — nicio fotografie nu este decupată. Coloanele au lățime
egală, iar înălțimea fiecărei plăci vine din imagine, deci pozele verticale rămân verticale
și cele orizontale rămân orizontale:

| Lățime ecran | Coloane |
|---|---|
| ≥ 1200 px | 4 |
| 761–1199 px | 3 |
| ≤ 760 px | 2 |

Grila folosește rânduri de 2 px peste care fiecare placă își calculează `grid-row-end: span N`
(în `layoutMasonry()` din `app.js`). Ordinea vizuală rămâne stânga→dreapta, identică cu ordinea
din DOM și cu ordinea din lightbox. Recalcularea se face la încărcarea imaginilor, la
redimensionare, la schimbarea filtrului și la revenirea în tab.

Lightbox: zoom la click, navigare cu săgeți, tastatură (`Esc`, `←`, `→`), swipe pe mobil și
bandă de miniaturi. Filtrele (Exterior / Detalii & Carbon / Interior) reconstruiesc și banda.

Banda de miniaturi are lățimea tuturor pozelor la un loc (peste 5000 px la 67 de fotografii),
așa că `.lightbox` fixează `grid-template-columns: minmax(0, 1fr)`. Fără asta, coloana grilei
crește la `max-content` și împinge imaginea mare în afara ecranului.

---

## Imagini

Toate fotografiile sunt **WebP comprimat**, servite prin `srcset`/`sizes`:

| Fișier | Dimensiune | Greutate medie | Folosit în |
|---|---|---|---|
| `thumb-NN-w400.webp` | 400 px lățime, raport natural | **23 KB** | miniaturi galerie + bandă lightbox |
| `thumb-NN-w760.webp` | 760 px lățime, raport natural | 56 KB | miniaturi pe ecrane retina |
| `rs5-NN-lb.webp` | încadrat în 1400×1400 | **91 KB** | fotografia mare din lightbox |
| `hero-w*.webp` | 700 / 1100 / 1600 / 2400 | 39–245 KB | hero desktop (poza cu calul) |
| `hero-m-w*.webp` | 540 / 720 / 900, 9:16 nativ | 41–79 KB | hero mobil (cadru de studio) |
| `og-cover.jpg` | 1200×630 | 146 KB | previzualizare Facebook / WhatsApp / Twitter (compusă) |

Total pe disc ≈ **13 MB** pentru 67 de fotografii în trei variante fiecare. La prima încărcare
browserul ia doar hero-ul potrivit ecranului (~88 KB pe desktop, **~79 KB pe telefon**) plus
miniaturile intrate în viewport.

Fotografiile originale (37 × JPEG, ~10 MB) stau în `../RS5-foto-sursa/`, în afara folderului
publicat. Comanda de conversie:

```bash
cwebp -q 78 -m 6 -mt -sharp_yuv -resize 400 0 sursa.jpeg -o images/thumb-NN-w400.webp
cwebp -q 75 -m 6 -mt -sharp_yuv -resize 760 0 sursa.jpeg -o images/thumb-NN-w760.webp
cwebp -q 82 -m 6 -mt -sharp_yuv -resize 0 1400 sursa.jpeg -o images/rs5-NN-lb.webp
```

---

## SEO

- `<title>` 54 caractere, meta description 155 caractere
- canonical, robots (`max-image-preview:large`), `lang="ro"`, `geo.region` RO-SV
- Open Graph + Twitter Card `summary_large_image`
- JSON-LD: `Car` (cu 8 imagini, `Offer`, `availableAtOrFrom` Dumbrăveni/Suceava,
  `EngineSpecification`, `mileageFromOdometer`) + `BreadcrumbList` + `FAQPage` cu 11 întrebări
- Imaginile din JSON-LD și din `sitemap.xml` sunt cele de studio (prima: `rs5-62-lb.webp`).
  Poza cu calul rămâne heroul vizibil pe desktop, dar nu mai apare în datele structurate.
- `og-cover.jpg` e compus din **același cadru ca heroul de telefon** (`rs5-57`): fotografia
  întreagă a mașinii, centrată, peste un fundal din aceeași poză, neclar și întunecat. Sursa
  fiind verticală (9:16), într-o bandă 1.91:1 mașina completă nu încape altfel — orice decupaj
  pe toată lățimea taie fie plafonul, fie splitterul.
- Un singur `<h1>`, ierarhie H2 → H3 corectă
- `sitemap.xml` cu 16 imagini (extensia image) + `robots.txt`
- **Fără link-uri moarte**: pagina conține doar ancore interne, `tel:`, `wa.me`,
  un link Google Maps și politica de confidențialitate. Breadcrumb-ul este text, nu link-uri
  către pagini care nu există.
- Cuvinte cheie integrate natural: *Audi RS5 2018 de vânzare, Audi RS5 România,
  Audi RS5 Sportback, Audi RS5 2.9 TFSI, Audi RS5 450 CP, Audi RS5 Verde RS, Audi RS5 Carbon,
  Audi RS5 PPF, Audi RS5 45.000 km, RS5 second hand, Audi RS5 impecabilă, Audi RS5 Suceava*

---

## Performanță

- Hero preîncărcat (`rel=preload` + `fetchpriority=high`), cu `media` separat pentru desktop
  și mobil, deci se descarcă o singură variantă; restul imaginilor cu `loading="lazy"`
- `width`/`height` pe fiecare imagine → CLS ≈ 0
- Fonturi self-hosted, `font-display: swap`, preload, subsetate latin + latin-ext
- Iconițele repetate sunt un singur sprite SVG cu `<use>`
- Zero request-uri către domenii externe (fără CDN, fără Google Fonts, fără analytics)
- Tot JS-ul de scroll rulează într-un singur `requestAnimationFrame`
- `prefers-reduced-motion` respectat integral

Pentru scor maxim în Lighthouse, servește cu **Brotli/gzip** și cache lung pe `/images`
și `/assets` (`Cache-Control: public, max-age=31536000, immutable`).

---

## Accesibilitate

Skip link, `aria-label` pe toate butoanele icon-only, focus vizibil, focus trap în lightbox,
navigare completă cu tastatura, `aria-pressed` pe filtre, `aria-live` pe contorul galeriei,
tabelul comparativ cu `<caption>`, `scope` pe celule de antet și scroll orizontal propriu.

---

## Rulare locală

```bash
npx serve -l 4321 .
```

Apoi deschide `http://localhost:4321`.
