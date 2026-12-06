'use client';

import { useState } from 'react';
import styles from './TestimonialModal.module.scss';

type ModalProps = { open: boolean; onClose: () => void };

export default function TestimonialModal({ open, onClose }: ModalProps) {
    const [rating, setRating] = useState(5);

    if (!open) return null;

    return (
        <div className={styles['modal__overlay']} onClick={onClose}>
            <div
                className={styles['modal__box']}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
            >
                <div className={styles['modal__content']}>
                    <h2 className={styles['modal__title']}>⚡ Partagez votre expérience</h2>

                    <div className={styles['modal__stars']}>
                        {[1, 2, 3, 4, 5].map((n) => (
                            <button
                                key={n}
                                type="button"
                                className={styles[n <= rating ? 'modal__star--active' : 'modal__star']}
                                onClick={() => setRating(n)}
                                aria-label={`${n} étoiles`}
                            >
                                ★
                            </button>
                        ))}
                    </div>

                    <input className={styles['modal__input']} placeholder="Votre nom" />
                    <input className={styles['modal__input']} placeholder="Type de chantier (ex : tableau électrique)" />
                    <textarea className={styles['modal__input']} rows={4} placeholder="Votre témoignage" />

                    <div className={styles['modal__actions']}>
                        <button type="button" className={styles['modal__cancel']} onClick={onClose}>
                            Annuler
                        </button>
                        <button type="submit" className={styles['modal__submit']}>
                            Envoyer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}