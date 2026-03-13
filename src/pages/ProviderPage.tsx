import { NavbarComponent } from "../components/shared/NavbarComponent.tsx";
import { ProviderLayout } from "../components/layout/ProviderLayout.tsx";
import { MainLayout } from "../components/layout/MainLayout.tsx";

export function ProviderPage() {
    return (
        <MainLayout>
            <div className="flex flex-col w-full h-screen overflow-y-auto">
                <NavbarComponent title="Proveedores" />
                <main className="p-4">
                    <ProviderLayout />
                </main>
            </div>
        </MainLayout>
    )
}
