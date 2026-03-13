import type {Provider} from "../../interface/provider.interface"
import {useState} from "react";
import {ModalComponent} from "../ui/ModalComponent.tsx";
import {UpdateProviderForm} from "./UpdateProviderComponent.tsx";

interface TableProvidersProps {
    data: Provider[]
    update: (id: string, data: any) => Promise<void>
    deleteById: (id: string) => Promise<void>
    toggleStatus: (id: string) => Promise<void>
}

export function TableProvidersSection(dataProvider: TableProvidersProps) {

    const [isUpdateOpen, setUpdateOpen] = useState<boolean>(false);
    const [isDeleteOpen, setDeleteOpen] = useState<boolean>(false);
    const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);

    if (dataProvider.data.length === 0) return <p>No providers found</p>
    return (
        <div className="overflow-x-auto">
            <table className="table table-xs">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Address</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        dataProvider.data.map(p => (
                            <tr key={p.id}>
                                <th>{p.id.substring(0, 8)}...</th>
                                <td>{p.name}</td>
                                <td>{p.address}</td>
                                <td>{p.phone}</td>
                                <td>{p.email}</td>
                                <td>
                                    <div className={`badge ${p.status === 'ACTIVE' ? 'badge-success' : 'badge-error'}`}>
                                        {p.status}
                                    </div>
                                </td>
                                <td className="flex gap-2">
                                    <button
                                        className="btn btn-warning btn-xs"
                                        onClick={() => {
                                            setSelectedProvider(p);
                                            setUpdateOpen(true);
                                        }}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className={`btn btn-xs ${p.status === 'ACTIVE' ? 'btn-secondary' : 'btn-accent'}`}
                                        onClick={() => dataProvider.toggleStatus(p.id)}
                                    >
                                        {p.status === 'ACTIVE' ? 'Desactivar' : 'Activar'}
                                    </button>

                                    <button
                                        className="btn btn-error btn-xs"
                                        onClick={() => {
                                            setSelectedProvider(p);
                                            setDeleteOpen(true);
                                        }}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

            <ModalComponent
                title="Actualizar proveedor"
                isOpen={isUpdateOpen}
                onClose={() => setUpdateOpen(false)}
            >
                {isUpdateOpen && selectedProvider && (
                    <UpdateProviderForm
                        provider={selectedProvider}
                        onClose={() => setUpdateOpen(false)}
                        onSubmit={async (data) => {
                            await dataProvider.update(selectedProvider.id, data)
                            setUpdateOpen(false)
                        }}
                    />
                )}
            </ModalComponent>

            <ModalComponent
                title="Eliminar proveedor"
                isOpen={isDeleteOpen}
                onClose={() => setDeleteOpen(false)}
            >
                <div className="space-y-4">
                    <p>
                        ¿Seguro que quieres eliminar el proveedor
                        <strong> {selectedProvider?.name}</strong>?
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
                                if (!selectedProvider) return
                                await dataProvider.deleteById(selectedProvider.id)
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
