import {UseProviders} from "../../hooks/UseProviders.ts";
import {LoadingSpinnerComponent} from "../shared/LoadingSpinnerComponent.tsx";
import {TableProvidersSection} from "../section/TableProvidersSection.tsx";
import {CreateProviderForm} from "../section/CreateProviderForm.tsx";
import {ModalComponent} from "../ui/ModalComponent.tsx";
import {useState} from "react";

export function ProviderLayout() {
    const {providers, loading, error, create, update, deleteById, toggleStatus} = UseProviders()
    const [isCreateOpen, setCreateOpen] = useState<boolean>(false);

    if (loading) return (
        <div className="flex justify-center items-center h-[calc(100vh-64px)] w-full">
            <LoadingSpinnerComponent />
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center h-[calc(100vh-64px)] w-full">
            <h2>{error}</h2>
        </div>
    );

    return (
        <div className="flex w-full h-auto">
            <div className="w-full">
                <section className="p-4">
                    <div className="container mx-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-2xl font-bold">Gestión de Proveedores</h1>

                            <button
                                className="btn btn-primary"
                                onClick={() => setCreateOpen(true)}
                            >
                                Crear proveedor
                            </button>
                        </div>
                        <div className="bg-base-100 rounded-lg shadow-md p-4">
                           <TableProvidersSection 
                                data={providers} 
                                update={update} 
                                deleteById={deleteById}
                                toggleStatus={toggleStatus}
                            />
                        </div>
                    </div>
                </section>
            </div>

            <ModalComponent
                title="Crear proveedor"
                isOpen={isCreateOpen}
                onClose={() => setCreateOpen(false)}
            >
                <CreateProviderForm
                    onClose={() => setCreateOpen(false)}
                    onSubmit={ async (data) => {
                        await create(data);
                        setCreateOpen(false);
                    }}
                />
            </ModalComponent>
        </div>
    )
}
