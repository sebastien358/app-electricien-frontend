"use client"

import {useCallback, useEffect, useRef} from "react";
import { gsap } from "gsap";

export function useAnimationContact() {
    const sectionRef = useRef<HTMLElement | null>(null)
    const titleRef = useRef<HTMLDivElement | null>(null)
    const formRef = useRef<HTMLDivElement | null>(null)
    const info1 = useRef<HTMLDivElement | null>(null)
    const info2 = useRef<HTMLDivElement | null>(null)
    const info3 = useRef<HTMLDivElement | null>(null)
    const info4 = useRef<HTMLDivElement | null>(null)
    const urgentRef = useRef<HTMLDivElement | null>(null)

    const animContact = useCallback(() => {
        const title = titleRef.current
        const form = formRef.current

        const inf1 = info1.current
        const inf2 = info2.current
        const inf3 = info3.current
        const inf4 = info4.current

        const urgent = urgentRef.current

        if (!title || !form) return

        const infos = [inf1, inf2, inf3, inf4].filter(Boolean)

        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

        const tl = gsap.timeline({
            defaults: { ease: 'power2.out' }
        })

        tl.from(title, {
            opacity: 0,
            y: isMobile ? 8 : 15,
            duration: isMobile ? 0.35 : 0.5
        })
        .from(form, {
            opacity: 0,
            y: isMobile ? 10 : 15,
            duration: isMobile ? 0.4 : 0.6
        }, '-=0.15')
        .from(infos, {
            opacity: 0,
            y: isMobile ? 6 : 10,
            duration: isMobile ? 0.35 : 0.5,
            stagger: isMobile ? 0.06 : 0.1
        }, '-=0.2')
        .from(urgent, {
            opacity: 0,
            y: isMobile ? 4 : 6,
            duration: isMobile ? 0.35 : 0.5
        }, '-=0.2')
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
            animContact()
        })
        return () => ctx.revert()
    }, [animContact]);

    return {
        sectionRef,
        titleRef,
        formRef,
        info1,
        info2,
        info3,
        info4,
        urgentRef
    }
}

