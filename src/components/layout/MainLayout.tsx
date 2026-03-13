import type { ReactNode } from "react";
import { SidebarComponent } from "../shared/SidebarComponent.tsx";

interface MainLayoutProps {
    children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="drawer lg:drawer-open min-h-screen bg-base-100">
            <input id="main-drawer" type="checkbox" className="drawer-toggle" />
            
            <div className="drawer-content flex flex-col overflow-hidden">
                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>

            <div className="drawer-side z-50">
                <label htmlFor="main-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                <SidebarComponent />
            </div>
        </div>
    );
}
