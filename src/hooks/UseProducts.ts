import {useEffect, useState} from "react";
import type {CreateProductDto, Product, Pagination} from "../interface/product.interface";
import {getAllProducts, createProduct, updateProduct, deleteProduct} from "../api/services/ProductService.ts";

export function UseProducts() {
    const [products, setProducts] = useState<Product[]>([])
    const [pagination, setPagination] = useState<Pagination | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchProducts = async (params?: any) => {
        try {
            setLoading(true)
            const response = await getAllProducts(params)
            setProducts(response.data.data)
            setPagination(response.data.pagination)
        } catch (error) {
            console.error('Error fetching products:', error)
            setError('Failed to fetch products')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    const create = async (data: CreateProductDto) => {
        try {
            await createProduct(data);
            await fetchProducts();
        } catch (error) {
            console.error('Error creating product:', error)
            throw error;
        }
    }

    const update = async (id: string, data: CreateProductDto) => {
        try {
            await updateProduct(id, data);
            await fetchProducts();
        } catch (error) {
            console.error('Error updating product:', error)
            throw error;
        }
    }

    const deleteById = async (id: string) => {
        try {
            await deleteProduct(id);
            await fetchProducts();
        } catch (error) {
            console.error('Error deleting product:', error)
            throw error;
        }
    }

    return {
        products,
        pagination,
        loading,
        error,
        refresh: fetchProducts,
        create,
        update,
        deleteById
    }
}
