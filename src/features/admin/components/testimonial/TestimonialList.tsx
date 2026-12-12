"use client"

import styles from './TestimonialList.module.scss'

import {useTestimonialAdminStore} from "@/stores/admin/testimonialAdmin.store";
import Reviews from "@/components/reviews/Reviews";
import {useEffect} from "react";

export default function TestimonialList() {

    const { testimonialList, previousPage, nextPage, testimonialIsRead, toggleTestimonial, testimonialDelete, testimonials, current, pages, isLoading } = useTestimonialAdminStore()

    useEffect(() => {
        testimonialList()
    }, [testimonialList]);

    return (
        <main className={styles['page']}>
            <Reviews
                //testimonialList={testimonialList}
                previousPage={previousPage}
                nextPage={nextPage}
                testimonialIsRead={testimonialIsRead}
                toggleTestimonial={toggleTestimonial}
                testimonialDelete={testimonialDelete}
                testimonials={testimonials}
                isLoading={isLoading}
                current={current}
                pages={pages}
            />
        </main>
    )
}