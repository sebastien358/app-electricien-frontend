"use client";

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import styles from './Login.module.scss';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
    };

    return (
        <main className={styles['page']}>
            <section className={styles['login']}>
                <div className={styles['login__grid']}>
                    <div className={styles['login__card']}>
                        <h1 className={styles['login__title']}>Espace artisan.</h1>
                        <p className={styles['login__text']}>Accès réservé. Connectez-vous pour gérer les demandes de devis reçues sur le site.</p>

                        <form className={styles['login__form']} onSubmit={handleSubmit} noValidate={false}>
                            {error && (
                                <p className={styles['login__error']} role="alert">{error}</p>
                            )}

                            <div className={styles['login__field']}>
                                <label className={styles['login__label']} htmlFor="email">E-mail</label>
                                <input className={styles['login__input']} id="email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.fr" required />
                            </div>

                            <div className={styles['login__field']}>
                                <label className={styles['login__label']} htmlFor="password">Mot de passe</label>
                                <div className={styles['login__password']}>
                                    <input
                                        className={styles['login__input']}
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        className={styles['login__eye']}
                                        type="button"
                                        aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                                        aria-pressed={showPassword}
                                        onClick={() => setShowPassword((v) => !v)}
                                    >
                                        <svg className={styles['login__eye-svg']} viewBox="0 0 24 24">
                                            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                                            <circle cx="12" cy="12" r="3" />
                                            {showPassword && <path d="M4 4l16 16" />}
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className={styles['login__options']}>
                                <label className={styles['login__remember']} htmlFor="remember">
                                    <input className={styles['login__check']} id="remember" name="remember" type="checkbox" />
                                    <span className={styles['login__remember-text']}>Se souvenir de moi</span>
                                </label>
                                <Link className={styles['login__link']} href="/mot-de-passe-oublie">Mot de passe oublié ?</Link>
                            </div>

                            <button className={styles['login__submit']} type="submit">
                                Se connecter
                                <span className={styles['login__submit-icon']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
                            </button>
                        </form>
                    </div>

                    <aside className={styles['login__visual']}>
                        <div className={styles['login__badge']}>
                        <span className={styles['login__badge-icon']}>
                          <svg className={styles['login__badge-svg']} viewBox="0 0 24 24">
                            <rect x="5" y="11" width="14" height="10" rx="2" />
                            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                          </svg>
                        </span>
                            <span className={styles['login__badge-label']}>Accès réservé</span>
                        </div>
                        <div className={styles['login__caption']}>
                            <h2 className={styles['login__caption-title']}>Votre tableau de bord</h2>
                            <p className={styles['login__caption-text']}>Demandes de devis, messages reçus et suivi de votre activité, au même endroit.</p>
                        </div>
                    </aside>
                </div>
            </section>
        </main>

    );
}
