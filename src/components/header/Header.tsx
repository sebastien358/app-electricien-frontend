import styles from "./Header.module.scss";
import Link from "next/link";


export default function Header() {
    return (
        <main className={styles['page']}>
            <header className={styles['header']}>
                <span className={styles['logo']}>Fab<svg className={styles['logo__bolt']} viewBox="0 0 24 24"><circle className={styles['logo__ring']} cx="12" cy="12" r="9"/><path className={styles['logo__flash']} d="M13 4L7 13h4l-1 7 7-10h-4z"/></svg>Elec</span>
                <input className={styles['header__toggle']} type="checkbox" id="menu" />
                <label className={styles['header__burger']} htmlFor="menu" aria-label="Menu">
                    <span className={styles['header__burger-line']}></span><span className={styles['header__burger-line']}></span><span className={styles['header__burger-line']}></span>
                </label>
                <nav className={styles['header__nav']}>
                    <Link className={styles['header__link']} href="/">Accueil</Link>
                    <Link className={styles['header__link']} href="/services">Services</Link>
                    <Link className={styles['header__link']} href="/contact">Contact</Link>
                    <Link className={`${styles['btn']} ${styles['btn--dark']}`} href="/devis">Demander un devis</Link>
                </nav>
            </header>
        </main>
    )
}