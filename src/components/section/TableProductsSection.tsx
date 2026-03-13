import type { Product } from "../../interface/product.interface"
import { useState } from "react";
import { ModalComponent } from "../ui/ModalComponent.tsx";
import { UpdateProductForm } from "./UpdateProductComponent.tsx";

interface TableProductsProps {
    data: Product[]
    update: (id: string, data: any) => Promise<void>
    deleteById: (id: string) => Promise<void>
}

export function TableProductsSection({ data, update, deleteById }: TableProductsProps) {
    const [isUpdateOpen, setUpdateOpen] = useState<boolean>(false);
    const [isDeleteOpen, setDeleteOpen] = useState<boolean>(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    if (data.length === 0) return <p>No products found</p>

    return (
        <div className="overflow-x-auto">
            <table className="table table-xs">
                <thead>
                    <tr>
                        <th>SKU</th>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Stock</th>
                        <th>Precio</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(product => (
                        <tr key={product.id}>
                            <td className="font-mono">{product.sku}</td>
                            <td>{product.name}</td>
                            <td>{product.category}</td>
                            <td>{product.stockQuantity}</td>
                            <td>${product.price.toFixed(2)}</td>
                            <td className="flex gap-2">
                                <button
                                    className="btn btn-warning btn-xs"
                                    onClick={() => {
                                        setSelectedProduct(product);
                                        setUpdateOpen(true);
                                    }}
                                >
                                    Editar
                                </button>
                                <button
                                    className="btn btn-error btn-xs"
                                    onClick={() => {
                                        setSelectedProduct(product);
                                        setDeleteOpen(true);
                                    }}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <ModalComponent
                title="Actualizar producto"
                isOpen={isUpdateOpen}
                onClose={() => setUpdateOpen(false)}
            >
                {isUpdateOpen && selectedProduct && (
                    <UpdateProductForm
                        product={selectedProduct}
                        onClose={() => setUpdateOpen(false)}
                        onSubmit={async (data) => {
                            await update(selectedProduct.id, data)
                            setUpdateOpen(false)
                        }}
                    />
                )}
            </ModalComponent>

            <ModalComponent
                title="Eliminar producto"
                isOpen={isDeleteOpen}
                onClose={() => setDeleteOpen(false)}
            >
                <div className="space-y-4">
                    <p>
                        ¿Seguro que quieres eliminar el producto
                        <strong> {selectedProduct?.name}</strong>?
                    </p>
                    <div className="modal-action gap-2">
                        <button
                            className="btn"
                            onClick={() => setDeleteOpen(false)}
                        >
                            Cancelar
                        </button>
                        <button
                            className="btn btn-error"
                            onClick={async () => {
                                if (!selectedProduct) return
                                await deleteById(selectedProduct.id)
                                setDeleteOpen(false)
                            }}
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            </ModalComponent>
        </div>
    );
}
