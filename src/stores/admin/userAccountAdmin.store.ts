import {create} from "zustand";
import {persist} from "zustand/middleware";
import {axiosAccountMe, axiosUpdateAccount} from "@/shared/services/admin/userAdmin.service";

export interface AccountFormData {
    email?: string | null
    password: string
    confirm?: string | null
}

export interface AccountData {
    email: string
    roles: string[]
}

export interface AccountState {
    user: AccountData | null
    errorMessage: string | null
    successMessage: string | null

    accountMe: () => Promise<void>
    accountUpdate: (data: AccountFormData) => Promise<void>
    resetSuccess: () => void
    resetError: () => void
}

export const useAccountAdminStore = create<AccountState>()(
    persist((set, get) => ({
        user: null,
        errorMessage: null,
        successMessage: null,

        accountMe: async () => {
            try {
                set({ user: null })
                const data = await axiosAccountMe()
                set({ user: data })
            } catch (err: any) {
                console.error(err)
                throw err
            }
        },

        accountUpdate: async (data: AccountFormData) => {
            try {
                const newData = { password: data.password }
                const updateUser = await axiosUpdateAccount(newData)
                set({
                    user: updateUser,
                    successMessage: 'Le mot de passe a éé modifié',
                    errorMessage: null
                })
            } catch (err: any) {
                console.error(err)
                set({
                    errorMessage: 'Le mot de passe n\'a pu être modifié',
                    successMessage: null

                })
                throw err
            }
        },

        resetSuccess: () => set({ successMessage: null }),

        resetError: () => set({ errorMessage: null })

    }), {
        name: 'account-admin-state',
        partialize: (state) => ({
            user: state.user
        })
    })
)