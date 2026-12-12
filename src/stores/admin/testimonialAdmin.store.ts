import {create} from "zustand";
import {persist} from "zustand/middleware";
import {axiosTestimonialAdd} from "@/shared/services/testimonial.service";
import {
    axiosTestimonialAdminList, axiosTestimonialDelete,
    axiosTestimonialIsRead,
    axiosTestimonialToggle
} from "@/shared/services/admin/testimonialAdmin.service";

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
    pictures?: File | null
    testimonial: string
    isRead: boolean
    isPublished: boolean
}

export interface TestimonialState {
    testimonials: TestimonialData[]
    isLoading: boolean
    successMessage: string | null
    errorMessage: string | null
    countTestimonials: number
    countNotSeen: number
    pages: number
    current: number
    limit: number

    testimonialList: () => Promise<void>
    previousPage: () => Promise<void>
    nextPage: () => Promise<void>
    testimonialIsRead: (id: number) => Promise<void>
    toggleTestimonial: (id: number) => Promise<void>
    testimonialAdd: (data: TestimonialFormData) => Promise<void>
    testimonialDelete: (id: number) => Promise<void>
    resetSuccess: () => void
    resetError: () => void
}

export const useTestimonialAdminStore = create<TestimonialState>()(
    persist((set, get) => ({
        testimonials: [],
        isLoading: false,
        successMessage: null,
        errorMessage: null,
        countTestimonials: 0,
        countNotSeen: 0,
        pages: 0,
        current: 1,
        limit: 3,

        testimonialList: async () => {
            try {
                set({ isLoading: true })
                let data = await axiosTestimonialAdminList(get().current, get().limit)
                if (get().current > data.pages && data.pages > 0) {
                    set({ current: data.pages })
                    data = await axiosTestimonialAdminList(get().current, get().limit)
                }
                set({
                    testimonials: data.testimonials,
                    countTestimonials: data.countTestimonials,
                    countNotSeen: data.countNotSeen,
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

        testimonialIsRead: async (id: number) => {
            try {
                const data = await axiosTestimonialIsRead(id)
                set((state) => ({
                    testimonials: state.testimonials.map((t: any) =>
                        t.id === id ? {...t, isRead: data.isRead} : t)
                }))
                await get().testimonialList()
            } catch (err: any) {
                console.error(err)
                throw err
            }
        },

        toggleTestimonial: async (id: number) => {
            try {
                const data = await axiosTestimonialToggle(id)
                set((state) => ({
                    testimonials: state.testimonials.map((t: any) =>
                        t.id === id ? {...t, isPublished: data.isPublished} : t)
                }))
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

        testimonialDelete: async (id: number) => {
            try {
                await axiosTestimonialDelete(id)
                set((state) => ({
                    testimonials: state.testimonials.filter((t) => t.id !== id),
                    countTestimonials: state.countTestimonials - 1
                }))

                if (get().testimonials.length === 0 && get().current > 1) {
                    set({ current: get().current - 1 })
                    await get().testimonialList()
                }
            } catch (err: any) {
                console.error(err)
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