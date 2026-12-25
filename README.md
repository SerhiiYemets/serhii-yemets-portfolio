# Serhii Yemets — Portfolio

🇬🇧 English | [🇨🇿 Čeština](#čeština)

## English

### Overview

The source code of my personal portfolio. I am a **Full-Stack Developer**, and the site presents my commercial, team and personal projects, skills, education and achievements.

Live site: https://serhiiyemets.com

### Features

- Three languages: English, Czech and Ukrainian
- Project pages grouped into Commercial, Team and Personal Projects
- Statically generated pages
- Localized metadata, link previews, a sitemap and `robots.txt`
- Responsive dark design with reduced motion support

### Tech Stack

- Next.js 16 (App Router) and React 19 with React Compiler
- TypeScript
- next-intl for translations and language-prefixed routes
- CSS Modules
- Framer Motion for animations
- Lucide React for icons, clsx for class names
- Google Analytics through `@next/third-parties`
- ESLint

### Getting Started

```bash
git clone https://github.com/SerhiiYemets/serhii-yemets-portfolio.git
cd serhii-yemets-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

### Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

The build downloads the Inter font from Google Fonts, so it needs network access.

### Project Structure

```
app/          Pages, layout, sitemap and robots.txt
components/   Layout, sections, cards and UI elements
constants/    Navigation items
data/         Projects, skills, achievements and contact links
i18n/         Language routing and page metadata
lib/          Project, skill and analytics helpers
messages/     Interface texts in three languages
public/       Images and certificates
types/        Shared TypeScript types
proxy.ts      Language detection and redirects
```

### Contact

LinkedIn: https://www.linkedin.com/in/serhii-yemets/

---

## Čeština

### Přehled

Zdrojový kód mého osobního portfolia. Jsem **Full-Stack vývojář** a web představuje mé komerční, týmové a osobní projekty, dovednosti, vzdělání a úspěchy.

Web: https://serhiiyemets.com

### Funkce

- Tři jazyky: angličtina, čeština a ukrajinština
- Stránky projektů rozdělené na komerční, týmové a osobní
- Staticky generované stránky
- Lokalizovaná metadata, náhledy odkazů, sitemap a `robots.txt`
- Responzivní tmavý design s podporou omezeného pohybu

### Použité technologie

- Next.js 16 (App Router) a React 19 s React Compilerem
- TypeScript
- next-intl pro překlady a adresy s jazykovým prefixem
- CSS Modules
- Framer Motion pro animace
- Lucide React pro ikony, clsx pro názvy tříd
- Google Analytics přes `@next/third-parties`
- ESLint

### Spuštění projektu

```bash
git clone https://github.com/SerhiiYemets/serhii-yemets-portfolio.git
cd serhii-yemets-portfolio
npm install
npm run dev
```

Otevřete http://localhost:3000.

### Příkazy

| Příkaz | Účel |
| --- | --- |
| `npm run dev` | Spustí vývojový server |
| `npm run build` | Vytvoří produkční build |
| `npm start` | Spustí produkční build |
| `npm run lint` | Spustí ESLint |

Build stahuje písmo Inter z Google Fonts, proto potřebuje přístup k síti.

### Struktura projektu

```
app/          Stránky, layout, sitemap a robots.txt
components/   Layout, sekce, karty a prvky rozhraní
constants/    Položky navigace
data/         Projekty, dovednosti, úspěchy a kontaktní odkazy
i18n/         Jazykové směrování a metadata stránek
lib/          Pomocné funkce pro projekty, dovednosti a analytiku
messages/     Texty rozhraní ve třech jazycích
public/       Obrázky a certifikáty
types/        Sdílené typy TypeScriptu
proxy.ts      Rozpoznání jazyka a přesměrování
```

### Kontakt

LinkedIn: https://www.linkedin.com/in/serhii-yemets/
