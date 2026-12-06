import "./globals.scss";

import styles from './Layout.module.scss';

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import React from "react";

export default function RootLayout({children}: {children: React.ReactNode}) {
    return (
        <html lang="fr">
            <body className={styles['layout']}>
                <div className={styles['layout__header']}>
                    <Header />
                </div>
                <main className={styles['layout__main']}>
                    {children}
                </main>
                <div className={styles['layout__footer']}>
                    <Footer />
                </div>
            </body>
        </html>
    );
}
