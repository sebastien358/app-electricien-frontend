import { create } from "zustand";
import { persist } from "zustand/middleware";
import {axiosAuthLogin, axiosUserExisting} from "@/shared/services/authservice";

export interface LoginFormData {
    email: string
    password: string
}

interface AuthState {
    token: string | null
    hasHydrated: boolean
    successMessage: string | null
    errorMessage: string | null

    userExisting: (data: LoginFormData) => Promise<void>
    login: (data: LoginFormData) => Promise<void>
    logout: () => void
    resetSuccess: () => void
    resetError: () => void
    setHasHydrated: (state: boolean) => void
}

export const useAuthStore = create<AuthState>()(
    persist((set, get) => ({
        token: null,
        hasHydrated: false,
        successMessage: null,
        errorMessage: null,

        userExisting: async (data: LoginFormData) => {
            try {
                await axiosUserExisting(data)
            } catch (err: any) {
                const apiError = err.response.data
                if (apiError.type === 'NO_EXISTING') {
                    set({ errorMessage: apiError.message, successMessage: null })
                } else {
                    set({ errorMessage: 'Une erreur est survenue', successMessage: null })
                }
                throw err
            }
        },

        login: async (data: LoginFormData) => {
            try {
                const { token } = await axiosAuthLogin(data)
                set({
                    token: token,
                    successMessage: 'Connexion réussie',
                    errorMessage: null
                })
            } catch (err: any) {
                console.error(err)
                set({
                    errorMessage: 'Erreur de connexion',
                    successMessage: null
                })
                throw err
            }
        },

        logout: () => set({ token: null }),

        resetSuccess: () => set({ successMessage: null }),

        resetError: () => set({ errorMessage: null }),

        setHasHydrated: (state) => set({ hasHydrated: state })

    }), {
        name: 'auth-state',
        partialize: (state) => ({ token: state.token }),
        onRehydrateStorage: () => (rehydratedState, error) => {
            if (error) {
                console.error('Error de la réhydration admin', error)
            }
            rehydratedState?.setHasHydrated(true)
        }
    })
)