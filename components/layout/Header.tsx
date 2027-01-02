"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentProps, MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { navigation } from "@/constants/navigation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Navigation from "./Navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import styles from "./Header.module.css";

export function HomeLink(props: Omit<ComponentProps<typeof Link>, "href" | "onNavigate">) {
    const pathname = usePathname();

    const scrollToTop = () => {
        if (pathname === "/") {
            window.scrollTo({ top: 0 });
        }
    };

    return <Link {...props} href="/" onNavigate={scrollToTop} />;
}

export default function Header() {
    const pathname = usePathname();
    const t = useTranslations();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const background = document.querySelectorAll<HTMLElement>("main, footer");

        document.body.style.overflow = menuOpen ? "hidden" : "";
        document.documentElement.style.scrollPaddingTop = menuOpen ? "0px" : "";
        background.forEach((element) => element.toggleAttribute("inert", menuOpen));

        return () => {
            document.body.style.overflow = "";
            document.documentElement.style.scrollPaddingTop = "";
            background.forEach((element) => element.removeAttribute("inert"));
        };
    }, [menuOpen]);

    useEffect(() => {
        if (!menuOpen) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;

            setMenuOpen(false);
            menuButtonRef.current?.focus();
        };

        const onResize = () => {
            if (menuButtonRef.current?.offsetParent === null) {
                setMenuOpen(false);
            }
        };

        const onPopState = () => setMenuOpen(false);

        document.addEventListener("keydown", onKeyDown);
        window.addEventListener("resize", onResize);
        window.addEventListener("popstate", onPopState);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("resize", onResize);
            window.removeEventListener("popstate", onPopState);
        };
    }, [menuOpen]);

    const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
    };

    return (
        <header className={clsx(styles.header, (scrolled || menuOpen) && styles.scrolled)}>
            <a
                href="#main-content"
                className={styles.skipLink}
                inert={menuOpen}
                onClick={skipToContent}
            >
                {t("common.skipToContent")}
            </a>

            <Container className={styles.bar}>
                <HomeLink className={styles.logo} onClick={() => setMenuOpen(false)}>
                    Serhii<span>Yemets</span>
                </HomeLink>

                <Navigation />

                <div className={styles.actions}>
                    <LanguageSwitcher className={styles.switcher} />

                    <Button
                        as="button"
                        variant="outlined"
                        size="icon"
                        ref={menuButtonRef}
                        type="button"
                        className={styles.menuButton}
                        aria-label={menuOpen ? t("common.closeMenu") : t("common.openMenu")}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </Button>
                </div>
            </Container>

            <div
                id="mobile-menu"
                className={clsx(styles.mobileMenu, menuOpen && styles.mobileMenuOpen)}
                hidden={!menuOpen}
            >
                <nav aria-label={t("common.menuLabel")}>
                    <Container as="ul" className={styles.mobileList}>
                        {navigation.map(({ key, href }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    className={clsx(
                                        styles.mobileLink,
                                        pathname === href && styles.mobileLinkActive
                                    )}
                                    aria-current={pathname === href ? "page" : undefined}
                                >
                                    {t(`navigation.${key}`)}
                                </Link>
                            </li>
                        ))}
                    </Container>
                </nav>

                <LanguageSwitcher className={styles.menuSwitcher} />
            </div>
        </header>
    );
}
