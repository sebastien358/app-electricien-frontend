"use client";

import styles from './Login.module.scss';

import {LoginFormData, useAuthStore} from "@/stores/auth.store";
import { useRouter } from "next/navigation";
import {useState} from 'react';
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import Link from 'next/link';
import {z} from "zod"

import { useAnimationLogin } from "@/shared/animations/useAnimationLogin";

const DELAY_TIMEOUT = 2000

const schema = z.object({
    email: z
        .string().email({ message: 'Email invalide' }),
    password: z
        .string({ message: 'Mot de passe requis' })
        .min(6, { message: 'Le mot de passe doit faire au moins 6 caractères' })
        .max(50, { message: 'Le mot de passe doit faire au maximum 50 caractères' })
});

export default function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const { register, handleSubmit, reset, formState: { isSubmitted } } = useForm({
        resolver: zodResolver(schema)
    })

    const { userExisting, login, resetSuccess, successMessage, errorMessage } = useAuthStore()

    {/* Gestion Form */}

    const onSubmit = async (data: LoginFormData) => {
        try {
            await userExisting(data)
            await login(data)
            handleSuccess()
        } catch (err: any) {
            handleError()
        }
    }

    const router = useRouter()

    const handleSuccess = () => {
        setTimeout(() => {
            resetSuccess()
            router.push('/')
            reset()
        }, DELAY_TIMEOUT)
    }

    const handleError = () => {
        setTimeout(() => {
            reset(undefined, { keepValues: true })
        }, DELAY_TIMEOUT)
    }

    {/* Animation GSAP */}

    const { formRef, visualRef } = useAnimationLogin()

    return (
        <main className={styles['page']}>
            <section className={styles['login']}>
                <div className={styles['login__grid']}>
                    <div className={styles['login__card']} ref={formRef}>
                        <h1 className={styles['login__title']}>Espace artisan.</h1>
                        <p className={styles['login__text']}>Accès réservé. Connectez-vous pour gérer les demandes de devis reçues sur le site.</p>

                        <form className={styles['login__form']} onSubmit={handleSubmit(onSubmit)}>
                            {errorMessage && (<p className={styles['login__error']} role="alert">{errorMessage}</p>)}
                            {successMessage && (<p className={styles['login__success']} role="alert">{successMessage}</p>)}

                            <div className={styles['login__field']}>
                                <label className={styles['login__label']} htmlFor="email">E-mail</label>
                                <input {...register('email')} className={styles['login__input']} id="email" name="email" type="email" placeholder="vous@exemple.fr" required />
                            </div>

                            <div className={styles['login__field']}>
                                <label className={styles['login__label']} htmlFor="password">Mot de passe</label>
                                <div className={styles['login__password']}>
                                    <input
                                        {...register('password')}
                                        className={styles['login__input']}
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        minLength={6}
                                        maxLength={50}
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
                                <Link className={styles['login__link']} href="/reset-password">Mot de passe oublié ?</Link>
                            </div>

                            <button className={styles['login__submit']} type="submit" disabled={isSubmitted}>
                                {isSubmitted ? 'Chargement…' : 'Se connecter'}
                                <span className={styles['login__submit-icon']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
                            </button>
                        </form>
                    </div>

                    <aside className={styles['login__visual']} ref={visualRef}>
                        <div className={styles['login__badge']}>
                            <span className={styles['login__badge-icon']}>
                              <svg className={styles['login__badge-svg']} viewBox="0 0 24 24">
                                <rect x="5" y="11" width="14" height="10" rx="2" />
                                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                              </svg>
                            </span>
                            <span className={styles['login__badge-label']}>Accès réservé</span>
                        </div>

                        <div className={styles['login__info']}>
                            <h3>Votre tableau de bord</h3>
                            <p>Demandes de devis, et suivi de votre activité, au même endroit.</p>

                            <ul>
                                <li>
                                    <strong>Demandes de devis</strong>
                                    <span>Retrouvez toutes les demandes reçues sur le site.</span>
                                </li>
                                <li>
                                    <strong>Messages reçus</strong>
                                    <span>Échangez avec vos clients sans chercher vos mails.</span>
                                </li>
                                <li>
                                    <strong>Suivi d'activité</strong>
                                    <span>En attente, accepté, terminé, en un coup d'œil.</span>
                                </li>
                            </ul>
                        </div>

                        <div className={styles['login__caption']}>
                            <p className={styles['login__caption-text']}>© 2026 FabElec - Accès réservé à l'équipe</p>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}
