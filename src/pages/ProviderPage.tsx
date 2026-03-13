import {NavbarComponent} from "../components/shared/NavbarComponent.tsx";
import {ProviderLayout} from "../components/layout/ProviderLayout.tsx";

export function ProviderPage() {
    return (
        <div className="flex flex-col w-full h-screen">
            <NavbarComponent title="Proveedores" />
            <main>
                <ProviderLayout />
            </main>
        </div>
    )
}