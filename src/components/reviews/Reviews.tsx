"use client"

import styles from "./Reviews.module.scss";

import Image from "next/image";
import TestimonialModal from "@/components/modal-testimonials/TestimonialModal";
import {useTestimonialStore} from "@/stores/testimonial.store";
import {useEffect, useState} from "react";

export default function Reviews() {

    {/* Menu mobile */}

    const [open, setOpen] = useState<boolean>(false)

    const onClose = () => {
        setOpen(false)
    }

    {/* Store testimonial */}

    const { testimonialList, previousPage, nextPage, testimonials, isLoading, current, pages } = useTestimonialStore()

    useEffect(() => {
        testimonialList()
    }, [testimonialList])

    return (
        <section className={styles['reviews']}>
            <div className={styles['reviews__head']}>
                <h2 className={styles['title']}>
                    La confiance des propriétaires<br />dans leurs moments les plus difficiles.
                </h2>
                <div className={styles['reviews__nav']}>
                    <button className={`${styles['reviews__btn']} ${current === 1 ? styles['reviews__btn--active'] : ''}`} onClick={previousPage}>&larr;</button>
                    <button className={`${styles['reviews__btn']} ${current === pages ? styles['reviews__btn--active'] : ''}`} disabled={current === pages} onClick={nextPage}>&rarr;</button>
                </div>
            </div>
            {isLoading ? (
                <div className={styles['reviews-loader']}>
                    <span className={styles['loader']}></span>
                </div>
            ) : !isLoading && testimonials.length > 0 ? (
                <div className={styles['reviews__list']}>
                    {testimonials.map((t: any) =>
                        <article key={t.id} className={styles['reviews__card']}>
                      <span className={styles['reviews__stars']}>{'★'.repeat(t.rating)}
                          <span className={styles['reviews__stars--off']}>{'★'.repeat(5 - t.rating)}</span>
                      </span>
                            <p className={styles['reviews__text']}>{t.testimonial}</p>
                            <div className={styles['reviews__author']}>
                                {t?.pictures?.length > 0 ? (
                                    <Image src={t?.pictures?.[0]?.url} alt={'Image du client'} className={styles['reviews__avatar']} height={30} width={30} />
                                ) : (
                                    <i className={styles['reviews__avatar']}></i>
                                )}
                                <div>
                                    <strong className={styles['reviews__name']}>{t.name}</strong>
                                    <span className={styles['reviews__role']}>{t.workType}</span>
                                </div>
                            </div>
                        </article>
                    )}
                </div>
            ) : (
                <div className={styles['reviews__empty']}>
                    <span>⭐</span>
                    <span>Aucun témoignage pour le moment.</span>
                    <span>Soyez le premier à partager votre expérience !</span>
                </div>
            )}
            <div className={styles['reviews__add']}>
                <button className={styles['reviews__btn__add']} onClick={() => setOpen(true)}>
                    Ajouter un témoignage
                </button>
            </div>
            <TestimonialModal open={open} onClose={onClose} />
        </section>
    )
}