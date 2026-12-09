 'use client';

 import styles from './TestimonialModal.module.scss';

 import {TestimonialFormData, useTestimonialStore} from "@/stores/testimonial.store";
 import {ChangeEvent, useState} from 'react';
 import {useForm} from "react-hook-form";
 import {zodResolver} from "@hookform/resolvers/zod";
 import { z } from "zod";

 const DELAY_TIMEOUT = 2000

 const testimonialSchema = z.object({
     rating: z
         .coerce.number({ message: 'Une note est requise' }),
     name: z
         .string({ message: 'Votre nom est requis' }).trim()
         .min(3, { message: 'Votre nom doit faire au moins 3 caractères' })
         .max(50, { message: 'Votre nom doit faire au maximum 50 caractères' }),
     workType: z
         .string({ message: 'Le type de chantier est requis' }).trim()
         .min(3, { message: 'Précisez le type de chantier, ex : tableau électrique' })
         .max(40, { message: 'Le type de chantier doit faire au maximum 40 caractères' }),
     picture: z
         .instanceof(File)
         .optional(),
     testimonial: z
         .string({ message: 'Votre témoignage est requis' }).trim()
         .min(30, { message: 'Votre témoignage doit faire au moins 30 caractères' })
         .max(220, { message: 'Votre témoignage doit faire au maximum 220 caractères' }),
 });


type ModalProps = { open: boolean; onClose: () => void }

export default function TestimonialModal({ open, onClose }: ModalProps) {

    const { testimonialAdd, resetSuccess, resetError, successMessage, errorMessage } = useTestimonialStore()

    const { register, handleSubmit, setValue, reset, formState: { errors, isSubmitted } } = useForm({
        resolver: zodResolver(testimonialSchema),
        defaultValues: {
            rating: 5
        }
    })

    const [rating, setRating] = useState<number>(5);

    const handleRating = (n: number) => {
        setValue('rating', n, { shouldValidate: true })
        setRating(n)
    }

    const [filename, setFilename] = useState<string | null>(null)

    const handleChangeImage = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target?.files?.[0]
        if (!file) return
        setFilename(file?.name)
        setValue('picture', file, { shouldValidate: true })
    }

    const onSubmit = async (data: TestimonialFormData) => {
        try {
            await testimonialAdd(data)
            handleSuccess()
        } catch (err: any) {
            handleError()
        }
    }

    const handleSuccess = () => {
        setTimeout(() => {
            resetSuccess()
            onClose()
            reset()
        }, DELAY_TIMEOUT)
    }

    const handleError = () => {
        setTimeout(() => {
            resetError()
            reset(undefined, { keepValues: true })
        }, DELAY_TIMEOUT)
    }

    if (!open) return null;

    return (
        <main className={styles['modal__overlay']} onClick={onClose}>
            <div
                className={styles['modal__box']}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
            >
                <div className={styles['modal__content']}>
                    <h2 className={styles['modal__title']}>⚡ Partagez votre expérience</h2>
                    <form onSubmit={handleSubmit(onSubmit)} className={styles['modal__form']}>
                        <div className={styles['modal__fields']}>
                            <div className={styles['modal__stars']}>
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <button
                                        key={n}
                                        type="button"
                                        className={styles[n <= rating ? 'modal__star--active' : 'modal__star']}
                                        onClick={() => handleRating(n)}
                                        aria-label={`${n} étoiles`}
                                    >
                                        ★
                                    </button>
                                ))}
                            </div>
                            {errors && (<small className={styles['error-field']}>{errors.rating?.message}</small>)}
                        </div>
                        <div className={styles['modal__fields']}>
                            <input {...register('name')} className={styles['modal__input']} type={"text"} placeholder="Votre nom" />
                            {errors && (<small className={styles['error-field']}>{errors.name?.message}</small>)}
                        </div>
                        <div className={styles['modal__fields']}>
                            <input {...register('workType')} className={styles['modal__input']} type={"text"} placeholder="Type de chantier (ex : tableau électrique)" />
                            {errors && (<small className={styles['error-field']}>{errors.workType?.message}</small>)}
                        </div>
                        <div className={styles['modal__fields']}>
                            <label className={styles['modal-file__label']}>
                                <input className={styles['modal-file__input']} type={"file"} onChange={(e) => handleChangeImage(e)} />
                                <span className={styles['modal-file__filename']}>{filename ? filename : 'Choisir'}</span>
                                <span className={styles['modal-file__badge']}>Optionnel</span>
                            </label>
                        </div>
                        <div className={styles['modal__fields']}>
                            <textarea {...register('testimonial')} className={styles['modal__input']} rows={4} placeholder="Votre témoignage" />
                            {errors && (<small className={styles['error-field']}>{errors.testimonial?.message}</small>)}
                        </div>
                        <div className={styles['modal__message']}>
                            {successMessage && (<p className={styles['modal__message--success']}>{successMessage}</p>)}
                            {errorMessage && (<p className={styles['modal__message--error']}>{errorMessage}</p>)}
                        </div>
                        <div className={styles['modal__actions']}>
                            <button type="button" className={styles['modal__cancel']} onClick={onClose}>
                                Annuler
                            </button>
                            <button type="submit" className={styles['modal__submit']} disabled={isSubmitted}>
                                {isSubmitted ? 'Chargement…' : 'Envoyer'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}