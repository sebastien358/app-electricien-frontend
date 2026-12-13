import axios from "axios";
import {ForgotFormData, LoginFormData, ResetFormData, useAuthStore} from "@/stores/auth.store";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL as string

axios.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
}, (error) => Promise.reject(error))

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        const authStore = useAuthStore.getState()
        const hasAuthHeader = Boolean(
            error.config?.headers?.Authorization ||
            error.config?.headers?.authorization
        )
        if (error.response?.status === 401 && hasAuthHeader) {
            authStore.logout()
            window.location.href = '/'
        }
        return Promise.reject(error)
    }
)

export async function axiosUserExisting(data: LoginFormData) {
    try {
        const response = await axios.post(`${BASE_URL}/api/user/existing`, data)
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Erreur de l'authentification : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}

export async function axiosAuthLogin(data: LoginFormData) {
    try {
        const response = await axios.post(`${BASE_URL}/api/login`, {
            username: data.email,
            password: data.password
        })
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Erreur de l'authentification : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}

export async function axiosAuthResetForgot(data: ForgotFormData) {
    try {
        const response = await axios.post(`${BASE_URL}/api/user/reset-forgot`, data)
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Erreur de l'envoi de l'email de réinitialisation : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}

export async function axiosAuthResetPassword(newData: ResetFormData, token: string) {
    try {
        const response = await axios.post(`${BASE_URL}/api/user/reset-password/${token}`, newData)
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Erreur de la modfication d'un mot de passe : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}