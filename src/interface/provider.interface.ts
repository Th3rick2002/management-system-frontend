export type ProviderStatus = "ACTIVE" | "INACTIVE"

export interface Provider {
    id: string,
    name: string,
    address: string,
    phone: string,
    email: string,
    status: ProviderStatus,
    description: string,
    createdAt: Date,
    updatedAt: Date
}

export type CreateProviderDto = Omit<
    Provider,
    "id" | "status" | "createdAt" | "updatedAt"
>