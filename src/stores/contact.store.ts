import {create} from "zustand";
import {persist} from "zustand/middleware";
import {axiosContactAdd} from "@/shared/services/contact.service";

export interface ContactFormData {
    name: string
    phone: string
    email: string
    projectType: string
    message: string
    consent: boolean
}

export interface ContactState {
    errorMessage: string | null

    contactAdd: (data: ContactFormData) => Promise<void>
    resetError: () => void
}

export const useContactStore = create<ContactState>()((set) => ({
    errorMessage: null,

    contactAdd: async (data: ContactFormData) => {
        try {
            await axiosContactAdd(data)
        } catch (err: any) {
            console.error(err)
            set({ errorMessage: 'Votre demande n\'a pas pu être envoyée.' })
            throw err
        }
    },

    resetError: () => set({ errorMessage: null })
}))
