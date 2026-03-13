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
            <h2 className="text-xl font-semibold text-error">{error}</h2>
        </div>
    );

    return (
        <div className="flex w-full h-auto">
            <div className="w-full">
                <section className="p-3 md:p-6">
                    <div className="container mx-auto">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <h1 className="text-2xl font-bold">Gestión de Proveedores</h1>

                            <button
                                className="btn btn-primary w-full sm:w-auto"
                                onClick={() => setCreateOpen(true)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                </svg>
                                Crear proveedor
                            </button>
                        </div>
                        <div className="bg-base-100 rounded-xl shadow-lg border border-base-300 overflow-hidden">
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
