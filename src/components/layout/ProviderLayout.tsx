import {UseProviders} from "../../hooks/UseProviders.ts";
import {LoadingSpinnerComponent} from "../shared/LoadingSpinnerComponent.tsx";
import {TableProvidersSection} from "../section/TableProvidersSection.tsx";
import {CreateProviderForm} from "../section/CreateProviderForm.tsx";
import {ModalComponent} from "../ui/ModalComponent.tsx";
import {useState} from "react";

export function ProviderLayout() {
    const {providers, loading, error, create, update, deleteById} = UseProviders()
    const [isCreateOpen, setCreateOpen] = useState<boolean>(false);

    if (loading) return (
        <div className="flex justify-center items-center h-screen w-full">
            <LoadingSpinnerComponent />
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center h-screen w-full">
            <h2>{error}</h2>
        </div>
    );

    return (
        <div className="flex w-full -h-auto">
            <div className="w-full">
                <section className="p-2">
                    <div className="container mx-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-2xl font-bold mb-4">Proveedores</h1>

                            <button
                                className="btn btn-primary"
                                onClick={() => setCreateOpen(true)}
                            >
                                Crear proveedor
                            </button>
                        </div>
                        <div className="rounded-lg shadow-md">
                           <TableProvidersSection data={providers} update={update} deleteById={deleteById}/>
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
                    onSubmit={ async (data) => {
                        await create(data);
                        setCreateOpen(false);
                    }}
                />
            </ModalComponent>
        </div>
    )
}