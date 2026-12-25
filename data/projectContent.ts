import type { Locale } from "@/i18n/routing";
import type { ProjectContent, ProjectSlug } from "@/types/project";

export const projectContent: Record<
    Locale,
    Record<ProjectSlug, ProjectContent>
> = {
    en: {
        "food-delivery": {
            title: "SushiMax",
            shortDescription:
                "Commercial online ordering platform with delivery, pickup, customer accounts and restaurant administration.",
            fullDescription:
                "SushiMax is an operating ordering platform for two restaurants, in Kolín and Jihlava. Customers browse the menu and place delivery or pickup orders. The restaurants manage orders, menus and content in one system.",
            role: "Sole Full-Stack Developer",
            keyFacts: [
                {
                    label: "Scope",
                    value: "Architecture, frontend, backend, deployment and maintenance",
                },
                {
                    label: "Platform",
                    value: "One platform for two restaurants: Kolín and Jihlava",
                },
                {
                    label: "Integrations",
                    value: "Poster POS, Brevo, OpenRouteService",
                },
                {
                    label: "Tests, 25 December 2026",
                    value: "663 passing: 541 backend, 122 frontend",
                },
            ],
            caseStudy: {
                features: [
                    "Product catalog, cart and checkout for delivery and pickup.",
                    "Customer accounts with order history.",
                    "Separate menus and delivery settings for each restaurant.",
                    "Restaurant administration for orders, menus and content.",
                ],
                contribution: [
                    "Designed the architecture from scratch.",
                    "Built the frontend, the backend and all integrations.",
                    "Deployed the platform and maintain it.",
                ],
                engineering: [
                    "Integrations: Poster POS for the restaurant point of sale, Brevo for email notifications, and OpenRouteService, OpenStreetMap and Nominatim for address and delivery calculations.",
                    "Security: session authentication, password hashing, rate limiting and input validation.",
                    "Process: Spec-Driven Development, Test-Driven Development and code review with AI-assisted development.",
                ],
                outcome: [
                    "One operating platform serves both restaurants.",
                    "663 passing automated tests (541 backend, 122 frontend), 25 December 2026.",
                ],
            },
        },
        "relax-map": {
            title: "RelaxMap",
            shortDescription:
                "A modern travel platform for discovering, sharing and managing recreation locations across Ukraine.",
            fullDescription:
                "RelaxMap is a full-stack team project for finding places to relax across Ukraine. It is built with Next.js 16 and React 19.",
            role: "Full-Stack Developer",
            duration: "2025",
            caseStudy: {
                features: [
                    "Discovery of recreation locations on an interactive map.",
                    "Creating and editing your own places.",
                    "Reviews and personal profiles.",
                ],
                contribution: [
                    "Built authentication and authorization: JWT, session management, token refresh, protected routes and the auth middleware (proxy.ts).",
                    "Implemented CRUD functionality for locations, profile management and interactive maps with Leaflet.",
                    "Integrated the REST API with Axios and implemented Server-Side Rendering with React Query hydration.",
                    "Developed reusable React components and a responsive interface with CSS Modules.",
                    "Participated in the project architecture and code reviews.",
                ],
                engineering: [
                    "Scalable App Router architecture with intercepting routes and modal navigation.",
                    "Synchronization of server and client state.",
                    "Authentication with automatic session refresh.",
                    "Optimization of Server-Side Rendering performance.",
                ],
            },
        },
        "travel-trucks": {
            title: "TravelTrucks",
            shortDescription:
                "A camper van rental platform with advanced filtering, detailed camper pages, booking functionality and modern data fetching.",
            fullDescription:
                "TravelTrucks is a web application for camper van rentals. Users browse available campers and send booking requests. It is built with the Next.js App Router.",
            role: "Frontend Developer",
            duration: "2025",
            caseStudy: {
                features: [
                    "Camper catalog with filtering by multiple criteria.",
                    "Camper details page with an image gallery and reviews.",
                    "Booking request form.",
                ],
                contribution: [
                    "Designed the project architecture and integrated the REST API.",
                    "Built the catalog, the filtering system, the details page and the booking form.",
                    "Developed the responsive interface.",
                ],
                engineering: [
                    "TanStack Query manages server state, infinite pagination and data caching.",
                    "Complex filtering logic combines several criteria.",
                    "Optimized application performance.",
                ],
            },
        },
        notehub: {
            title: "NoteHub",
            shortDescription:
                "A modern note management application built with Next.js App Router, SSR, TanStack Query and Zustand.",
            fullDescription:
                "NoteHub is a full-featured note management application. It demonstrates modern React development with the Next.js App Router.",
            role: "Frontend Developer",
            duration: "2025",
            caseStudy: {
                features: [
                    "Note filtering.",
                    "Note details page.",
                    "Drafts that stay saved in the browser.",
                ],
                contribution: [
                    "Built the application with the App Router and dynamic routes.",
                    "Integrated the REST API with Axios.",
                    "Implemented note filtering, the details page and draft persistence.",
                    "Developed the responsive interface with CSS Modules.",
                ],
                engineering: [
                    "Server-Side and Client-Side Rendering are combined through React Query hydration.",
                    "Zustand manages the state, and Zustand Persist keeps drafts in localStorage.",
                    "SEO optimization with metadata and Open Graph.",
                ],
            },
        },
        "yoga-bloom": {
            title: "YogaBloom",
            shortDescription:
                "A responsive landing page for a yoga studio with pricing plans, interactive modal windows and smooth navigation.",
            fullDescription:
                "YogaBloom is a team project: a responsive landing page for a yoga studio, built with HTML5, CSS and JavaScript.",
            role: "Frontend Developer",
            duration: "2025",
            caseStudy: {
                features: [
                    "Several content sections with smooth navigation.",
                    "Pricing plans.",
                    "Interactive modal windows.",
                ],
                contribution: [
                    "Developed the Pricing section, the pricing cards and their responsive layout.",
                    "Created reusable modal windows, including a form with validation.",
                    "Implemented opening and closing of modal windows, including backdrop and Escape key events.",
                    "Collaborated with the team using Git and GitHub.",
                ],
                engineering: [
                    "Modal components are reusable.",
                    "The interface stays consistent across screen sizes.",
                    "The code follows modern HTML5, CSS and JavaScript best practices.",
                ],
            },
        },
        "furniture-store": {
            title: "Furniture Store",
            shortDescription:
                "A responsive furniture store landing page with product catalog, API integration, loading states and interactive user experience.",
            fullDescription:
                "Furniture Store is a team project: a responsive landing page for an online furniture store. It receives its data from a REST API.",
            role: "Frontend Developer",
            duration: "2025",
            caseStudy: {
                features: [
                    "Furniture products and categories.",
                    "Reviews and detailed product information.",
                    "Smooth navigation and interactive UI components.",
                ],
                contribution: [
                    "Developed the Hero section with a responsive layout.",
                    "Created the global loader component.",
                    "Handled loading states during API requests and added visual feedback for users.",
                    "Collaborated with the development team using Git.",
                ],
                engineering: [
                    "Integration of asynchronous API requests with managed loading states.",
                    "Responsive layouts for different screen sizes.",
                ],
            },
        },
        "fashion-ecommerce": {
            title: "Fashion E-Commerce Store",
            shortDescription:
                "A headless fashion e-commerce store built with Next.js and Shopify Storefront API, featuring dynamic product pages, variant selection and Shopify Checkout.",
            fullDescription:
                "Fashion E-Commerce Store (K BRANDROOM) is a personal headless e-commerce project. A custom Next.js frontend uses Shopify as the commerce backend.",
            role: "Full-Stack Developer",
            duration: "2026",
            caseStudy: {
                features: [
                    "Dynamic product catalog and product pages with image galleries.",
                    "Product prices, availability, and variant and size selection.",
                    "Shopify Cart with a redirect to Shopify Checkout.",
                    "Not-found page for products that do not exist.",
                ],
                contribution: [
                    "Designed the headless architecture and built the application with Next.js, React and TypeScript.",
                    "Integrated the Shopify Storefront API through GraphQL.",
                    "Built the catalog, the product pages, variant selection and the path to checkout.",
                    "Developed the responsive interface with Tailwind CSS.",
                ],
                engineering: [
                    "Structured GraphQL queries retrieve product information, images, prices, variants and availability.",
                    "Product variants are mapped to the selected options.",
                    "The cart is created on the server before the user goes to Shopify Checkout.",
                ],
            },
        },
        "weather-api": {
            title: "Weather API",
            shortDescription:
                "REST API that returns the current temperature for a city by its name.",
            fullDescription:
                "Weather API is a backend project with one clear task. A client sends a city name, and the API finds the city and returns its current temperature. The data comes from the Open-Meteo Geocoding and Forecast APIs.",
            role: "Backend Developer",
            caseStudy: {
                features: [
                    "Current temperature by city name through GET /weather?city=<name>.",
                    "City search and weather data from Open-Meteo.",
                    "In-memory cache with a 10-minute lifetime and normalized keys.",
                    "One error format for all failed requests.",
                ],
                contribution: [
                    "Built the API in TypeScript with strict mode and ES modules.",
                    "Separated the application, the cache, the API client and the entry point.",
                    "Wrote automated tests that run without network access.",
                ],
                engineering: [
                    "Error handling: 400 for a missing or empty city name, 404 for an unknown city and 502 for external API failures.",
                    "External requests stop after a 5-second timeout.",
                    "Tests cover successful requests, validation errors, unknown cities, external service errors and cache hits.",
                ],
            },
        },
        "watch-next": {
            title: "WatchNext",
            shortDescription:
                "Catalog web application based on a public API, with search, light and dark themes and a details view.",
            fullDescription:
                "WatchNext is a frontend project where visitors browse a catalog, search it and open details in a modal window. It is my first practical project in the GoIT training in AI-assisted development.",
            role: "Frontend Developer",
            coverHighlights: [
                "Catalog",
                "Search",
                "Light and dark themes",
                "Details",
            ],
            caseStudy: {
                features: [
                    "Catalog based on data from a public API.",
                    "Search in the catalog.",
                    "Switching between light and dark themes.",
                    "Modal window with details.",
                ],
                contribution: [
                    "Planned the work in Claude Code Plan Mode.",
                    "Delivered the application in four incremental features.",
                    "Reviewed the code and verified the result in the browser.",
                ],
                engineering: [
                    "Changes were made in atomic commits.",
                    "Process notes are kept in NOTES.md in the repository.",
                    "Tools: Claude Code, GitHub and Vercel.",
                ],
                outcome: [
                    "The mentor accepted the project on the first submission.",
                ],
            },
        },
        "inventory-api": {
            title: "Inventory API",
            shortDescription:
                "REST API for managing products and stock movements with an immutable movement history.",
            fullDescription:
                "Inventory API is a backend project for inventory management. It stores products, records stock receipts and withdrawals, and keeps an immutable movement history. The project is accepted coursework and has no user interface.",
            role: "Backend Developer",
            caseStudy: {
                features: [
                    "Authentication and user creation from the command line.",
                    "Products with unique SKUs.",
                    "Stock receipts and withdrawals that never make the stock negative.",
                    "Immutable movement history with cursor pagination.",
                ],
                contribution: [
                    "Modelled the domain and wrote the specification.",
                    "Built the API, the command-line tool and the database migrations.",
                    "Wrote automated tests for the API and the command line.",
                ],
                engineering: [
                    "Quantities are stored as integers to keep them precise.",
                    "Database transactions and concurrency handling protect the stock data.",
                    "Process: Spec-Driven Development and Test-Driven Development.",
                ],
                outcome: [
                    "The mentor accepted the coursework on 23 December 2026.",
                    "Reported result: 401 passing tests across 16 files.",
                ],
            },
        },
        "mediateka-api": {
            title: "Mediateka API",
            shortDescription:
                "Media catalog REST API extended with documented endpoints, rating-based sorting and media-type filtering.",
            fullDescription:
                "Mediateka API is a backend project that extends an existing media catalog API. The new version adds sorting by rating, filtering by media type and documentation for the endpoints. The project has no user interface.",
            role: "Backend Developer",
            caseStudy: {
                features: [
                    "Sorting of the catalog by rating.",
                    "Filtering by media type.",
                    "Endpoint documentation in OpenAPI and Swagger UI.",
                ],
                contribution: [
                    "Extended the existing API with the new sorting and filtering.",
                    "Described the API contracts in OpenAPI.",
                    "Wrote specifications and automated tests.",
                ],
                engineering: [
                    "Zod validates the input data.",
                    "Prisma connects the API to the SQLite database.",
                    "Specifications and code review were part of the process.",
                ],
                outcome: [
                    "Completed on 18 December 2026.",
                    "Reported result: 75 passing tests across four files.",
                ],
            },
        },
    },
    cs: {
        "food-delivery": {
            title: "SushiMax",
            shortDescription:
                "Komerční platforma pro online objednávky s rozvozem, osobním odběrem, zákaznickými účty a administrací restaurací.",
            fullDescription:
                "SushiMax je provozovaná objednávková platforma pro dvě restaurace, v Kolíně a Jihlavě. Zákazníci si prohlížejí menu a objednávají s rozvozem nebo osobním odběrem. Restaurace spravují objednávky, menu a obsah v jednom systému.",
            role: "Jediný full-stack vývojář",
            keyFacts: [
                {
                    label: "Rozsah práce",
                    value: "Architektura, frontend, backend, nasazení a údržba",
                },
                {
                    label: "Platforma",
                    value: "Jedna platforma pro dvě restaurace: Kolín a Jihlava",
                },
                {
                    label: "Integrace",
                    value: "Poster POS, Brevo, OpenRouteService",
                },
                {
                    label: "Testy, 25. prosince 2026",
                    value: "663 úspěšných: 541 backend, 122 frontend",
                },
            ],
            caseStudy: {
                features: [
                    "Katalog produktů, košík a objednávka s rozvozem nebo osobním odběrem.",
                    "Zákaznické účty s historií objednávek.",
                    "Samostatné menu a nastavení rozvozu pro každou restauraci.",
                    "Administrace restaurací pro objednávky, menu a obsah.",
                ],
                contribution: [
                    "Navrhl jsem architekturu od základu.",
                    "Vytvořil jsem frontend, backend a všechny integrace.",
                    "Platformu jsem nasadil a udržuji ji.",
                ],
                engineering: [
                    "Integrace: Poster POS pro pokladní systém restaurací, Brevo pro e-mailová oznámení a OpenRouteService, OpenStreetMap a Nominatim pro práci s adresami a výpočty rozvozu.",
                    "Bezpečnost: autentizace pomocí relací, hashování hesel, omezení počtu požadavků a validace vstupů.",
                    "Proces: Spec-Driven Development, Test-Driven Development a code review při vývoji s podporou AI.",
                ],
                outcome: [
                    "Jedna provozovaná platforma slouží oběma restauracím.",
                    "663 úspěšných automatizovaných testů (541 backend, 122 frontend), 25. prosince 2026.",
                ],
            },
        },
        "relax-map": {
            title: "RelaxMap",
            shortDescription:
                "Moderní cestovní platforma pro objevování, sdílení a správu míst pro rekreaci po celé Ukrajině.",
            fullDescription:
                "RelaxMap je týmový full-stack projekt pro hledání míst k odpočinku po celé Ukrajině. Je postavený na Next.js 16 a React 19.",
            role: "Full-Stack vývojář",
            duration: "2025",
            caseStudy: {
                features: [
                    "Objevování rekreačních míst na interaktivní mapě.",
                    "Vytváření a úprava vlastních míst.",
                    "Recenze a osobní profily.",
                ],
                contribution: [
                    "Vytvořil jsem autentizaci a autorizaci: JWT, správu relací, obnovu tokenů, chráněné trasy a autentizační middleware (proxy.ts).",
                    "Implementoval jsem CRUD funkcionalitu pro místa, správu profilu a interaktivní mapy pomocí Leaflet.",
                    "Integroval jsem REST API pomocí Axiosu a implementoval Server-Side Rendering s hydratací React Query.",
                    "Vyvinul jsem znovupoužitelné React komponenty a responzivní rozhraní pomocí CSS Modules.",
                    "Podílel jsem se na architektuře projektu a code review.",
                ],
                engineering: [
                    "Škálovatelná architektura App Routeru s intercepting routes a modální navigací.",
                    "Synchronizace stavu serveru a klienta.",
                    "Autentizace s automatickou obnovou relace.",
                    "Optimalizace výkonu Server-Side Renderingu.",
                ],
            },
        },
        "travel-trucks": {
            title: "TravelTrucks",
            shortDescription:
                "Platforma pro pronájem obytných vozů s pokročilým filtrováním, detailními stránkami vozů, rezervacemi a moderním načítáním dat.",
            fullDescription:
                "TravelTrucks je webová aplikace pro pronájem obytných vozů. Uživatelé procházejí dostupné vozy a odesílají žádosti o rezervaci. Je postavená na Next.js App Routeru.",
            role: "Frontend vývojář",
            duration: "2025",
            caseStudy: {
                features: [
                    "Katalog vozů s filtrováním podle více kritérií.",
                    "Stránka detailu vozu s galerií obrázků a recenzemi.",
                    "Formulář pro žádost o rezervaci.",
                ],
                contribution: [
                    "Navrhl jsem architekturu projektu a integroval REST API.",
                    "Vytvořil jsem katalog, systém filtrování, stránku detailu a rezervační formulář.",
                    "Vyvinul jsem responzivní rozhraní.",
                ],
                engineering: [
                    "TanStack Query spravuje stav serveru, nekonečné stránkování a cachování dat.",
                    "Komplexní logika filtrování kombinuje několik kritérií.",
                    "Optimalizace výkonu aplikace.",
                ],
            },
        },
        notehub: {
            title: "NoteHub",
            shortDescription:
                "Moderní aplikace pro správu poznámek postavená na Next.js App Routeru, SSR, TanStack Query a Zustand.",
            fullDescription:
                "NoteHub je plnohodnotná aplikace pro správu poznámek. Ukazuje moderní vývoj v Reactu s Next.js App Routerem.",
            role: "Frontend vývojář",
            duration: "2025",
            caseStudy: {
                features: [
                    "Filtrování poznámek.",
                    "Stránka detailu poznámky.",
                    "Koncepty, které zůstávají uložené v prohlížeči.",
                ],
                contribution: [
                    "Vytvořil jsem aplikaci s App Routerem a dynamickými trasami.",
                    "Integroval jsem REST API pomocí Axiosu.",
                    "Implementoval jsem filtrování poznámek, stránku detailu a uchování konceptů.",
                    "Vyvinul jsem responzivní rozhraní pomocí CSS Modules.",
                ],
                engineering: [
                    "Server-Side a Client-Side Rendering jsou propojené pomocí hydratace React Query.",
                    "Zustand spravuje stav a Zustand Persist uchovává koncepty v localStorage.",
                    "SEO optimalizace pomocí metadat a Open Graph.",
                ],
            },
        },
        "yoga-bloom": {
            title: "YogaBloom",
            shortDescription:
                "Responzivní landing page pro jógové studio s cenovými plány, interaktivními modálními okny a plynulou navigací.",
            fullDescription:
                "YogaBloom je týmový projekt: responzivní landing page pro jógové studio, vytvořená v HTML5, CSS a JavaScriptu.",
            role: "Frontend vývojář",
            duration: "2025",
            caseStudy: {
                features: [
                    "Několik obsahových sekcí s plynulou navigací.",
                    "Cenové plány.",
                    "Interaktivní modální okna.",
                ],
                contribution: [
                    "Vyvinul jsem sekci s cenami, cenové karty a jejich responzivní rozvržení.",
                    "Vytvořil jsem znovupoužitelná modální okna včetně formuláře s validací.",
                    "Implementoval jsem otevírání a zavírání modálních oken včetně událostí překryvné vrstvy a klávesy Escape.",
                    "Spolupracoval jsem s týmem pomocí Gitu a GitHubu.",
                ],
                engineering: [
                    "Modální komponenty jsou znovupoužitelné.",
                    "Rozhraní zůstává konzistentní na různých velikostech obrazovek.",
                    "Kód dodržuje moderní best practices HTML5, CSS a JavaScriptu.",
                ],
            },
        },
        "furniture-store": {
            title: "Nábytkový obchod",
            shortDescription:
                "Responzivní landing page nábytkového obchodu s katalogem produktů, integrací API, stavy načítání a interaktivním uživatelským prostředím.",
            fullDescription:
                "Furniture Store je týmový projekt: responzivní landing page pro online obchod s nábytkem. Data získává z REST API.",
            role: "Frontend vývojář",
            duration: "2025",
            caseStudy: {
                features: [
                    "Nábytek a jeho kategorie.",
                    "Recenze a detailní informace o produktech.",
                    "Plynulá navigace a interaktivní UI komponenty.",
                ],
                contribution: [
                    "Vyvinul jsem Hero sekci s responzivním rozvržením.",
                    "Vytvořil jsem globální komponentu loaderu.",
                    "Ošetřil jsem stavy načítání během API požadavků a přidal vizuální zpětnou vazbu pro uživatele.",
                    "Spolupracoval jsem s vývojovým týmem pomocí Gitu.",
                ],
                engineering: [
                    "Integrace asynchronních API požadavků se správou stavů načítání.",
                    "Responzivní rozvržení pro různé velikosti obrazovek.",
                ],
            },
        },
        "fashion-ecommerce": {
            title: "Módní e-shop",
            shortDescription:
                "Headless módní e-shop postavený na Next.js a Shopify Storefront API s dynamickými stránkami produktů, výběrem variant a Shopify Checkout.",
            fullDescription:
                "Fashion E-Commerce Store (K BRANDROOM) je osobní headless e-commerce projekt. Vlastní frontend v Next.js používá Shopify jako e-commerce backend.",
            role: "Full-Stack vývojář",
            duration: "2026",
            caseStudy: {
                features: [
                    "Dynamický katalog a stránky produktů s galeriemi obrázků.",
                    "Ceny a dostupnost produktů, výběr varianty a velikosti.",
                    "Shopify košík s přesměrováním do Shopify Checkout.",
                    "Stránka not-found pro neexistující produkty.",
                ],
                contribution: [
                    "Navrhl jsem headless architekturu a vytvořil aplikaci v Next.js, Reactu a TypeScriptu.",
                    "Integroval jsem Shopify Storefront API přes GraphQL.",
                    "Vytvořil jsem katalog, stránky produktů, výběr variant a přechod k pokladně.",
                    "Vyvinul jsem responzivní rozhraní pomocí Tailwind CSS.",
                ],
                engineering: [
                    "Strukturované GraphQL dotazy načítají informace o produktech, obrázky, ceny, varianty a dostupnost.",
                    "Varianty produktu se mapují na zvolené možnosti.",
                    "Košík se vytvoří na serveru a uživatel pak přejde do Shopify Checkout.",
                ],
            },
        },
        "weather-api": {
            title: "Weather API",
            shortDescription:
                "REST API, které podle názvu města vrací aktuální teplotu.",
            fullDescription:
                "Weather API je backendový projekt s jedním jasným úkolem. Klient pošle název města, API město vyhledá a vrátí jeho aktuální teplotu. Data pocházejí z Open-Meteo Geocoding API a Forecast API.",
            role: "Backend vývojář",
            caseStudy: {
                features: [
                    "Aktuální teplota podle názvu města přes GET /weather?city=<name>.",
                    "Vyhledání města a údaje o počasí z Open-Meteo.",
                    "Mezipaměť v operační paměti s platností 10 minut a normalizovanými klíči.",
                    "Jednotný formát chyb pro všechny neúspěšné požadavky.",
                ],
                contribution: [
                    "Vytvořil jsem API v TypeScriptu se striktním režimem a ES moduly.",
                    "Oddělil jsem aplikaci, mezipaměť, klienta API a vstupní bod.",
                    "Napsal jsem automatizované testy, které běží bez přístupu k síti.",
                ],
                engineering: [
                    "Zpracování chyb: 400 pro chybějící nebo prázdný název města, 404 pro neznámé město a 502 pro selhání externího API.",
                    "Externí požadavky mají časový limit 5 sekund.",
                    "Testy pokrývají úspěšné požadavky, validační chyby, neznámá města, chyby externí služby a načtení z mezipaměti.",
                ],
            },
        },
        "watch-next": {
            title: "WatchNext",
            shortDescription:
                "Webová aplikace s katalogem z veřejného API, vyhledáváním, světlým a tmavým motivem a zobrazením detailů.",
            fullDescription:
                "WatchNext je frontendový projekt, ve kterém návštěvníci procházejí katalog, vyhledávají v něm a otevírají detaily v modálním okně. Je to můj první praktický projekt v kurzu GoIT zaměřeném na vývoj s podporou AI.",
            role: "Frontend vývojář",
            coverHighlights: [
                "Katalog",
                "Vyhledávání",
                "Světlý a tmavý motiv",
                "Detaily",
            ],
            caseStudy: {
                features: [
                    "Katalog založený na datech z veřejného API.",
                    "Vyhledávání v katalogu.",
                    "Přepínání mezi světlým a tmavým motivem.",
                    "Modální okno s detaily.",
                ],
                contribution: [
                    "Práci jsem naplánoval v režimu Plan Mode v Claude Code.",
                    "Aplikaci jsem vyvíjel postupně: čtyři funkce jednu po druhé.",
                    "Zkontroloval jsem kód a ověřil výsledek v prohlížeči.",
                ],
                engineering: [
                    "Změny jsem ukládal v atomických commitech.",
                    "Poznámky k procesu jsou v souboru NOTES.md v repozitáři.",
                    "Nástroje: Claude Code, GitHub a Vercel.",
                ],
                outcome: [
                    "Mentor přijal projekt při prvním odevzdání.",
                ],
            },
        },
        "inventory-api": {
            title: "Inventory API",
            shortDescription:
                "REST API pro správu produktů a skladových pohybů s neměnnou historií pohybů.",
            fullDescription:
                "Inventory API je backendový projekt pro správu skladu. Ukládá produkty, zaznamenává příjem a výdej zboží a uchovává neměnnou historii pohybů. Projekt je přijatá kurzová práce a nemá uživatelské rozhraní.",
            role: "Backend vývojář",
            caseStudy: {
                features: [
                    "Autentizace a vytváření uživatelů z příkazové řádky.",
                    "Produkty s jedinečným SKU.",
                    "Příjem a výdej zboží, při kterých stav skladu nikdy neklesne pod nulu.",
                    "Neměnná historie pohybů s kurzorovým stránkováním.",
                ],
                contribution: [
                    "Navrhl jsem doménový model a napsal specifikaci.",
                    "Vytvořil jsem API, nástroj pro příkazovou řádku a databázové migrace.",
                    "Napsal jsem automatizované testy pro API i příkazovou řádku.",
                ],
                engineering: [
                    "Množství se ukládá jako celé číslo, aby zůstalo přesné.",
                    "Databázové transakce a ošetření souběžných operací chrání skladová data.",
                    "Proces: Spec-Driven Development a Test-Driven Development.",
                ],
                outcome: [
                    "Mentor přijal kurzovou práci 23. prosince 2026.",
                    "Vykázaný výsledek: 401 úspěšných testů v 16 souborech.",
                ],
            },
        },
        "mediateka-api": {
            title: "Mediateka API",
            shortDescription:
                "REST API katalogu médií rozšířené o zdokumentované endpointy, řazení podle hodnocení a filtrování podle typu média.",
            fullDescription:
                "Mediateka API je backendový projekt, který rozšiřuje existující API katalogu médií. Nová verze přidává řazení podle hodnocení, filtrování podle typu média a dokumentaci endpointů. Projekt nemá uživatelské rozhraní.",
            role: "Backend vývojář",
            caseStudy: {
                features: [
                    "Řazení katalogu podle hodnocení.",
                    "Filtrování podle typu média.",
                    "Dokumentace endpointů v OpenAPI a Swagger UI.",
                ],
                contribution: [
                    "Rozšířil jsem existující API o nové řazení a filtrování.",
                    "Popsal jsem kontrakty API v OpenAPI.",
                    "Napsal jsem specifikace a automatizované testy.",
                ],
                engineering: [
                    "Zod validuje vstupní data.",
                    "Prisma propojuje API s databází SQLite.",
                    "Součástí procesu byly specifikace a code review.",
                ],
                outcome: [
                    "Dokončeno 18. prosince 2026.",
                    "Vykázaný výsledek: 75 úspěšných testů ve čtyřech souborech.",
                ],
            },
        },
    },
    uk: {
        "food-delivery": {
            title: "SushiMax",
            shortDescription:
                "Комерційна платформа онлайн-замовлень з доставкою, самовивозом, обліковими записами клієнтів та адмініструванням ресторанів.",
            fullDescription:
                "SushiMax — це діюча платформа замовлень для двох ресторанів, у Коліні та Їглаві. Клієнти переглядають меню та оформлюють замовлення з доставкою або самовивозом. Ресторани керують замовленнями, меню та контентом в одній системі.",
            role: "Єдиний full-stack розробник",
            keyFacts: [
                {
                    label: "Обсяг роботи",
                    value: "Архітектура, frontend, backend, розгортання та підтримка",
                },
                {
                    label: "Платформа",
                    value: "Одна платформа для двох ресторанів: Колін та Їглава",
                },
                {
                    label: "Інтеграції",
                    value: "Poster POS, Brevo, OpenRouteService",
                },
                {
                    label: "Тести, 25 грудня 2026",
                    value: "663 успішні: 541 backend, 122 frontend",
                },
            ],
            caseStudy: {
                features: [
                    "Каталог товарів, кошик та оформлення замовлення з доставкою або самовивозом.",
                    "Облікові записи клієнтів з історією замовлень.",
                    "Окремі меню та налаштування доставки для кожного ресторану.",
                    "Адміністрування ресторанів: замовлення, меню та контент.",
                ],
                contribution: [
                    "Спроєктував архітектуру з нуля.",
                    "Створив frontend, backend та всі інтеграції.",
                    "Розгорнув платформу та підтримую її.",
                ],
                engineering: [
                    "Інтеграції: Poster POS для касової системи ресторанів, Brevo для email-сповіщень, а також OpenRouteService, OpenStreetMap і Nominatim для роботи з адресами та розрахунків доставки.",
                    "Безпека: сесійна автентифікація, хешування паролів, обмеження частоти запитів і валідація вхідних даних.",
                    "Процес: Spec-Driven Development, Test-Driven Development та code review під час розробки з підтримкою ШІ.",
                ],
                outcome: [
                    "Одна діюча платформа обслуговує обидва ресторани.",
                    "663 успішні автоматизовані тести (541 backend, 122 frontend), 25 грудня 2026.",
                ],
            },
        },
        "relax-map": {
            title: "RelaxMap",
            shortDescription:
                "Сучасна travel-платформа для пошуку, публікації та керування місцями відпочинку по всій Україні.",
            fullDescription:
                "RelaxMap — це командний full-stack проєкт для пошуку місць відпочинку по всій Україні. Він створений на Next.js 16 і React 19.",
            role: "Full-Stack розробник",
            duration: "2025",
            caseStudy: {
                features: [
                    "Пошук місць відпочинку на інтерактивній карті.",
                    "Створення та редагування власних локацій.",
                    "Відгуки та особисті профілі.",
                ],
                contribution: [
                    "Реалізував автентифікацію та авторизацію: JWT, керування сесіями, оновлення токенів, захищені маршрути та middleware автентифікації (proxy.ts).",
                    "Реалізував CRUD-функціонал для локацій, керування профілем та інтерактивні карти за допомогою Leaflet.",
                    "Інтегрував REST API за допомогою Axios і реалізував Server-Side Rendering із гідратацією React Query.",
                    "Розробив багаторазові React-компоненти та адаптивний інтерфейс за допомогою CSS Modules.",
                    "Брав участь в архітектурі проєкту та code review.",
                ],
                engineering: [
                    "Масштабована архітектура App Router з intercepting routes і модальною навігацією.",
                    "Синхронізація стану сервера та клієнта.",
                    "Автентифікація з автоматичним оновленням сесії.",
                    "Оптимізація продуктивності Server-Side Rendering.",
                ],
            },
        },
        "travel-trucks": {
            title: "TravelTrucks",
            shortDescription:
                "Платформа для оренди кемперів із розширеною фільтрацією, детальними сторінками, бронюванням і сучасним завантаженням даних.",
            fullDescription:
                "TravelTrucks — це вебзастосунок для оренди кемперів. Користувачі переглядають доступні кемпери та надсилають запити на бронювання. Він побудований на Next.js App Router.",
            role: "Frontend розробник",
            duration: "2025",
            caseStudy: {
                features: [
                    "Каталог кемперів з фільтрацією за кількома критеріями.",
                    "Сторінка деталей кемпера з галереєю зображень і відгуками.",
                    "Форма запиту на бронювання.",
                ],
                contribution: [
                    "Спроєктував архітектуру проєкту та інтегрував REST API.",
                    "Створив каталог, систему фільтрації, сторінку деталей і форму бронювання.",
                    "Розробив адаптивний інтерфейс.",
                ],
                engineering: [
                    "TanStack Query керує станом сервера, нескінченною пагінацією та кешуванням даних.",
                    "Складна логіка фільтрації поєднує кілька критеріїв.",
                    "Оптимізація продуктивності застосунку.",
                ],
            },
        },
        notehub: {
            title: "NoteHub",
            shortDescription:
                "Сучасний застосунок для керування нотатками на Next.js App Router, SSR, TanStack Query і Zustand.",
            fullDescription:
                "NoteHub — це повнофункціональний застосунок для керування нотатками. Він демонструє сучасну розробку на React з Next.js App Router.",
            role: "Frontend розробник",
            duration: "2025",
            caseStudy: {
                features: [
                    "Фільтрація нотаток.",
                    "Сторінка деталей нотатки.",
                    "Чернетки, які залишаються збереженими в браузері.",
                ],
                contribution: [
                    "Створив застосунок з App Router і динамічними маршрутами.",
                    "Інтегрував REST API за допомогою Axios.",
                    "Реалізував фільтрацію нотаток, сторінку деталей і збереження чернеток.",
                    "Розробив адаптивний інтерфейс за допомогою CSS Modules.",
                ],
                engineering: [
                    "Server-Side та Client-Side Rendering поєднані через гідратацію React Query.",
                    "Zustand керує станом, а Zustand Persist зберігає чернетки в localStorage.",
                    "SEO-оптимізація за допомогою метаданих та Open Graph.",
                ],
            },
        },
        "yoga-bloom": {
            title: "YogaBloom",
            shortDescription:
                "Адаптивний лендинг для йога-студії з тарифними планами, інтерактивними модальними вікнами та плавною навігацією.",
            fullDescription:
                "YogaBloom — це командний проєкт: адаптивний лендинг для йога-студії, створений на HTML5, CSS і JavaScript.",
            role: "Frontend розробник",
            duration: "2025",
            caseStudy: {
                features: [
                    "Кілька контентних секцій з плавною навігацією.",
                    "Тарифні плани.",
                    "Інтерактивні модальні вікна.",
                ],
                contribution: [
                    "Розробив секцію тарифів, картки тарифів та їхню адаптивну верстку.",
                    "Створив багаторазові модальні вікна, зокрема форму з валідацією.",
                    "Реалізував відкриття та закриття модальних вікон, зокрема обробку подій підкладки та клавіші Escape.",
                    "Співпрацював з командою за допомогою Git і GitHub.",
                ],
                engineering: [
                    "Модальні компоненти придатні для повторного використання.",
                    "Інтерфейс залишається узгодженим на різних розмірах екрана.",
                    "Код відповідає сучасним найкращим практикам HTML5, CSS і JavaScript.",
                ],
            },
        },
        "furniture-store": {
            title: "Меблевий магазин",
            shortDescription:
                "Адаптивний лендинг меблевого магазину з каталогом товарів, інтеграцією API, станами завантаження та інтерактивним досвідом користувача.",
            fullDescription:
                "Furniture Store — це командний проєкт: адаптивний лендинг для інтернет-магазину меблів. Дані надходять з REST API.",
            role: "Frontend розробник",
            duration: "2025",
            caseStudy: {
                features: [
                    "Меблі та їхні категорії.",
                    "Відгуки та детальна інформація про товари.",
                    "Плавна навігація та інтерактивні UI-компоненти.",
                ],
                contribution: [
                    "Розробив Hero-секцію з адаптивною версткою.",
                    "Створив глобальний компонент завантажувача.",
                    "Реалізував обробку станів завантаження під час API-запитів і додав візуальний зворотний зв'язок для користувачів.",
                    "Співпрацював з командою розробки за допомогою Git.",
                ],
                engineering: [
                    "Інтеграція асинхронних API-запитів з керуванням станами завантаження.",
                    "Адаптивна верстка для різних розмірів екрана.",
                ],
            },
        },
        "fashion-ecommerce": {
            title: "Інтернет-магазин модного одягу",
            shortDescription:
                "Headless інтернет-магазин модного одягу на Next.js і Shopify Storefront API з динамічними сторінками товарів, вибором варіантів і Shopify Checkout.",
            fullDescription:
                "Fashion E-Commerce Store (K BRANDROOM) — це особистий headless e-commerce проєкт. Власний frontend на Next.js використовує Shopify як e-commerce backend.",
            role: "Full-Stack розробник",
            duration: "2026",
            caseStudy: {
                features: [
                    "Динамічний каталог і сторінки товарів з галереями зображень.",
                    "Ціни та наявність товарів, вибір варіанта й розміру.",
                    "Shopify-кошик з перенаправленням до Shopify Checkout.",
                    "Сторінка not-found для неіснуючих товарів.",
                ],
                contribution: [
                    "Спроєктував headless-архітектуру та створив застосунок на Next.js, React і TypeScript.",
                    "Інтегрував Shopify Storefront API через GraphQL.",
                    "Створив каталог, сторінки товарів, вибір варіантів і перехід до оформлення замовлення.",
                    "Розробив адаптивний інтерфейс за допомогою Tailwind CSS.",
                ],
                engineering: [
                    "Структуровані GraphQL-запити отримують інформацію про товари, зображення, ціни, варіанти та наявність.",
                    "Варіанти товару зіставляються з обраними опціями.",
                    "Кошик створюється на сервері, після чого користувач переходить до Shopify Checkout.",
                ],
            },
        },
        "weather-api": {
            title: "Weather API",
            shortDescription:
                "REST API, яке повертає поточну температуру за назвою міста.",
            fullDescription:
                "Weather API — це backend-проєкт з одним чітким завданням. Клієнт надсилає назву міста, а API знаходить місто та повертає його поточну температуру. Дані надходять з Open-Meteo Geocoding API та Forecast API.",
            role: "Backend-розробник",
            caseStudy: {
                features: [
                    "Поточна температура за назвою міста через GET /weather?city=<name>.",
                    "Пошук міста та дані про погоду з Open-Meteo.",
                    "Кеш в оперативній пам'яті з терміном дії 10 хвилин і нормалізованими ключами.",
                    "Єдиний формат помилок для всіх невдалих запитів.",
                ],
                contribution: [
                    "Створив API на TypeScript зі строгим режимом та ES-модулями.",
                    "Розділив застосунок, кеш, клієнт API та точку входу.",
                    "Написав автоматизовані тести, які працюють без доступу до мережі.",
                ],
                engineering: [
                    "Обробка помилок: 400 для відсутньої або порожньої назви міста, 404 для невідомого міста та 502 для збоїв зовнішнього API.",
                    "Зовнішні запити припиняються після 5 секунд очікування.",
                    "Тести охоплюють успішні запити, помилки валідації, невідомі міста, помилки зовнішнього сервісу та отримання даних з кешу.",
                ],
            },
        },
        "watch-next": {
            title: "WatchNext",
            shortDescription:
                "Вебзастосунок з каталогом на основі публічного API, пошуком, світлою й темною темами та переглядом деталей.",
            fullDescription:
                "WatchNext — це frontend-проєкт, у якому відвідувачі переглядають каталог, шукають у ньому та відкривають деталі в модальному вікні. Це мій перший практичний проєкт у межах навчання GoIT з розробки з підтримкою ШІ.",
            role: "Frontend-розробник",
            coverHighlights: [
                "Каталог",
                "Пошук",
                "Світла й темна теми",
                "Деталі",
            ],
            caseStudy: {
                features: [
                    "Каталог на основі даних з публічного API.",
                    "Пошук у каталозі.",
                    "Перемикання між світлою й темною темами.",
                    "Модальне вікно з деталями.",
                ],
                contribution: [
                    "Спланував роботу в режимі Plan Mode у Claude Code.",
                    "Реалізував застосунок поетапно: чотири функції одна за одною.",
                    "Провів code review та перевірив результат у браузері.",
                ],
                engineering: [
                    "Зміни зафіксовано атомарними комітами.",
                    "Нотатки про процес зберігаються у файлі NOTES.md у репозиторії.",
                    "Інструменти: Claude Code, GitHub і Vercel.",
                ],
                outcome: [
                    "Ментор прийняв проєкт з першої спроби.",
                ],
            },
        },
        "inventory-api": {
            title: "Inventory API",
            shortDescription:
                "REST API для керування товарами та рухом запасів з незмінною історією операцій.",
            fullDescription:
                "Inventory API — це backend-проєкт для складського обліку. Він зберігає товари, фіксує надходження та списання і зберігає незмінну історію операцій. Проєкт є прийнятою курсовою роботою та не має інтерфейсу користувача.",
            role: "Backend-розробник",
            caseStudy: {
                features: [
                    "Автентифікація та створення користувачів з командного рядка.",
                    "Товари з унікальними SKU.",
                    "Надходження та списання, за яких залишок ніколи не стає від'ємним.",
                    "Незмінна історія операцій з курсорною пагінацією.",
                ],
                contribution: [
                    "Спроєктував доменну модель і написав специфікацію.",
                    "Створив API, інструмент командного рядка та міграції бази даних.",
                    "Написав автоматизовані тести для API та командного рядка.",
                ],
                engineering: [
                    "Кількість зберігається як ціле число, щоб залишатися точною.",
                    "Транзакції бази даних та обробка одночасних операцій захищають дані про запаси.",
                    "Процес: Spec-Driven Development і Test-Driven Development.",
                ],
                outcome: [
                    "Ментор прийняв курсову роботу 23 грудня 2026.",
                    "Зафіксований результат: 401 успішний тест у 16 файлах.",
                ],
            },
        },
        "mediateka-api": {
            title: "Mediateka API",
            shortDescription:
                "REST API медіакаталогу, розширене задокументованими ендпоінтами, сортуванням за рейтингом і фільтрацією за типом медіа.",
            fullDescription:
                "Mediateka API — це backend-проєкт, який розширює наявне API медіакаталогу. Нова версія додає сортування за рейтингом, фільтрацію за типом медіа та документацію ендпоінтів. Проєкт не має інтерфейсу користувача.",
            role: "Backend-розробник",
            caseStudy: {
                features: [
                    "Сортування каталогу за рейтингом.",
                    "Фільтрація за типом медіа.",
                    "Документація ендпоінтів в OpenAPI та Swagger UI.",
                ],
                contribution: [
                    "Розширив наявне API новим сортуванням і фільтрацією.",
                    "Описав контракти API в OpenAPI.",
                    "Написав специфікації та автоматизовані тести.",
                ],
                engineering: [
                    "Zod валідує вхідні дані.",
                    "Prisma з'єднує API з базою даних SQLite.",
                    "Специфікації та code review були частиною процесу.",
                ],
                outcome: [
                    "Завершено 18 грудня 2026.",
                    "Зафіксований результат: 75 успішних тестів у чотирьох файлах.",
                ],
            },
        },
    },
};
