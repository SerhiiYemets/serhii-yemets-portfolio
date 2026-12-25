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
                "RelaxMap is a full-stack team project built with Next.js 16 and React 19. The platform allows users to discover recreation locations across Ukraine, create and edit their own places, leave reviews, manage personal profiles, and interact with an interactive map. The application combines Server-Side Rendering, React Query hydration, authentication, protected routes, and modern App Router architecture.",
            role: "Full Stack Developer",
            duration: "2025",
            contribution: [
                "Authentication",
                "Authorization",
                "JWT Authentication",
                "Protected Routes",
                "Session Management",
                "Token Refresh",
                "Auth Middleware (proxy.ts)",
                "REST API Integration",
            ],
            responsibilities: [
                "Developed reusable React components",
                "Implemented authentication and protected routes",
                "Integrated REST API with Axios",
                "Implemented Server-Side Rendering with React Query hydration",
                "Developed interactive maps using Leaflet",
                "Implemented CRUD functionality for locations",
                "Created profile management features",
                "Built responsive user interface with CSS Modules",
                "Participated in project architecture and code reviews",
            ],
            challenges: [
                "Designing scalable App Router architecture",
                "Synchronizing server and client state",
                "Implementing intercepting routes and modal navigation",
                "Authentication with automatic session refresh",
                "Optimizing SSR performance",
            ],
        },
        "travel-trucks": {
            title: "TravelTrucks",
            shortDescription:
                "A camper van rental platform with advanced filtering, detailed camper pages, booking functionality and modern data fetching.",
            fullDescription:
                "TravelTrucks is a modern web application for camper van rentals. Users can browse available campers, filter results by multiple criteria, explore detailed camper information, view image galleries, read reviews and submit booking requests. The application is built with Next.js App Router and TanStack Query for efficient server state management.",
            role: "Frontend Developer",
            duration: "2025",
            contribution: [
                "Application Architecture",
                "Camper Catalog",
                "Advanced Filtering",
                "Camper Details Page",
                "Image Gallery",
                "Booking Form",
                "API Integration",
                "Infinite Pagination",
                "Responsive Design",
            ],
            responsibilities: [
                "Designed project architecture",
                "Integrated REST API",
                "Implemented filtering system",
                "Built camper details page",
                "Created booking form",
                "Implemented infinite loading with TanStack Query",
                "Developed responsive interface",
                "Optimized application performance",
            ],
            challenges: [
                "Efficient server state management with TanStack Query",
                "Complex filtering logic",
                "Pagination and data caching",
                "Responsive UI implementation",
            ],
        },
        notehub: {
            title: "NoteHub",
            shortDescription:
                "A modern note management application built with Next.js App Router, SSR, TanStack Query and Zustand.",
            fullDescription:
                "NoteHub is a full-featured note management application developed with Next.js App Router. The project demonstrates modern React development practices including Server-Side Rendering, Client-Side Rendering, dynamic routing, React Query hydration, Zustand state management, SEO optimization and responsive user interface.",
            role: "Frontend Developer",
            duration: "2025",
            contribution: [
                "SSR & CSR",
                "App Router",
                "Dynamic Routes",
                "SEO Metadata",
                "Open Graph",
                "TanStack Query",
                "Hydration",
                "Zustand Persist",
                "Axios API",
                "Draft Persistence",
            ],
            responsibilities: [
                "Built application using Next.js App Router",
                "Implemented Server-Side Rendering",
                "Implemented Client-Side Rendering",
                "Integrated REST API with Axios",
                "Configured React Query hydration",
                "Implemented dynamic routing",
                "Added SEO metadata and Open Graph",
                "Implemented note filtering",
                "Created note details page",
                "Implemented draft persistence with Zustand",
                "Configured localStorage persistence",
                "Developed responsive UI using CSS Modules",
            ],
            challenges: [
                "Combining SSR and CSR",
                "React Query hydration",
                "Dynamic routing with App Router",
                "SEO optimization",
                "Persisting drafts with Zustand",
            ],
        },
        "yoga-bloom": {
            title: "YogaBloom",
            shortDescription:
                "A responsive landing page for a yoga studio with pricing plans, interactive modal windows and smooth navigation.",
            fullDescription:
                "YogaBloom is a team project focused on building a modern responsive landing page for a yoga studio. The project includes multiple content sections, smooth navigation, pricing plans, interactive modal windows and a fully responsive layout following modern HTML5, CSS and JavaScript best practices.",
            role: "Frontend Developer",
            duration: "2025",
            contribution: [
                "Pricing Section",
                "Pricing Cards",
                "Modal Windows",
                "Modal Form",
                "Backdrop Handling",
                "Form Validation",
                "Responsive Layout",
            ],
            responsibilities: [
                "Developed the Pricing section",
                "Implemented pricing cards",
                "Created reusable modal windows",
                "Implemented open and close modal logic",
                "Handled backdrop and Escape key events",
                "Implemented responsive layout",
                "Collaborated with the team using Git and GitHub",
            ],
            challenges: [
                "Building reusable modal components",
                "Responsive layout implementation",
                "Maintaining consistent UI across screen sizes",
            ],
        },
        "furniture-store": {
            title: "Furniture Store",
            shortDescription:
                "A responsive furniture store landing page with product catalog, API integration, loading states and interactive user experience.",
            fullDescription:
                "Furniture Store is a team project focused on building a modern responsive landing page for an online furniture store. The application integrates with a REST API to display furniture products, categories, reviews and detailed product information. It includes responsive layouts, smooth navigation, loading states and interactive UI components.",
            role: "Frontend Developer",
            duration: "2025",
            contribution: [
                "Hero Section",
                "Responsive Hero Layout",
                "Loader Component",
                "Loading State Handling",
                "API Request Feedback",
                "Responsive UI",
            ],
            responsibilities: [
                "Developed the Hero section",
                "Implemented responsive layout",
                "Created global loader component",
                "Handled loading states during API requests",
                "Improved user experience with visual feedback",
                "Collaborated with the development team using Git",
            ],
            challenges: [
                "Building responsive layouts",
                "Managing loading states",
                "Integrating asynchronous API requests",
            ],
        },
        "fashion-ecommerce": {
            title: "Fashion E-Commerce Store",
            shortDescription:
                "A headless fashion e-commerce store built with Next.js and Shopify Storefront API, featuring dynamic product pages, variant selection and Shopify Checkout.",
            fullDescription:
                "Fashion E-Commerce Store (K BRANDROOM) is a personal headless e-commerce project built with Next.js, React, TypeScript and Tailwind CSS. The application uses the Shopify Storefront API via GraphQL to retrieve product information, images, pricing, variants and availability. It includes dynamic product pages, product image galleries, variant selection, server-side Shopify Cart creation and a redirect to Shopify Checkout, demonstrating a custom frontend architecture with Shopify as the commerce backend.",
            role: "Full Stack Developer",
            duration: "2026",
            contribution: [
                "Application Architecture",
                "Shopify Storefront API",
                "GraphQL Queries",
                "Product Catalog",
                "Dynamic Product Pages",
                "Image Gallery",
                "Variant Selection",
                "Shopify Cart",
                "Shopify Checkout",
            ],
            responsibilities: [
                "Built the application with Next.js, React and TypeScript",
                "Integrated Shopify Storefront API using GraphQL",
                "Implemented a dynamic product catalog",
                "Built dynamic product detail pages",
                "Created product image galleries",
                "Implemented product variant and size selection",
                "Displayed product pricing and availability",
                "Implemented server-side Shopify Cart creation",
                "Integrated redirect to Shopify Checkout",
                "Handled non-existent products with a not-found page",
                "Developed a responsive UI with Tailwind CSS",
            ],
            challenges: [
                "Designing a headless commerce architecture",
                "Structuring GraphQL queries for the Storefront API",
                "Mapping product variants to the selected options",
                "Creating the cart on the server and passing the user to Shopify Checkout",
            ],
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
                "RelaxMap je týmový full-stack projekt postavený na Next.js 16 a React 19. Platforma umožňuje uživatelům objevovat rekreační místa po celé Ukrajině, vytvářet a upravovat vlastní místa, přidávat recenze, spravovat osobní profily a pracovat s interaktivní mapou. Aplikace kombinuje Server-Side Rendering, hydrataci React Query, autentizaci, chráněné trasy a moderní architekturu App Routeru.",
            role: "Full Stack vývojář",
            duration: "2025",
            contribution: [
                "Autentizace",
                "Autorizace",
                "JWT autentizace",
                "Chráněné trasy",
                "Správa relací",
                "Obnova tokenů",
                "Autentizační middleware (proxy.ts)",
                "Integrace REST API",
            ],
            responsibilities: [
                "Vývoj znovupoužitelných React komponent",
                "Implementace autentizace a chráněných tras",
                "Integrace REST API pomocí Axiosu",
                "Implementace Server-Side Renderingu s hydratací React Query",
                "Vývoj interaktivních map pomocí Leaflet",
                "Implementace CRUD funkcionality pro místa",
                "Tvorba funkcí pro správu profilu",
                "Vytvoření responzivního rozhraní pomocí CSS Modules",
                "Účast na architektuře projektu a code review",
            ],
            challenges: [
                "Návrh škálovatelné architektury App Routeru",
                "Synchronizace stavu serveru a klienta",
                "Implementace intercepting routes a modální navigace",
                "Autentizace s automatickou obnovou relace",
                "Optimalizace výkonu SSR",
            ],
        },
        "travel-trucks": {
            title: "TravelTrucks",
            shortDescription:
                "Platforma pro pronájem obytných vozů s pokročilým filtrováním, detailními stránkami vozů, rezervacemi a moderním načítáním dat.",
            fullDescription:
                "TravelTrucks je moderní webová aplikace pro pronájem obytných vozů. Uživatelé mohou procházet dostupné vozy, filtrovat výsledky podle více kritérií, prohlížet detailní informace o vozech i galerie fotografií, číst recenze a odesílat rezervace. Aplikace je postavená na Next.js App Routeru a TanStack Query pro efektivní správu stavu na serveru.",
            role: "Frontend vývojář",
            duration: "2025",
            contribution: [
                "Architektura aplikace",
                "Katalog vozů",
                "Pokročilé filtrování",
                "Stránka detailu vozu",
                "Galerie obrázků",
                "Rezervační formulář",
                "Integrace API",
                "Nekonečné stránkování",
                "Responzivní design",
            ],
            responsibilities: [
                "Návrh architektury projektu",
                "Integrace REST API",
                "Implementace systému filtrování",
                "Vytvoření stránky detailu vozu",
                "Vytvoření rezervačního formuláře",
                "Implementace nekonečného načítání pomocí TanStack Query",
                "Vývoj responzivního rozhraní",
                "Optimalizace výkonu aplikace",
            ],
            challenges: [
                "Efektivní správa stavu serveru pomocí TanStack Query",
                "Komplexní logika filtrování",
                "Stránkování a cachování dat",
                "Implementace responzivního UI",
            ],
        },
        notehub: {
            title: "NoteHub",
            shortDescription:
                "Moderní aplikace pro správu poznámek postavená na Next.js App Routeru, SSR, TanStack Query a Zustand.",
            fullDescription:
                "NoteHub je plnohodnotná aplikace pro správu poznámek vyvinutá s Next.js App Routerem. Projekt demonstruje moderní postupy vývoje v Reactu včetně Server-Side Renderingu, Client-Side Renderingu, dynamického routování, hydratace React Query, správy stavu pomocí Zustand, SEO optimalizace a responzivního uživatelského rozhraní.",
            role: "Frontend vývojář",
            duration: "2025",
            contribution: [
                "SSR a CSR",
                "App Router",
                "Dynamické trasy",
                "SEO metadata",
                "Open Graph",
                "TanStack Query",
                "Hydratace",
                "Zustand Persist",
                "Axios API",
                "Uchování konceptů",
            ],
            responsibilities: [
                "Vytvoření aplikace pomocí Next.js App Routeru",
                "Implementace Server-Side Renderingu",
                "Implementace Client-Side Renderingu",
                "Integrace REST API pomocí Axiosu",
                "Konfigurace hydratace React Query",
                "Implementace dynamického routování",
                "Přidání SEO metadat a Open Graph",
                "Implementace filtrování poznámek",
                "Vytvoření stránky detailu poznámky",
                "Implementace uchování konceptů pomocí Zustand",
                "Konfigurace persistování do localStorage",
                "Vývoj responzivního UI pomocí CSS Modules",
            ],
            challenges: [
                "Kombinace SSR a CSR",
                "Hydratace React Query",
                "Dynamické routování s App Routerem",
                "SEO optimalizace",
                "Uchování konceptů pomocí Zustand",
            ],
        },
        "yoga-bloom": {
            title: "YogaBloom",
            shortDescription:
                "Responzivní landing page pro jógové studio s cenovými plány, interaktivními modálními okny a plynulou navigací.",
            fullDescription:
                "YogaBloom je týmový projekt zaměřený na tvorbu moderní responzivní landing page pro jógové studio. Projekt obsahuje více obsahových sekcí, plynulou navigaci, cenové plány, interaktivní modální okna a plně responzivní rozvržení podle moderních best practices HTML5, CSS a JavaScriptu.",
            role: "Frontend vývojář",
            duration: "2025",
            contribution: [
                "Sekce s cenami",
                "Cenové karty",
                "Modální okna",
                "Formulář v modálním okně",
                "Obsluha překryvné vrstvy",
                "Validace formuláře",
                "Responzivní rozvržení",
            ],
            responsibilities: [
                "Vývoj sekce s cenami",
                "Implementace cenových karet",
                "Vytvoření znovupoužitelných modálních oken",
                "Implementace logiky otevírání a zavírání modálních oken",
                "Obsluha událostí překryvné vrstvy a klávesy Escape",
                "Implementace responzivního rozvržení",
                "Spolupráce v týmu pomocí Git a GitHub",
            ],
            challenges: [
                "Tvorba znovupoužitelných modálních komponent",
                "Implementace responzivního rozvržení",
                "Udržení konzistentního UI napříč velikostmi obrazovek",
            ],
        },
        "furniture-store": {
            title: "Nábytkový obchod",
            shortDescription:
                "Responzivní landing page nábytkového obchodu s katalogem produktů, integrací API, stavy načítání a interaktivním uživatelským prostředím.",
            fullDescription:
                "Furniture Store je týmový projekt zaměřený na tvorbu moderní responzivní landing page pro online obchod s nábytkem. Aplikace se integruje s REST API pro zobrazení produktů, kategorií, recenzí a detailních informací o produktech. Obsahuje responzivní rozvržení, plynulou navigaci, stavy načítání a interaktivní UI komponenty.",
            role: "Frontend vývojář",
            duration: "2025",
            contribution: [
                "Hero sekce",
                "Responzivní rozvržení Hero sekce",
                "Komponenta loaderu",
                "Obsluha stavů načítání",
                "Zpětná vazba u API požadavků",
                "Responzivní UI",
            ],
            responsibilities: [
                "Vývoj Hero sekce",
                "Implementace responzivního rozvržení",
                "Vytvoření globální komponenty loaderu",
                "Obsluha stavů načítání během API požadavků",
                "Zlepšení uživatelského prostředí pomocí vizuální zpětné vazby",
                "Spolupráce s vývojovým týmem pomocí Git",
            ],
            challenges: [
                "Tvorba responzivních rozvržení",
                "Správa stavů načítání",
                "Integrace asynchronních API požadavků",
            ],
        },
        "fashion-ecommerce": {
            title: "Módní e-shop",
            shortDescription:
                "Headless módní e-shop postavený na Next.js a Shopify Storefront API s dynamickými stránkami produktů, výběrem variant a Shopify Checkout.",
            fullDescription:
                "Fashion E-Commerce Store (K BRANDROOM) je osobní headless e-commerce projekt postavený na Next.js, Reactu, TypeScriptu a Tailwind CSS. Aplikace využívá Shopify Storefront API přes GraphQL k načítání informací o produktech, obrázků, cen, variant a dostupnosti. Obsahuje dynamické stránky produktů, galerie obrázků, výběr variant, vytváření Shopify košíku na straně serveru a přesměrování do Shopify Checkout. Projekt demonstruje vlastní frontendovou architekturu se Shopify jako e-commerce backendem.",
            role: "Full Stack vývojář",
            duration: "2026",
            contribution: [
                "Architektura aplikace",
                "Shopify Storefront API",
                "GraphQL dotazy",
                "Katalog produktů",
                "Dynamické stránky produktů",
                "Galerie obrázků",
                "Výběr variant",
                "Shopify košík",
                "Shopify Checkout",
            ],
            responsibilities: [
                "Vývoj aplikace pomocí Next.js, Reactu a TypeScriptu",
                "Integrace Shopify Storefront API pomocí GraphQL",
                "Implementace dynamického katalogu produktů",
                "Vývoj dynamických stránek detailu produktu",
                "Vytvoření galerií obrázků produktů",
                "Implementace výběru varianty a velikosti produktu",
                "Zobrazení cen a dostupnosti produktů",
                "Implementace vytváření Shopify košíku na straně serveru",
                "Integrace přesměrování do Shopify Checkout",
                "Obsluha neexistujících produktů pomocí stránky not-found",
                "Vývoj responzivního UI pomocí Tailwind CSS",
            ],
            challenges: [
                "Návrh headless e-commerce architektury",
                "Strukturování GraphQL dotazů pro Storefront API",
                "Mapování variant produktu na zvolené možnosti",
                "Vytvoření košíku na serveru a předání uživatele do Shopify Checkout",
            ],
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
                "RelaxMap — це командний full-stack проєкт на Next.js 16 і React 19. Платформа дає змогу користувачам знаходити місця відпочинку по всій Україні, створювати та редагувати власні локації, залишати відгуки, керувати особистими профілями та взаємодіяти з інтерактивною картою. Застосунок поєднує Server-Side Rendering, гідратацію React Query, автентифікацію, захищені маршрути та сучасну архітектуру App Router.",
            role: "Full Stack розробник",
            duration: "2025",
            contribution: [
                "Автентифікація",
                "Авторизація",
                "JWT-автентифікація",
                "Захищені маршрути",
                "Керування сесіями",
                "Оновлення токенів",
                "Middleware автентифікації (proxy.ts)",
                "Інтеграція REST API",
            ],
            responsibilities: [
                "Розробка багаторазових React-компонентів",
                "Реалізація автентифікації та захищених маршрутів",
                "Інтеграція REST API за допомогою Axios",
                "Реалізація Server-Side Rendering із гідратацією React Query",
                "Розробка інтерактивних карт за допомогою Leaflet",
                "Реалізація CRUD-функціоналу для локацій",
                "Створення функцій керування профілем",
                "Побудова адаптивного інтерфейсу за допомогою CSS Modules",
                "Участь в архітектурі проєкту та code review",
            ],
            challenges: [
                "Проєктування масштабованої архітектури App Router",
                "Синхронізація стану сервера та клієнта",
                "Реалізація intercepting routes і модальної навігації",
                "Автентифікація з автоматичним оновленням сесії",
                "Оптимізація продуктивності SSR",
            ],
        },
        "travel-trucks": {
            title: "TravelTrucks",
            shortDescription:
                "Платформа для оренди кемперів із розширеною фільтрацією, детальними сторінками, бронюванням і сучасним завантаженням даних.",
            fullDescription:
                "TravelTrucks — це сучасний вебзастосунок для оренди кемперів. Користувачі можуть переглядати доступні кемпери, фільтрувати результати за кількома критеріями, вивчати детальну інформацію та галереї фотографій, читати відгуки й надсилати запити на бронювання. Застосунок побудовано на Next.js App Router і TanStack Query для ефективного керування станом на сервері.",
            role: "Frontend розробник",
            duration: "2025",
            contribution: [
                "Архітектура застосунку",
                "Каталог кемперів",
                "Розширена фільтрація",
                "Сторінка деталей кемпера",
                "Галерея зображень",
                "Форма бронювання",
                "Інтеграція API",
                "Нескінченна пагінація",
                "Адаптивний дизайн",
            ],
            responsibilities: [
                "Проєктування архітектури проєкту",
                "Інтеграція REST API",
                "Реалізація системи фільтрації",
                "Створення сторінки деталей кемпера",
                "Створення форми бронювання",
                "Реалізація нескінченного завантаження за допомогою TanStack Query",
                "Розробка адаптивного інтерфейсу",
                "Оптимізація продуктивності застосунку",
            ],
            challenges: [
                "Ефективне керування станом сервера за допомогою TanStack Query",
                "Складна логіка фільтрації",
                "Пагінація та кешування даних",
                "Реалізація адаптивного UI",
            ],
        },
        notehub: {
            title: "NoteHub",
            shortDescription:
                "Сучасний застосунок для керування нотатками на Next.js App Router, SSR, TanStack Query і Zustand.",
            fullDescription:
                "NoteHub — це повнофункціональний застосунок для керування нотатками, розроблений на Next.js App Router. Проєкт демонструє сучасні практики розробки на React, зокрема Server-Side Rendering, Client-Side Rendering, динамічну маршрутизацію, гідратацію React Query, керування станом за допомогою Zustand, SEO-оптимізацію та адаптивний інтерфейс.",
            role: "Frontend розробник",
            duration: "2025",
            contribution: [
                "SSR і CSR",
                "App Router",
                "Динамічні маршрути",
                "SEO-метадані",
                "Open Graph",
                "TanStack Query",
                "Гідратація",
                "Zustand Persist",
                "Axios API",
                "Збереження чернеток",
            ],
            responsibilities: [
                "Створення застосунку за допомогою Next.js App Router",
                "Реалізація Server-Side Rendering",
                "Реалізація Client-Side Rendering",
                "Інтеграція REST API за допомогою Axios",
                "Налаштування гідратації React Query",
                "Реалізація динамічної маршрутизації",
                "Додавання SEO-метаданих та Open Graph",
                "Реалізація фільтрації нотаток",
                "Створення сторінки деталей нотатки",
                "Реалізація збереження чернеток за допомогою Zustand",
                "Налаштування збереження в localStorage",
                "Розробка адаптивного UI за допомогою CSS Modules",
            ],
            challenges: [
                "Поєднання SSR і CSR",
                "Гідратація React Query",
                "Динамічна маршрутизація з App Router",
                "SEO-оптимізація",
                "Збереження чернеток за допомогою Zustand",
            ],
        },
        "yoga-bloom": {
            title: "YogaBloom",
            shortDescription:
                "Адаптивний лендинг для йога-студії з тарифними планами, інтерактивними модальними вікнами та плавною навігацією.",
            fullDescription:
                "YogaBloom — це командний проєкт, зосереджений на створенні сучасного адаптивного лендингу для йога-студії. Проєкт містить кілька контентних секцій, плавну навігацію, тарифні плани, інтерактивні модальні вікна та повністю адаптивну верстку відповідно до сучасних найкращих практик HTML5, CSS і JavaScript.",
            role: "Frontend розробник",
            duration: "2025",
            contribution: [
                "Секція тарифів",
                "Картки тарифів",
                "Модальні вікна",
                "Форма в модальному вікні",
                "Обробка підкладки",
                "Валідація форми",
                "Адаптивна верстка",
            ],
            responsibilities: [
                "Розробка секції тарифів",
                "Реалізація карток тарифів",
                "Створення багаторазових модальних вікон",
                "Реалізація логіки відкриття та закриття модальних вікон",
                "Обробка подій підкладки та клавіші Escape",
                "Реалізація адаптивної верстки",
                "Співпраця в команді за допомогою Git і GitHub",
            ],
            challenges: [
                "Створення багаторазових модальних компонентів",
                "Реалізація адаптивної верстки",
                "Підтримка узгодженого UI на різних розмірах екрана",
            ],
        },
        "furniture-store": {
            title: "Меблевий магазин",
            shortDescription:
                "Адаптивний лендинг меблевого магазину з каталогом товарів, інтеграцією API, станами завантаження та інтерактивним досвідом користувача.",
            fullDescription:
                "Furniture Store — це командний проєкт, зосереджений на створенні сучасного адаптивного лендингу для інтернет-магазину меблів. Застосунок інтегрується з REST API для відображення товарів, категорій, відгуків і детальної інформації про продукти. Він містить адаптивну верстку, плавну навігацію, стани завантаження та інтерактивні UI-компоненти.",
            role: "Frontend розробник",
            duration: "2025",
            contribution: [
                "Hero-секція",
                "Адаптивна верстка Hero-секції",
                "Компонент завантажувача",
                "Обробка станів завантаження",
                "Зворотний зв'язок для API-запитів",
                "Адаптивний UI",
            ],
            responsibilities: [
                "Розробка Hero-секції",
                "Реалізація адаптивної верстки",
                "Створення глобального компонента завантажувача",
                "Обробка станів завантаження під час API-запитів",
                "Покращення користувацького досвіду за допомогою візуального зворотного зв'язку",
                "Співпраця з командою розробки за допомогою Git",
            ],
            challenges: [
                "Створення адаптивної верстки",
                "Керування станами завантаження",
                "Інтеграція асинхронних API-запитів",
            ],
        },
        "fashion-ecommerce": {
            title: "Інтернет-магазин модного одягу",
            shortDescription:
                "Headless інтернет-магазин модного одягу на Next.js і Shopify Storefront API з динамічними сторінками товарів, вибором варіантів і Shopify Checkout.",
            fullDescription:
                "Fashion E-Commerce Store (K BRANDROOM) — це особистий headless e-commerce проєкт, створений на Next.js, React, TypeScript і Tailwind CSS. Застосунок використовує Shopify Storefront API через GraphQL для отримання інформації про товари, зображень, цін, варіантів і наявності. Він містить динамічні сторінки товарів, галереї зображень, вибір варіантів, створення Shopify-кошика на стороні сервера та перенаправлення до Shopify Checkout. Проєкт демонструє власну frontend-архітектуру з Shopify як e-commerce бекендом.",
            role: "Full Stack розробник",
            duration: "2026",
            contribution: [
                "Архітектура застосунку",
                "Shopify Storefront API",
                "GraphQL-запити",
                "Каталог товарів",
                "Динамічні сторінки товарів",
                "Галерея зображень",
                "Вибір варіантів",
                "Shopify-кошик",
                "Shopify Checkout",
            ],
            responsibilities: [
                "Розробка застосунку на Next.js, React і TypeScript",
                "Інтеграція Shopify Storefront API за допомогою GraphQL",
                "Реалізація динамічного каталогу товарів",
                "Розробка динамічних сторінок деталей товару",
                "Створення галерей зображень товарів",
                "Реалізація вибору варіанта та розміру товару",
                "Відображення цін і наявності товарів",
                "Реалізація створення Shopify-кошика на стороні сервера",
                "Інтеграція перенаправлення до Shopify Checkout",
                "Обробка неіснуючих товарів за допомогою сторінки not-found",
                "Розробка адаптивного UI за допомогою Tailwind CSS",
            ],
            challenges: [
                "Проєктування headless e-commerce архітектури",
                "Структурування GraphQL-запитів до Storefront API",
                "Зіставлення варіантів товару з обраними опціями",
                "Створення кошика на сервері та перенаправлення користувача до Shopify Checkout",
            ],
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
