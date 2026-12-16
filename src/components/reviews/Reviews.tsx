"use client"

import {Trash2, Power, Eye, EyeOff} from "lucide-react"
import TestimonialModal from "@/components/modal-testimonials/TestimonialModal";
import {TestimonialData} from "@/stores/testimonial.store";
import styles from "./Reviews.module.scss";
import {usePathname} from "next/navigation";
import {useCallback, useEffect, useRef, useState} from "react";
import Image from "next/image";
import { gsap } from "gsap";

type ReviewProps = {
    previousPage: () => Promise<void>
    nextPage: () => Promise<void>
    testimonialIsRead?: (id: number) => Promise<void>
    toggleTestimonial?: (id: number) => Promise<void>
    testimonialDelete?: (id: number) => Promise<void>
    testimonials: TestimonialData[]
    current: number
    pages: number
    isLoading: boolean
}

export default function Reviews({ previousPage, nextPage, testimonialIsRead, toggleTestimonial, testimonialDelete, testimonials, current, pages, isLoading }: ReviewProps) {
    {/* Gestion des routes */}

    const pathname = usePathname()
    const isAdmin = pathname.startsWith('/admin/testimonials')

    {/* Gestion Modal */}

    const [open, setOpen] = useState<boolean>(false)

    const onClose = () => {
        setOpen(false)
    }

    {/* Toggle visibility */}

    const toggle = async (id: number) => {
        if (!toggleTestimonial) return
        try {
          await toggleTestimonial(id)
        } catch (err: any) {
            console.error(err)
            throw err
        }
    }

    {/* Is Read */}

    const isRead = async (id: number) => {
        if (!testimonialIsRead) return
        try {
            await testimonialIsRead(id)
            console.log(id)
        } catch (err: any) {
            console.error(err)
            throw err
        }
    }

    {/* Delete */}

    const deleteReview = async (id: number) => {
        if (!testimonialDelete) return
        try {
            await testimonialDelete(id)
        } catch (err: any) {
            console.error(err)
            throw err
        }
    }

    {/* ANIMATION GSAP */}

    {/* ===== useRef ENTIER - REVIEWS ===== */}
    const reviewsListRef = useRef<HTMLDivElement | null>(null);
    /* ================================ */

    const animReviews = useCallback(() => {

        const list = reviewsListRef.current
        if (!list) return

        const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

        gsap.from(list.children, {
            opacity: 0,
            y: isMobile ? 8 : 12,
            duration: 0.6,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: list,
                start: "top 80%",
                once: true
            }
        });
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            animReviews();
        });
        return () => ctx.revert();
    }, [testimonials, animReviews]);

    return (
        <section className={styles['reviews']}>
            <div className={styles['reviews__head']}>
                <h2 className={styles['title']}>
                    {isAdmin ? (
                        <>Gestion des témoignages<br />à valider, à activer et à afficher sur le site.</>
                    ) : (
                        <>La confiance des propriétaires<br />dans leurs moments les plus difficiles.</>
                    )}
                </h2>

                <div className={styles['reviews__nav']}>
                    <button className={`${current === 1 ? styles['reviews__btn'] : styles['reviews__btn--active']}`} disabled={current === 1} onClick={previousPage}>&larr;</button>
                    <button className={`${current === pages ? styles['reviews__btn'] : styles['reviews__btn--active']}`} disabled={current === pages} onClick={nextPage}>&rarr;</button>
                </div>

            </div>
            {isLoading ? (
                <div className={styles['reviews-loader']}>
                    <span className={styles['loader']}></span>
                </div>
            ) : !isLoading && testimonials.length > 0 ? (
                <div className={styles['reviews__list']} ref={reviewsListRef}>
                    {testimonials.map((t: any) =>
                        <article key={t.id} className={styles['reviews__card']}>

                            <div className={isAdmin ? styles['reviews__row'] : ''}>
                                {isAdmin && (
                                    <div className={styles['reviews__management']}>
                                        <Trash2 className={styles['reviews__trash']} onClick={() => deleteReview(t.id)} />
                                        <Power className={t.isPublished ? styles['reviews__power--active'] : styles['reviews__power']} onClick={() => toggle(t.id)} />
                                    </div>
                                )}
                                <span className={styles['reviews__stars']}>{'★'.repeat(t.rating)}
                                    <span className={styles['reviews__stars--off']}>{'★'.repeat(5 - t.rating)}</span>
                                </span>
                            </div>

                            <p className={styles['reviews__text']}>{t.testimonial}</p>

                            {isAdmin && (
                                <div className={styles['reviews__isRead']}>
                                    {t.isRead ? (
                                        <Eye className={styles['reviews__isRead__eye--active']} />
                                    ) : (
                                        <EyeOff className={styles['reviews__isRead__eye']} onClick={() => isRead(t.id)} />
                                    )}
                                </div>
                            )}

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
            {!isAdmin && (
                <>
                    <div className={styles['reviews__add']}>
                        <button className={styles['reviews__btn__add']} onClick={() => setOpen(true)}>
                            Ajouter un témoignage
                        </button>
                    </div>

                    <TestimonialModal
                        open={open}
                        onClose={onClose}
                    />
                </>
            )}
        </section>
    )
}