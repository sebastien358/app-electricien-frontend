import axios from "axios";
import {AccountFormData} from "@/stores/admin/userAccountAdmin.store";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL as string

export async function axiosAccountMe() {
    try {
        const response = await axios.get(`${BASE_URL}/api/admin/me`)
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Error la récupération des données de l'utilisateur connecté : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}

export async function axiosUpdateAccount(newData: AccountFormData) {
    try {
        const response = await axios.post(`${BASE_URL}/api/admin/update-account`,newData)
        if (response.status >= 200 && response.status < 300) {
            return response.data
        }
        throw new Error(`Error la modification des données de l'utilisateur : ${response.status}`)
    } catch (err: any) {
        console.error(err)
        throw err
    }
}