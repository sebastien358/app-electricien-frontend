"use client"

import styles from "./Header.module.scss";

import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {useAuthStore} from "@/stores/auth.store";
import {LogIn} from "lucide-react";
import {useTestimonialAdminStore} from "@/stores/admin/testimonialAdmin.store";
import {useContactAdminStore} from "@/stores/admin/contactAdmin.store";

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

    return (
        <main className={styles['page']}>
            <header className={styles['header']}>
                <span className={styles['logo']}>Fab<svg className={styles['logo__bolt']} viewBox="0 0 24 24"><circle className={styles['logo__ring']} cx="12" cy="12" r="9"/><path className={styles['logo__flash']} d="M13 4L7 13h4l-1 7 7-10h-4z"/></svg>Elec</span>
                <input className={styles['header__toggle']} type="checkbox" id="menu" />
                <label className={styles['header__burger']} htmlFor="menu" aria-label="Menu">
                    <span className={styles['header__burger-line']}></span><span className={styles['header__burger-line']}></span><span className={styles['header__burger-line']}></span>
                </label>
                <div className={styles['header__nav']}>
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
                </div>
            </header>
        </main>
    )
}