import { useState } from "react";
import type {CreateProviderDto} from "../../interface/provider.interface.ts";

interface CreateProviderFormProps {
    onSubmit: (data: CreateProviderDto) => void;
    onClose: () => void;
}

export function CreateProviderForm({ onSubmit, onClose }: CreateProviderFormProps) {

    const [form, setForm] = useState<CreateProviderDto>({
        name: "",
        address: "",
        phone: "",
        email: "",
        description: ""
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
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
                    <label className="label font-semibold">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Teléfono</label>
                    <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label font-semibold">Dirección</label>
                    <input
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>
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
                    Crear proveedor
                </button>
            </div>
        </form>
    );
}
