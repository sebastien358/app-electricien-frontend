import {create} from "zustand";
import {persist} from "zustand/middleware";
import {axiosTestimonialAdd, axiosTestimonialHero, axiosTestimonialList} from "@/shared/services/testimonial.service";

export interface TestimonialFormData {
    rating: number
    name: string
    workType: string
    picture?: File | null
    testimonial: string
}

export interface TestimonialHeroData {
    id: number
    pictures?: File | null
}

export interface TestimonialData {
    id: number
    rating: number
    name: string
    workType: string
    pictures?: File | null
    testimonial: string
}

export interface TestimonialState {
    testimonials: TestimonialData[]
    testimonialHero: TestimonialHeroData[]

    isLoading: boolean
    successMessage: string | null
    errorMessage: string | null
    countTestimonials: number
    averageRating: number
    pages: number
    current: number
    limit: number

    testimonialListHero: () => Promise<void>
    testimonialList: () => Promise<void>
    nextPage: () => Promise<void>
    previousPage: () => Promise<void>
    testimonialAdd: (data: TestimonialFormData) => Promise<void>
    resetSuccess: () => void
    resetError: () => void
}

export const useTestimonialStore = create<TestimonialState>()(
    persist((set, get) => ({
        testimonials: [],
        testimonialHero: [],
        isLoading: false,
        successMessage: null,
        errorMessage: null,
        countTestimonials: 0,
        averageRating: 0,
        pages: 0,
        current: 1,
        limit: 3,

        testimonialListHero: async () => {
            try {
                set({ isLoading: true })
                const data = await axiosTestimonialHero()
                set({ testimonialHero: data.testimonials, isLoading: false })
            } catch (err: any) {
                console.error(err)
                set({ isLoading: false })
                throw err
            }
        },

        testimonialList: async () => {
            try {
                set({ isLoading: true })
                const data = await axiosTestimonialList(get().current, get().limit)
                set({
                    testimonials: data.testimonials,
                    countTestimonials: data.countTestimonials,
                    averageRating: data.averageRating,
                    pages: data.pages,
                    isLoading: false
                })
            } catch (err: any) {
                console.error(err)
                set({ isLoading: false })
                throw err
            }
        },

        previousPage: async () => {
            try {
                const { current } = get()
                if (current > 1) {
                    const newCurrent = current - 1
                    set({ current: newCurrent })
                }
                await get().testimonialList()
            } catch (err: any) {
                console.error(err)
                throw err
            }
        },

        nextPage: async () => {
            try {
                const { current, pages } = get()
                if (current < pages) {
                    const newCurrent = current + 1
                    set({ current: newCurrent })
                }
                await get().testimonialList()
            } catch (err: any) {
                console.error(err)
                throw err
            }
        },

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

                await axiosTestimonialAdd(formData)
                set({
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