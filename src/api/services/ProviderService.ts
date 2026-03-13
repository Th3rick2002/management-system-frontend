import {httpClient} from "../httpClient.ts";
import type {CreateProviderDto} from "../../interface/provider.interface.ts";

export const getAllProviders = async () => {
    try {
        const response = await httpClient.get('/providers')
        return response.data
    } catch (error) {
        throw error;
    }
}

export const getProviderById = async (id: string) => {
    try {
        const response = await httpClient.get(`/providers/${id}`)
        return response.data
    } catch (error) {
        throw error;
    }
}

export const createProvider = async (data: CreateProviderDto) => {
    try {
        const response = await httpClient.post('/providers', data)
        return response.data
    } catch (error) {
        throw error;
    }
}

export const updateProvider = async (id: string, data: CreateProviderDto) => {
    try {
        const response = await httpClient.put(`/providers/${id}`, data)
        return response.data
    } catch (error) {
        throw error;
    }
}

export const deleteProvider = async (id: string) => {
    try {
        const response = await httpClient.delete(`/providers/${id}`)
        return response.data
    } catch (error) {
        throw error;
    }
}

export const toggleStatusProvider = async (id: string) => {
    try {
        const response = await httpClient.patch(`/providers/${id}/toggle-status`)
        return response.data
    } catch (error) {
        throw error;
    }
}