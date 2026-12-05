"use client"

import styles from './Footer.module.scss'

export default function Footer() {
    return (
        <main className={styles['page']}>
            <footer className={styles['footer']}>
                <div className={styles['footer__top']}>
                    <div className={styles['footer__brand']}>
                        <span className={styles['logo']}>V<svg className={styles['logo__bolt']} viewBox="0 0 24 24"><circle className={styles['logo__ring']} cx="12" cy="12" r="9"/><path className={styles['logo__flash']} d="M13 4L7 13h4l-1 7 7-10h-4z"/></svg>ltix</span>
                        <p className={styles['footer__text']}>Licensed residential and commercial electricians serving the Portland metro since 2009.</p>
                    </div>
                    <div className={styles['footer__links']}>
                        <div className={styles['footer__col']}>
                            <a className={styles['footer__link']} href="#">About</a>
                            <a className={styles['footer__link']} href="#">Services</a>
                            <a className={styles['footer__link']} href="#">Faq's</a>
                            <a className={styles['footer__link']} href="#">Contact</a>
                        </div>
                        <div className={styles['footer__col']}>
                            <a className={styles['footer__link']} href="#">Panel upgrades</a>
                            <a className={styles['footer__link']} href="#">Rewiring</a>
                            <a className={styles['footer__link']} href="#">EV chargers</a>
                            <a className={styles['footer__link']} href="#">Emergency repairs</a>
                        </div>
                    </div>
                </div>
                <div className={styles['footer__bottom']}>
                    <div className={styles['footer__socials']}>
                        <a className={styles['footer__social']} href="#">f</a>
                        <a className={styles['footer__social']} href="#">X</a>
                        <a className={styles['footer__social']} href="#">◎</a>
                    </div>
                    <span className={styles['footer__copy']}>Copyright @PenoLab. All rights reserved.</span>
                </div>
            </footer>
        </main>

    )
}