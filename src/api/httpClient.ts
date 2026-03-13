import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

export const httpClient = axios.create({
        baseURL: backendUrl,
        timeout: 5000,
})
