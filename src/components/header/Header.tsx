"use client"

import styles from "./Header.module.scss";

import {useTestimonialAdminStore} from "@/stores/admin/testimonialAdmin.store"
import {useContactAdminStore} from "@/stores/admin/contactAdmin.store"
import {ChangeEvent, useCallback, useEffect, useRef, useState} from "react"
import {usePathname, useRouter} from "next/navigation"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {useAuthStore} from "@/stores/auth.store"
import { Menu, X } from "lucide-react"
import {LogIn} from "lucide-react"
import Link from "next/link"
import { gsap } from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {

    const pathname = usePathname()
    const router = useRouter()

    {/* Store Auth */}

    const { logout, token } = useAuthStore()

    {/* Disconnected */}

    const handleLogout = () => {
        logout()
        router.push('/')
    }

    {/* Store Testimonial Admin : Affichage du nbr témoignage non vu */}

    const { countNotSeen } = useTestimonialAdminStore()

    {/* Store Contact Admin : Affichagedu du nbr message non vu */}

    const { countNotSeenMsg } = useContactAdminStore()

    const headerRef = useRef<HTMLDivElement | null>(null);

    const animationHeader = useCallback(() => {
        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768
        gsap.from(headerRef.current, {
            opacity: 0,
            y: isMobile ? 0 : -15,
            duration: isMobile ? 0 : 0.4,
            ease: "power2.out"
        })
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
          animationHeader()
        });
        return () => ctx.revert();
    }, [animationHeader]);


    const [open, setOpen] = useState<boolean>(true)
    const menuRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const media = window.matchMedia('(max-width: 900px)')

        const menuMobile = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }

        const handleChange = () => {
            document.removeEventListener('click', menuMobile)

            if (open && media.matches) {
                document.addEventListener('click', menuMobile)
            }
        }

        handleChange()
        media.addEventListener('change', handleChange)

        return () => {
            document.removeEventListener('click', menuMobile)
            media.removeEventListener('change', handleChange)
        }
    }, [open])

    const closeMenu = () => {
        setOpen(false)
    }

    return (
        <main className={styles['page']}>
            <header className={styles['header']} ref={headerRef}>
                <span className={styles['logo']}>Fab<svg className={styles['logo__bolt']} viewBox="0 0 24 24"><circle className={styles['logo__ring']} cx="12" cy="12" r="9"/><path className={styles['logo__flash']} d="M13 4L7 13h4l-1 7 7-10h-4z"/></svg>Elec</span>

                <button
                    className={styles['header__burger']}
                    onClick={() => open ? closeMenu() : setOpen(true)}
                    aria-label="Menu"
                >
                    {open ? <X strokeWidth={2.5} className={styles['logo']} /> : <Menu strokeWidth={2.5} className={styles['logo']} />}
                </button>

                {open && (
                    <section className={`${styles['header__nav']} ${open ? styles['header__nav--open'] : ''}`} ref={menuRef}>
                        <Link className={`${styles['header__link']} ${pathname === '/' ? styles['header__link--active'] : ''}`} href="/">Accueil</Link>
                        <Link className={`${styles['header__link']} ${pathname === '/services' ? styles['header__link--active'] : ''}`}  href="/services">Services</Link>
                        <Link className={`${styles['header__link']} ${pathname === '/contact' ? styles['header__link--active'] : ''}`} href="/contact">Contact</Link>

                        {token ? (
                            <>
                                <div className={styles['header-admin']}>
                                    <LogIn className={styles['logo-login']} strokeWidth={3} size={17} />
                                    <div className={styles['header-admin__menu']}>
                                        <Link className={`${styles['header-admin__link']}`} href="/admin/contacts">
                                            <span>Messages</span>
                                            {countNotSeenMsg > 0 && (
                                                <span className={styles['header-admin__badge']}>
                                          {countNotSeenMsg}
                                        </span>
                                            )}
                                        </Link>

                                        <Link className={`${styles['header-admin__link']}`} href="/admin/testimonials">
                                            <span>Témoignages</span>
                                            {countNotSeen > 0 && (
                                                <span className={styles['header-admin__badge']}>
                                          {countNotSeen}
                                        </span>
                                            )}
                                        </Link>
                                        <Link className={`${styles['header-admin__link']}`} href="/admin/account">Mon compte</Link>
                                        <Link className={`${styles['header-admin__link--logout']}`} href="#" onClick={handleLogout}>Déconnexion</Link>
                                    </div>
                                </div>

                                <div className={styles['header-tablet']}>
                                    <Link className={`${styles['header-tablet__link']}`} href="/admin/contacts">
                                        <span>Messages</span>
                                        {countNotSeenMsg > 0 && (
                                            <span className={styles['header-tablet__badge']}>
                                      {countNotSeenMsg}
                                    </span>
                                        )}
                                    </Link>

                                    <Link className={`${styles['header-tablet__link']}`} href="/admin/testimonials">
                                        <span>Témoignages</span>
                                        {countNotSeen > 0 && (
                                            <span className={styles['header-tablet__badge']}>
                                      {countNotSeen}
                                    </span>
                                        )}
                                    </Link>
                                    <Link className={`${styles['header-tablet__link']}`} href="/admin/account">Mon compte</Link>
                                    <Link className={`${styles['header-tablet__link--logout']}`} href="#" onClick={handleLogout}>Déconnexion</Link>
                                </div>
                            </>
                        ) : (
                            <Link className={`${styles['header__link']} ${pathname === '/login' ? styles['header__link--active'] : ''}`} href="/login">Connexion</Link>
                        )}

                        <Link className={`${styles['btn']} ${styles['btn--dark']}`} href="/contact">Demander un devis</Link>
                    </section>
                )}
            </header>
        </main>
    )
}