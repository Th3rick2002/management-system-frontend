export interface Product {
    id: string;
    sku: string;
    name: string;
    stockQuantity: number;
    category: string;
    imageUrl: string;
    weight: number;
    dimensions: string;
    price: number;
    description: string;
    providerId: string;
    createdAt: string;
    updatedAt: string;
}

export type CreateProductDto = Omit<Product, "id" | "createdAt" | "updatedAt">;

export interface Pagination {
    limit: number;
    offset: number;
    currentPage: number;
    totalItems: number;
    totalPages: number;
}

export interface PaginatedProductResponse {
    data: Product[];
    pagination: Pagination;
}
