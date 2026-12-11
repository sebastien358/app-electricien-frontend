"use client"

import styles from './layout.module.scss'

import React, {useEffect} from "react";
import {useAuthStore} from "@/stores/auth.store";
import {useRouter} from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {

    const { token, hasHydrated } = useAuthStore()
    const router = useRouter()

    useEffect(() => {
        if (!hasHydrated) return;

        if (!token) {
            router.replace('/login')
            return
        }
    }, [hasHydrated, token, router])

    if (!token) return null
    if (!hasHydrated) return null

    return (
        <main className={styles['layout']}>
            {children}
        </main>
    )
}