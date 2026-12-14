"use client"

import styles from "./ResetPassword.module.scss";

import {zodResolver} from "@hookform/resolvers/zod";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {ForgotFormData, ResetFormData, useAuthStore} from "@/stores/auth.store";
import Link from "next/link";
import {useRouter, useSearchParams} from "next/navigation";

const DELAY_TIME = 2000

export default function ResetPassword() {

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState<string | null>(null)
    const [sent, setSent] = useState(false);

    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    const { resetForgot, resetPassword, resetError, errorMessage, successMessage } = useAuthStore()

    const router = useRouter()

    {/* Forgot Password */}

    const forgotSchema = z.object({
        email: z.email({ message: 'Veuillez renseigner un email valide' }),
    })

    const { register: registerForgot, reset, handleSubmit: handleSubmitForgot } = useForm({
        resolver: zodResolver(forgotSchema)
    })

    const onsubmitForgot = async (data: ForgotFormData) => {
        try {
            await resetForgot(data)
            setSent(true)
            handleSuccessForgot()
            reset()
        } catch (err: any) {
            handleErrorForgot()
        }
    }

    const handleSuccessForgot = () => {
        setTimeout(() => {
            router.push('/')
        }, 5000)
    }

    const handleErrorForgot = () => {
        setTimeout(() => {
            resetError()
        }, DELAY_TIME)
    }

    {/* Reset Password */}

    const resetSchema = z.object({
            password: z
                .string({ message: "Veuillez renseigner un mot de passe" })
                .min(12, "12 caractères minimum")
                .regex(/[A-Z]/, "1 majuscule requise")
                .regex(/[0-9]/, "1 chiffre requis")
                .regex(/[^A-Za-z0-9]/, "1 caractère spécial requis")
                .max(50, {message: '50 caractères maximum'}),
            confirm: z.string({ message: "Veuillez confirmer le mot de passe" }),
        })
        .refine((data) => data.password === data.confirm, {
            message: "Les mots de passe ne correspondent pas",
            path: ["confirm"],
        });

    const { register: registerReset, handleSubmit: handleSubmitReset, formState: { errors } } = useForm({
        resolver: zodResolver(resetSchema)
    })

    const onSubmitReset = async (data: ResetFormData) => {
        try {
            if (!token) return
            await resetPassword(data, token)
            handleSuccessReset()
        } catch (err: any) {
            handleErrorReset()
        }
    }

    const handleSuccessReset = () => {
        setTimeout(() => {
            router.push('/login')
            reset()
        }, DELAY_TIME)
    }

    const handleErrorReset = () => {
        setTimeout(() => {
            resetError()
        }, DELAY_TIME)
    }

    return (
        <main className={styles["admin-reset"]}>
            <div className={styles["admin-reset__wrap"]}>

                <div className={styles["admin-reset__brand"]}>
                  <span className={styles["admin-reset__logo"]}>
                    Fab<span className={styles["admin-reset__bolt"]}>⚡</span>Elec
                  </span>
                    <span className={styles["admin-reset__admin"]}>— Admin</span>
                </div>

                <span className={styles["admin-reset__badge"]}>🔒 ESPACE SÉCURISÉ</span>

                <div className={styles["admin-reset__tabs"]}>
                    <button
                        type="button"
                        className={styles["admin-reset__tab"] + (!token ? " " + styles["admin-reset__tab--active"] : "")}
                    >
                        <span className={styles["admin-reset__tab-num"]}>1</span> Demander le lien
                    </button>
                    <button
                        type="button"
                        className={styles["admin-reset__tab"] + (token ? " " + styles["admin-reset__tab--active"] : "")}
                    >
                        <span className={styles["admin-reset__tab-num"]}>2</span> Nouveau mot de passe
                    </button>
                </div>

                <section className={styles["admin-reset__card"]}>
                    <div className={styles["admin-reset__icon"]}>🔒</div>
                    <h1 className={styles["admin-reset__title"]}>Mot de passe oublié ?</h1>
                    <p className={styles["admin-reset__subtitle"]}>Réservé à l'équipe FabElec.</p>

                    {!token ? (
                        sent ? (
                            <div className={styles["admin-reset__success"]}>
                                ✅ Lien envoyé à <strong>{email}</strong>
                                <span>Vérifiez votre boîte mail (et vos spams).</span>
                            </div>
                        ) : (
                            <form className={styles["admin-reset__form"]} onSubmit={handleSubmitForgot(onsubmitForgot)}>
                                <label className={styles["admin-reset__label"]}>
                                    E-mail professionnel <span>*</span>
                                </label>
                                <input
                                    {...registerForgot('email')}
                                    className={styles["admin-reset__input"]}
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email ?? ""}
                                    type="email"
                                    placeholder="admin@fabelec.fr"
                                    required
                                />

                                <div className={styles['admin-reset__message']}>
                                    <p className={styles['admin-reset__error']}>{errorMessage}</p>
                                </div>

                                <button className={styles["admin-reset__button"]} type="submit">
                                    Envoyer le lien de réinitialisation →
                                </button>
                                <p className={styles["admin-reset__hint"]}>Lien valable 30 min, usage unique.</p>
                            </form>
                        )
                    ) : (
                        <form className={styles["admin-reset__form"]} onSubmit={handleSubmitReset(onSubmitReset)}>
                            <label className={styles["admin-reset__label"]}>
                                Nouveau mot de passe <span>*</span>
                            </label>
                            <div className={styles["admin-reset__password-wrap"]}>
                                <input
                                    {...registerReset('password')}
                                    className={styles["admin-reset__input"]}
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className={styles["admin-reset__eye"]}
                                >
                                    👁️
                                </button>
                            </div>

                            <label className={styles["admin-reset__label"]}>
                                Confirmer le mot de passe <span>*</span>
                            </label>

                            <input
                                {...registerReset('confirm')}
                                className={styles["admin-reset__input"]}
                                type="password"
                                placeholder="••••••••••••"
                                required
                            />

                            {errors && (<p className={styles["admin-reset__error"]}>{errors.password?.message}</p>)}

                            <div className={styles["admin-reset__message"]}>
                                {errorMessage && (<p className={styles["admin-reset__message--error"]}>{errorMessage}</p>)}
                                {successMessage && (<p className={styles["admin-reset__message--success"]}>{successMessage}</p>)}
                            </div>

                            <button className={styles["admin-reset__button"]} type="submit">
                                Enregistrer mon nouveau mot de passe
                            </button>
                        </form>
                    )}

                    <div className={styles["admin-reset__footer"]}>
                        <Link href="/login" className={styles["admin-reset__back"]}>
                            ← Retour à la connexion
                        </Link>
                    </div>
                </section>

                <p className={styles["admin-reset__help"]}>Problème d'accès ? Contactez le super-admin.</p>
            </div>
        </main>
    );
}