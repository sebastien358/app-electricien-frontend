import {create} from "zustand";
import {persist} from "zustand/middleware";
import {axiosTestimonialAdd} from "@/shared/services/testimonial.service";

export interface TestimonialFormData {
    rating: number
    name: string
    workType: string
    picture?: File | null
    testimonial: string
}

export interface TestimonialData {
    id: number
    rating: number
    name: string
    workType: string
    picture?: File | null
    testimonial: string
}

export interface TestimonialState {
    testimonials: TestimonialData[]
    successMessage: string | null
    errorMessage: string | null

    testimonialAdd: (data: TestimonialFormData) => Promise<void>
    resetSuccess: () => void
    resetError: () => void
}

export const useTestimonialStore = create<TestimonialState>()(
    persist((set, get) => ({
        testimonials: [],
        successMessage: null,
        errorMessage: null,

        testimonialAdd: async (data: TestimonialFormData) => {
            try {
                const formData = new FormData()

                formData.append('rating', String(data.rating))
                formData.append('name', data.name)
                formData.append('workType', data.workType)
                formData.append('testimonial', data.testimonial)

                if (data.picture instanceof File) {
                    formData.append('picture', data.picture)
                }

                const newTestimonial = await axiosTestimonialAdd(formData)
                set({
                    testimonials: [...get().testimonials, newTestimonial],
                    errorMessage: null,
                    successMessage: 'Merci, votre témoignage a bien été envoyé'
                })
            } catch (err: any) {
                console.error(err)
                set({
                    errorMessage: 'Erreur lors de l\'envoi de votre témoignage',
                    successMessage: null
                })
                throw err
            }
        },

        resetSuccess: () => set({ successMessage: null }),

        resetError: () => set({ errorMessage: null })

    }), {
        name: 'testimonial-state',
        partialize: (state) => ({
            testimonials: state.testimonials
        })
    })
)