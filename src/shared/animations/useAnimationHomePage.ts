"use client"

import { gsap } from "gsap";
import {useCallback, useEffect, useRef} from "react";

export function useAnimationHomePage() {
    /* ===== useRef ENTIER - HERO ===== */
    const heroTitleRef = useRef<HTMLDivElement | null>(null);
    const heroTextRef = useRef<HTMLDivElement | null>(null);
    const heroBtnRef = useRef<HTMLAnchorElement | null>(null);
    /* ================================ */

    const animHero = useCallback(() => {
        const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

        const tl = gsap.timeline({ defaults: { ease: "power2.out", delay: 0.3 } });

        tl.from(heroTitleRef.current, {
            y: isMobile ? 8 : 12,
            opacity: 0,
            duration: isMobile ? 0.5 : 0.7,
        })
        .from(heroTextRef.current, {
            y: isMobile ? 6 : 10,
            opacity: 0,
            duration: isMobile ? 0.5 : 0.6,
        }, "-=0.4")
        .from(heroBtnRef.current, {
            opacity: 0,
            duration: 0.5,
        }, "-=0.3");
    }, []);

    /* ===== useRef ENTIER - SERVICES ===== */
    const servicesListRef = useRef<HTMLDivElement | null>(null);
    /* ================================ */

    const animService = useCallback(() => {
        const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

        if (!servicesListRef.current) return

        gsap.from(servicesListRef.current?.children, {
            y: isMobile ? 8 : 12,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
                trigger: servicesListRef.current,
                start: "top 80%"
            }
        });
    }, []);

    /* ===== useRef ENTIER - FEATURES ===== */
    const featureListRef = useRef<HTMLDivElement | null>(null);
    const featureItem1Ref = useRef<HTMLDivElement | null>(null);
    const featureItem2Ref = useRef<HTMLDivElement | null>(null);
    const featureItem3Ref = useRef<HTMLDivElement | null>(null);
    const featureItem4Ref = useRef<HTMLDivElement | null>(null);
    /* ================================ */

    const animFeature = useCallback(() => {
        const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: featureListRef.current,
                start: "top 85%",
            },
            defaults: { ease: 'power2.out' }
        });

        tl.from(featureItem1Ref.current, {
            opacity: 0,
            x: isMobile ? 6 : 10,
            duration: 0.6,
        })
        .from(featureItem2Ref.current, {
            opacity: 0,
            x: isMobile ? 6 : 10,
            duration: 0.6,
        }, '-=0.4')
        .from(featureItem3Ref.current, {
            opacity: 0,
            x: isMobile ? 6 : 10,
            duration: 0.6,
        }, '-=0.4')
        .from(featureItem4Ref.current, {
            opacity: 0,
            x: isMobile ? 6 : 10,
            duration: 0.6,
        }, '-=0.4');
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            animHero();
            animService()
            animFeature()
        });
        return () => ctx.revert();
    }, [animHero, animService, animFeature]);

    return {
        heroTitleRef,
        heroTextRef,
        heroBtnRef,
        servicesListRef,
        featureListRef,
        featureItem1Ref,
        featureItem2Ref,
        featureItem3Ref,
        featureItem4Ref
    }
}