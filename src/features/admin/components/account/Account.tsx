"use client"

import styles from "./Account.module.scss";

import {zodResolver} from "@hookform/resolvers/zod";
import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form";
import {useEffect, useState} from "react";
import {z} from "zod";
import {useAccountAdminStore} from "@/stores/admin/userAccountAdmin.store";
import {useAuthStore} from "@/stores/auth.store";

const DELAY_TIME = 2000

export default function Account() {

    {/* Store Account */}

    const { accountMe, accountUpdate, resetError, resetSuccess, user, errorMessage, successMessage } = useAccountAdminStore()

    useEffect(() => {
        accountMe()
    }, [accountMe]);

    {/* Store Auth */}

    const { logout } = useAuthStore()

    const router = useRouter()

    const [showPassword, setShowPassword] = useState(false);

    {/* Reset Password */}

    const resetSchema = z.object({
        email: z
            .string()
            .email({ message: 'Veuillez renseigner une adresse email' }),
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

    const { register, handleSubmit, reset, formState: { errors, isSubmitted } } = useForm({
        resolver: zodResolver(resetSchema),
        defaultValues: {
            email: ""
        }
    })

    useEffect(() => {
        if (!user) return
        reset({ email: user.email })
    }, [user]);

    const onSubmit = async (data: any) => {
        try {
            await accountUpdate(data)
            handleSuccess()
        } catch (err: any) {
            handleError()
        }
    }

    const handleSuccess = () => {
        setTimeout(() => {
            resetSuccess()
            router.push('/login')
            logout()
        }, DELAY_TIME)
    }

    const handleError = () => {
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

                <section className={styles["admin-reset__card"]}>
                    <div className={styles["admin-reset__icon"]}>🔒</div>
                    <h1 className={styles["admin-reset__title"]}>Nouveau mot de passe</h1>
                    <p className={styles["admin-reset__subtitle"]}>Réservé à l'équipe FabElec.</p>

                    <form className={styles["admin-reset__form"]} onSubmit={handleSubmit(onSubmit)}>

                        <div className={styles['admin-reset__field']}>
                            <label className={styles["admin-reset__label"]}>Email <span>*</span></label>
                            <input
                                {...register('email')}
                                className={styles["admin-reset__input"]}
                                type="text"
                                disabled={true}
                                required
                            />
                        </div>

                        <div className={styles['admin-reset__field']}>
                            <label className={styles["admin-reset__label"]}>Nouveau mot de passe <span>*</span></label>
                            <div className={styles["admin-reset__password-wrap"]}>
                                <input
                                    {...register('password')}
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
                            {errors && (<p className={styles["admin-reset__error"]}>{errors.password?.message}</p>)}
                        </div>

                        <div className={styles['admin-reset__field']}>
                            <label className={styles["admin-reset__label"]}>Confirmer le mot de passe <span>*</span></label>
                            <input
                                {...register('confirm')}
                                className={styles["admin-reset__input"]}
                                type="password"
                                placeholder="••••••••••••"
                                required
                            />
                            {errors && (<p className={styles["admin-reset__error"]}>{errors.confirm?.message}</p>)}
                        </div>

                        <div className={styles["admin-reset__message"]}>
                            {errorMessage && (<p className={styles["admin-reset__message--error"]}>{errorMessage}</p>)}
                            {successMessage && (<p className={styles["admin-reset__message--success"]}>{successMessage}</p>)}
                        </div>

                        <button className={styles["admin-reset__button"]} type="submit" disabled={isSubmitted}>
                            {isSubmitted ? 'Chargement…' : 'Enregistrer mon nouveau mot de passe'}
                        </button>
                    </form>

                    <div className={styles["admin-reset__footer"]}>
                        <p className={styles["admin-reset__hint"]}>
                            Déconnexion puis retour à la connexion.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}