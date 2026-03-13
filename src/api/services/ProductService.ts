import {httpClient} from "../httpClient.ts";
import type {CreateProductDto} from "../../interface/product.interface.ts";

export const getAllProducts = async (params?: { name?: string; category?: string; limit?: number; offset?: number; sort?: string; order?: string }) => {
    try {
        const response = await httpClient.get('/products', { params })
        return response.data
    } catch (error) {
        throw error;
    }
}

export const getProductById = async (id: string) => {
    try {
        const response = await httpClient.get(`/products/${id}`)
        return response.data
    } catch (error) {
        throw error;
    }
}

export const createProduct = async (data: CreateProductDto) => {
    try {
        const response = await httpClient.post('/products', data)
        return response.data
    } catch (error) {
        throw error;
    }
}

export const updateProduct = async (id: string, data: CreateProductDto) => {
    try {
        const response = await httpClient.put(`/products/${id}`, data)
        return response.data
    } catch (error) {
        throw error;
    }
}

export const deleteProduct = async (id: string) => {
    try {
        const response = await httpClient.delete(`/products/${id}`)
        return response.data
    } catch (error) {
        throw error;
    }
}
