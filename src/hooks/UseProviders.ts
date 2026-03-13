import {useEffect, useState} from "react";
import type {CreateProviderDto, Provider} from "../interface/provider.interface";
import {getAllProviders, createProvider, updateProvider, deleteProvider, toggleStatusProvider} from "../api/services/ProviderService.ts";

export function UseProviders() {
    const [providers, setProviders] = useState<Provider[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchProviders = async () => {
        try {
            setLoading(true)
            const data = await getAllProviders()
            setProviders(data.data)
        } catch (error) {
            console.error('Error fetching providers:', error)
            setError('Failed to fetch providers')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProviders()
    }, [])

    const create = async (data: CreateProviderDto) => {
        try {
            await createProvider(data);
            await fetchProviders();
        } catch (error) {
            console.error('Error creating provider:', error)
        }
    }

    const update = async (id: string, data: CreateProviderDto) => {
        try {
            await updateProvider(id, data);
            await fetchProviders();
        } catch (error) {
            throw error;
        }
    }

    const deleteById = async (id: string) => {
        try {
            await deleteProvider(id);
            await fetchProviders();
        } catch (error) {
            throw error;
        }
    }

    const toggleStatus = async (id: string) => {
        try {
            await toggleStatusProvider(id);
            await fetchProviders();
        } catch (error) {
            throw error;
        }
    }

    return {
        providers,
        loading,
        error,
        refresh: fetchProviders,
        create,
        update,
        deleteById,
        toggleStatus
    }
}
