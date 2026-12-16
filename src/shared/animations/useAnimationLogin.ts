"use client"

import { useCallback, useEffect, useRef } from "react"
import { gsap } from "gsap"

export function useAnimationLogin() {
    const formRef = useRef<HTMLDivElement | null>(null)
    const visualRef = useRef<HTMLDivElement | null>(null)

    const animLogin = useCallback(() => {
        const form = formRef.current
        const visual = visualRef.current

        if (!form || !visual) return

        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

        gsap.from(form, {
            opacity: 0,
            x: isMobile ? -8 : -15,
            duration: 0.5,
            ease: 'power2.inOut'
        })

        gsap.from(visual, {
            opacity: 0,
            x: isMobile ? 8 : 15,
            duration: 0.5,
            ease: 'power2.inOut'
        })
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
            animLogin()
        })
        return () => ctx.revert()
    }, [animLogin])

    return { formRef, visualRef }
}