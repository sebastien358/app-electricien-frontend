"use client"

import styles from './Footer.module.scss'

import { useAnimationFooter } from "@/shared/animations/useAnimationFooter";
import Ampoule from "@/assets/images/ampoule.jpg";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {

    {/* Animation Footer */}
    const { ctaBrand, ctaTitleRef, ctaTextRef } = useAnimationFooter()

    return (
        <main className={styles['page']}>
            {/* CTA */}
            <section className={styles['cta']} >
                <div className={styles['cta__box']} ref={ctaBrand}>
                    <div className={styles['cta__photo']}>
                        <Image src={Ampoule} alt={'Tableau électrique nouvelle norme'} width={400} height={700} />
                    </div>
                    <div className={styles['cta__content']}>
                        <h2 className={styles['cta__title']} ref={ctaTitleRef}>Un chantier qui a besoin<br />d'un électricien certifié ?</h2>
                        <Link className={styles['cta__phone']} href="tel:0780468148">07 80 46 81 48 <span className={styles['cta__phone-icon']} ref={ctaTextRef}>✆</span></Link>
                    </div>
                    <span className={styles['cta__watermark']}>FabElec</span>
                </div>
            </section>
            {/* FOOTER */}
            <footer className={styles['footer']}>
                <div className={styles['footer__top']}>
                    <div className={styles['footer__brand']} ref={ctaBrand}>
                        <span className={styles['logo']}>Fab<svg className={styles['logo__bolt']} viewBox="0 0 24 24"><circle className={styles['logo__ring']} cx="12" cy="12" r="9"/><path className={styles['logo__flash']} d="M13 4L7 13h4l-1 7 7-10h-4z"/></svg>Elec</span>
                        <p className={styles['footer__text']}>Électricien résidentiels et professionnel à Bernay et en Normandie depuis 2011.</p>
                    </div>
                    <div className={styles['footer__links']}>
                        <div className={styles['footer__col']}>
                            <Link className={styles['footer__link']} href="/">Accueil</Link>
                            <Link className={styles['footer__link']} href="/services">Services</Link>
                            <Link className={styles['footer__link']} href="/contact">Contact</Link>
                        </div>
                        <div className={styles['footer__col']}>
                            <Link className={styles['footer__link']} href="#">Rénovation de tableau</Link>
                            <Link className={styles['footer__link']} href="#">Rénovation électrique</Link>
                            <Link className={styles['footer__link']} href="#">Bornes de recharge</Link>
                            <Link className={styles['footer__link']} href="#">Dépannage d'urgence</Link>
                        </div>
                    </div>
                </div>
                <div className={styles['footer__bottom']}>
                    <div className={styles['footer__socials']}>
                        <Link className={styles['footer__social']} href="https://www.facebook.com">f</Link>
                        <Link className={styles['footer__social']} href="https://x.com">X</Link>
                        <Link className={styles['footer__social']} href="https://www.instagram.com">◎</Link>
                    </div>

                    <div className={styles['footer__reserved']}>
                        <span className={styles['footer__copy']}>© FabElec. Tous droits réservés.</span>
                        <Link href="/legals-notices" className={styles['footer__legal']}>
                            Mentions légales
                        </Link>
                    </div>
                </div>
            </footer>
        </main>
    )
}