import { NavbarComponent } from "../components/shared/NavbarComponent.tsx";
import { ProductLayout } from "../components/layout/ProductLayout.tsx";
import { MainLayout } from "../components/layout/MainLayout.tsx";

export function ProductPage() {
    return (
        <MainLayout>
            <div className="flex flex-col w-full h-screen overflow-y-auto">
                <NavbarComponent title="Productos" />
                <main className="p-4">
                    <ProductLayout />
                </main>
            </div>
        </MainLayout>
    )
}
