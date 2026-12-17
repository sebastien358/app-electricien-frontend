"use client"

import {useCallback, useEffect, useRef} from "react";
import {gsap} from "gsap";

export function useAnimationFooter() {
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
            animFooter()
        })
        return () => ctx.revert()
    }, [animFooter]);

    return { ctaBrand, ctaTitleRef, ctaTextRef }
}

