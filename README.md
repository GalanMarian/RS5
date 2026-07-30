# Audi RS5 Sportback 2018 · Sonoma Green — landing page

Pagină statică de prezentare/vânzare. Fără build, fără dependențe, fără framework.
Se încarcă direct dintr-un folder pe orice hosting (Netlify, Vercel, GitHub Pages, cPanel, S3).

---

## Publicare pe Netlify

Site-ul e configurat pentru **https://rs5-samuel-sandu.netlify.app** — URL-ul apare deja în
canonical, Open Graph, Twitter Card, JSON-LD, `sitemap.xml` și `robots.txt`.

Nu există pas de build: trage folderul în Netlify (drag & drop) sau conectează repo-ul.
`netlify.toml` setează deja publish dir, cache de un an pe `/images` și `/assets/fonts`,
și antetele de securitate.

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
| **Numărul de înmatriculare** | Vizibil în mai multe fotografii (SV 013848). Dacă vrei să nu apară, înlocuiește pozele respective. |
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
  hero-m-w540/810/1080.webp      hero mobil, decupat vertical 9:16
  thumb-NN-w400/760.webp         30 miniaturi galerie, raport natural
  rs5-NN-lb.webp                 30 fotografii mari, pentru lightbox
  rs5-01-w800/1600.webp          imaginea din secțiunea de prezentare
  og-cover.jpg                   1200×630 pentru Facebook/WhatsApp/Twitter
favicon.svg, apple-touch-icon.png, site.webmanifest
robots.txt, sitemap.xml, netlify.toml
```

---

## Secțiuni

Hero → cifre cheie → prezentare → **galerie (30 foto)** → specificații → performanță →
dotări → de ce această mașină → **comparativ cu rivalii** → **cum decurge achiziția** →
**locație (Dumbrăveni, Suceava)** → întrebări frecvente → contact → footer.

---

## Hero

Două imagini diferite, alese prin `<picture>` + `media`, deci se descarcă doar una:

- **desktop** (≥761 px): poza cu calul, orizontală — `hero-w*.webp`
- **telefon** (≤760 px): poza 04, trei sferturi față, decupată vertical 9:16 — `hero-m-w*.webp`

Peste imagine nu mai există niciun buton, pe niciun ecran. **Singurul set principal de CTA
stă în banda `.hero-cta`, imediat sub hero** — pe desktop cele două butoane sunt pe un rând,
alături de „Samuel Sandu · Dumbrăveni, Suceava"; pe telefon sunt unul sub altul, pe toată
lățimea. Deasupra rămâne mereu și butonul de telefon din bara de navigație.

Pe telefon, peste imagine rămân doar trei chip-uri, titlul, subtitlul și prețul. Sunt ascunse:
linia de detalii tehnice, chip-urile care se repetau în subtitlu (Full PPF, Pachet Carbon),
breadcrumb-ul vizual (cădea peste parbriz, pe cer luminos, cu contrast sub 1.5:1 —
`BreadcrumbList` din JSON-LD rămâne pentru Google) și butonul flotant WhatsApp (se suprapunea
peste preț și e oricum dublat de bara fixă de jos).

În banda de sub hero, pe telefon butoanele stau două pe un rând cu etichete scurte
(„Sună" / „WhatsApp", prin `.u-wide`), iar locația e separată de o linie fină. Bara fixă de
jos apare abia după ce banda iese din ecran, ca să nu existe două rânduri de CTA simultan.

Prețul din hero **nu** este animat: un contor l-ar afișa greșit circa 1,5 s la fiecare
încărcare. Contoarele rămân doar pe banda de cifre și pe cardurile de performanță.

Gradientul de peste fotografie lasă partea de sus aproape curată și se închide brusc abia
sub mașină. Măsurat pe fotografia reală la 390×844, zona mașinii este cu **58% mai luminoasă**
decât în varianta anterioară, iar cerul cu 31% — fără pierdere de contrast la text:
chip-uri 15.7:1, titlu 14.3:1, subtitlu 11.5:1, preț 17.8:1.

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

---

## Imagini

Toate fotografiile sunt **WebP comprimat**, servite prin `srcset`/`sizes`:

| Fișier | Dimensiune | Greutate medie | Folosit în |
|---|---|---|---|
| `thumb-NN-w400.webp` | 400 px lățime, raport natural | **21 KB** | miniaturi galerie + bandă lightbox |
| `thumb-NN-w760.webp` | 760 px lățime, raport natural | 58 KB | miniaturi pe ecrane retina |
| `rs5-NN-lb.webp` | încadrat în 1400×1400 | **112 KB** | fotografia mare din lightbox |
| `hero-w*.webp` | 700 / 1100 / 1600 / 2400 | 39–245 KB | hero desktop (poza cu calul) |
| `hero-m-w*.webp` | 540 / 810 / 1080, decupat 9:16 | 67–206 KB | hero mobil (poza 04, verticală) |

Total pe disc ≈ **6,8 MB**, față de 13,4 MB la prima versiune. La prima încărcare browserul ia
doar hero-ul potrivit ecranului (~88 KB pe desktop, ~133 KB pe telefon) plus miniaturile
intrate în viewport.

---

## SEO

- `<title>` 54 caractere, meta description 155 caractere
- canonical, robots (`max-image-preview:large`), `lang="ro"`, `geo.region` RO-SV
- Open Graph + Twitter Card `summary_large_image`
- JSON-LD: `Car` (cu `Offer`, `availableAtOrFrom` Dumbrăveni/Suceava, `EngineSpecification`,
  `mileageFromOdometer`) + `BreadcrumbList` + `FAQPage` cu 11 întrebări
- Un singur `<h1>`, ierarhie H2 → H3 corectă
- `sitemap.xml` cu extensia image + `robots.txt`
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
