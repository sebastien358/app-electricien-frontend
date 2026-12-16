"use client"

import {useCallback, useEffect, useRef} from "react";
import {gsap} from "gsap";

export function useAnimationResetPassword() {
    const formRef = useRef<HTMLDivElement | null>(null)

    const animResetPassword = useCallback(() => {
        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 769

        const form = formRef.current
        if (!form) return

        gsap.from(form, {
            opacity: 0,
            y: isMobile ? 5 : 10,
            duration: 0.5,
            ease: 'power2.inOut'
        })
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
            animResetPassword()
        })
        return () => ctx.revert()
    }, [animResetPassword]);

    return { formRef }
}