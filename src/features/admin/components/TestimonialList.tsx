"use client"

import styles from './TestimonialList.module.scss'

import {useTestimonialAdminStore} from "@/stores/admin/testimonialAdmin.store";
import Reviews from "@/components/reviews/Reviews";

export default function TestimonialList() {

    const { testimonialList, previousPage, nextPage, testimonialIsRead, toggleTestimonial, testimonials, current, pages, isLoading } = useTestimonialAdminStore()

    return (
        <main className={styles['page']}>
            <Reviews
                testimonialList={testimonialList}
                previousPage={previousPage}
                nextPage={nextPage}
                testimonialIsRead={testimonialIsRead}
                toggleTestimonial={toggleTestimonial}
                testimonials={testimonials}
                isLoading={isLoading}
                current={current}
                pages={pages}
            />
        </main>
    )
}