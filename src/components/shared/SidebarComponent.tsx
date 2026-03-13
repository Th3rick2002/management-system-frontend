import { NavLink } from "react-router";

export function SidebarComponent() {
    return (
        <aside className="w-64 bg-base-200 h-full shadow-xl">
            <div className="p-4 border-b border-base-300">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <span className="text-primary">📦</span> System Management
                </h2>
            </div>
            <nav className="p-4">
                <ul className="menu menu-md w-full p-0 gap-2">
                    <li>
                        <label htmlFor="main-drawer" className="p-0">
                            <NavLink 
                                to="/provider" 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 p-3 rounded-lg transition-colors w-full ${
                                        isActive ? 'bg-primary text-primary-content font-bold' : 'hover:bg-base-300'
                                    }`
                                }
                            >
                                <span className="text-lg">🏢</span> Proveedores
                            </NavLink>
                        </label>
                    </li>
                    <li>
                        <label htmlFor="main-drawer" className="p-0">
                            <NavLink 
                                to="/product" 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 p-3 rounded-lg transition-colors w-full ${
                                        isActive ? 'bg-primary text-primary-content font-bold' : 'hover:bg-base-300'
                                    }`
                                }
                            >
                                <span className="text-lg">🛍️</span> Productos
                            </NavLink>
                        </label>
                    </li>
                </ul>
            </nav>
            <div className="absolute bottom-4 left-4 right-4">
                <div className="card bg-base-100 shadow-sm p-4">
                    <p className="text-xs text-base-content/60">© 2026 Management System</p>
                </div>
            </div>
        </aside>
    );
}
