import {create} from "zustand";
import {persist} from "zustand/middleware";
import {axiosContactDelete, axiosContactIsRead, axiosContactList} from "@/shared/services/admin/contactAdmin.service";

export interface ContactData {
    id: number
    name: string
    phone: string
    email: string
    projectType: string
    message: string
    consent: boolean
    createdAt: string
    isRead: boolean
}

export interface ContactState {
    contacts: ContactData[]
    isLoading: boolean
    current: number
    limit: number
    pages: number
    count: number
    countNotSeenMsg: number

    contactList: () => Promise<void>
    previousPage: () => Promise<void>
    nextPage: () => Promise<void>
    contactIsRead: (id: number) => Promise<void>
    contactDelete: (id: number) => Promise<void>
}

export const useContactAdminStore = create<ContactState>()(
    persist((set, get) => ({
        contacts: [],
        isLoading: false,
        current: 1,
        limit: 3,
        pages: 0,
        count: 0,
        countNotSeenMsg: 0,

        contactList: async () => {
            try {
                set({ isLoading: true })
                let data = await axiosContactList(get().current, get().limit)
                if (get().current > data.pages && data.pages > 0) {
                    set({ current: data.pages })
                    data = await axiosContactList(get().current, get().limit)
                }
                set({
                    contacts: data.contacts,
                    count: data.count,
                    pages: data.pages,
                    countNotSeenMsg: data.countNotSeen,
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
                await get().contactList()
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
                await get().contactList()
            } catch (err: any) {
                console.error(err)
                throw err
            }
        },

        contactIsRead: async (id: number) => {
            try {
                const data = await axiosContactIsRead(id)
                set((state) => ({
                    contacts: state.contacts.map((c) => c.id === id ? {...c, isRead: data.isRead} : c)
                }))
                await get().contactList()
            } catch (err: any) {
                console.error(err)
                throw err
            }
        },

        contactDelete: async (id: number) => {
            try {
                await axiosContactDelete(id)
                set((state) => ({
                    contacts: state.contacts.filter((c) => c.id !== id),
                    count: state.count - 1,
                }))

                if (get().contacts.length === 0 && get().current > 1) {
                    set({ current: get().current - 1 })
                    await get().contactList()
                }
            } catch (err: any) {
                console.error(err)
                throw err
            }
        }

    }), {
        name: 'contact-admin-state',
        partialize: (state) => ({
            contacts: state.contacts
        })
    })
)