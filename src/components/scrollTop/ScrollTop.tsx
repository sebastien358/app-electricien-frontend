"use client"

import styles from "./ScrollTop.module.scss";

import {useScrollTop} from "@/shared/scrollTop/useScrollTop";
import {ArrowUp} from "lucide-react";
import React from "react";

export default function ScrollTop() {
    const { show, scrollTop } = useScrollTop()
    if (show) {
        return (
            <div className={styles['scroll-top-wrapper']}>
                <div className={styles['scroll-top-container']}>
                    <button
                        onClick={() => scrollTop()}
                        aria-label="Retour en haut"
                        className={`${styles['scroll-top']} ${show ? styles['scroll-top--visible'] : ''}`}
                    >
                        <ArrowUp size={20} />
                    </button>
                </div>
            </div>
        )
    }
}