"use client"

import styles from './Footer.module.scss'

import Ampoule from "@/assets/images/ampoule.jpg";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import {useCallback, useEffect, useRef} from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {

    const ctaBrand = useRef<HTMLDivElement | null>(null);
    const ctaTitleRef = useRef<HTMLHeadingElement | null>(null);
    const ctaTextRef = useRef<HTMLParagraphElement | null>(null);

    const animFooter = useCallback(() => {

        const isMobile = typeof window !== "undefined" && window.innerWidth <= 769

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ctaBrand.current,
                start: "top 90%",
                once: true
            },
            defaults: { ease: "power2.out" }
        });

        tl.fromTo(ctaTitleRef.current,
            { x: isMobile ? - 10 : -20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6 }
        )
        .fromTo(ctaTextRef.current,
            { x: isMobile ? - 10 : -20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6 },
            "-=0.4"
        );
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            animFooter();
        });
        return () => ctx.revert();
    }, [animFooter]);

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
                        <p className={styles['footer__text']}>Électricien résidentiels et professionnel à Bernay et en Normandie depuis 2009.</p>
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
                        <Link className={styles['footer__social']} href="#">f</Link>
                        <Link className={styles['footer__social']} href="#">X</Link>
                        <Link className={styles['footer__social']} href="#">◎</Link>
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