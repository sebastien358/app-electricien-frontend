"use client"

import {useCallback, useEffect, useRef} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useAnimationService() {
    const pageRef = useRef<HTMLDivElement | null>(null)
    const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
    const urgentRef = useRef<HTMLDivElement | null>(null)

    const processTitle = useRef<HTMLDivElement | null>(null)

    const animService = useCallback(() => {

        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 769

        const page = pageRef.current
        if (!page) return

        const images = imgRefs.current.filter(Boolean)
        if (!images || images.length === 0) return

        const urgent = urgentRef.current
        if (!urgent) return;

        const title = processTitle.current
        if (!title) return;

        const tlImages = gsap.timeline({
            defaults: { ease: 'power2.inOut' },
            scrollTrigger: { trigger: images, start: 'top: 80%' }
        })

        tlImages.from(images, {
            opacity: 0,
            duration: isMobile ? 0.8 :  1,
            stagger: isMobile ? 0.2 : 0.25,
        })

        const tlUrgent = gsap.timeline({
            defaults: { ease: 'power2.inOut' },
            scrollTrigger: { trigger: urgent, start: 'top: 80%' }
        })

        tlUrgent.from(title, {
            opacity: 0,
            x: isMobile ? -10 : -20,
            duration: isMobile ? 0.4 : 0.6
        })
        .from(urgent, {
            opacity: 0,
            rotateX: 100,
            duration: 0.8,
        })
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
            animService()
        })
        return () => ctx.revert()
    }, [animService]);

    return { pageRef, imgRefs, urgentRef, processTitle }
}