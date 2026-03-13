import { useState } from "react";
import type { Product, CreateProductDto } from "../../interface/product.interface.ts";
import { UseProviders } from "../../hooks/UseProviders.ts";

interface UpdateProductFormProps {
    product: Product;
    onSubmit: (data: CreateProductDto) => void;
    onClose: () => void;
}

const CATEGORIES = [
    "Electrónica", 
    "Hogar", 
    "Ropa", 
    "Alimentos", 
    "Deportes", 
    "Salud", 
    "Juguetes", 
    "Automotriz", 
    "Libros", 
    "Otros"
];

export function UpdateProductForm({ product, onSubmit, onClose }: UpdateProductFormProps) {
    const { providers } = UseProviders();

    const [form, setForm] = useState<CreateProductDto>({
        sku: product.sku,
        name: product.name,
        stockQuantity: product.stockQuantity,
        category: product.category,
        imageUrl: product.imageUrl,
        weight: product.weight,
        dimensions: product.dimensions,
        price: product.price,
        description: product.description,
        providerId: product.providerId
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) : value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                    <label className="label font-semibold">SKU</label>
                    <input
                        name="sku"
                        value={form.sku}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Nombre</label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Cantidad en Stock</label>
                    <input
                        type="number"
                        name="stockQuantity"
                        value={form.stockQuantity}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Categoría</label>
                    <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="select select-bordered w-full"
                        required
                    >
                        {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Precio</label>
                    <input
                        type="number"
                        step="0.01"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Peso (kg)</label>
                    <input
                        type="number"
                        step="0.1"
                        name="weight"
                        value={form.weight}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Dimensiones</label>
                    <input
                        name="dimensions"
                        placeholder="e.g. 55x40x12 cm"
                        value={form.dimensions}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Proveedor</label>
                    <select
                        name="providerId"
                        value={form.providerId}
                        onChange={handleChange}
                        className="select select-bordered w-full"
                        required
                    >
                        {providers.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-control">
                <label className="label font-semibold">URL de Imagen</label>
                <input
                    name="imageUrl"
                    value={form.imageUrl}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                />
            </div>

            <div className="form-control">
                <label className="label font-semibold">Descripción</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="textarea textarea-bordered w-full h-24"
                />
            </div>

            <div className="modal-action gap-2 pb-2">
                <button type="button" className="btn btn-ghost" onClick={onClose}>
                    Cerrar
                </button>
                <button type="submit" className="btn btn-primary flex-1 sm:flex-none">
                    Actualizar producto
                </button>
            </div>
        </form>
    );
}
