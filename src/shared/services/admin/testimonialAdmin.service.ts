import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL as string

export async function axiosTestimonialAdminList(current: number, limit: number) {
    try {
        const response = await axios.get(`${BASE_URL}/api/admin/testimonials`, {
            params: { current, limit }
        })
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Erreur de la récupération des témoignages : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}

export async function axiosTestimonialIsRead(id: number) {
    try {
        const response = await axios.patch(`${BASE_URL}/api/admin/testimonials/${id}/is-read`)
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Erreur de la gestion de visibilité d'un témoignage : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}

export async function axiosTestimonialToggle(id: number) {
    try {
        const response = await axios.patch(`${BASE_URL}/api/admin/testimonials/${id}/toggle`)
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Erreur de la gestion d'affichage d'un témoignage : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}

export async function axiosTestimonialDelete(id: number) {
    try {
        const response = await axios.delete(`${BASE_URL}/api/admin/testimonials/${id}/delete`)
        if (response.status === 200 || response.status === 204) {
            return response.data
        }
        throw new Error(`Erreur de la suppression d'un témoignage : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}