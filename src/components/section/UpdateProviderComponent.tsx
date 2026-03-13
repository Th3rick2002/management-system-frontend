import { useState } from "react";
import type {Provider} from "../../interface/provider.interface";

interface UpdateProviderFormProps {
    provider: Provider;
    onSubmit: (data: Provider) => void;
    onClose: () => void;
}

export function UpdateProviderForm({ provider, onSubmit, onClose }: UpdateProviderFormProps) {

    const [form, setForm] = useState(provider);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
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
        <form onSubmit={handleSubmit} className="space-y-4">

            <div className="form-control">
                <label className="label">Nombre</label>
                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    required
                />
            </div>

            <div className="form-control">
                <label className="label">Dirección</label>
                <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    required
                />
            </div>

            <div className="form-control">
                <label className="label">Teléfono</label>
                <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    required
                />
            </div>

            <div className="form-control">
                <label className="label">Email</label>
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
                <label className="label">Descripción</label>

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="textarea textarea-bordered w-full"
                />
            </div>

            <div className="modal-action gap-2">
                <button type="button" className="btn" onClick={onClose}>
                    Cerrar
                </button>
                <button type="submit" className="btn btn-primary">
                    Actualizar proveedor
                </button>
            </div>

        </form>
    );
}
