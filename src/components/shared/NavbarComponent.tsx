interface NavbarProps {
    title: string
}

export function NavbarComponent({ title }: NavbarProps) {
    return (
        <div className="navbar bg-base-100 shadow-sm border-b border-base-300">
            <div className="flex-none lg:hidden">
                <label htmlFor="main-drawer" className="btn btn-square btn-ghost">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="inline-block h-6 w-6 stroke-current">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                </label>
            </div>
            
            <div className="flex-1">
                <a className="btn btn-ghost text-xl lg:ml-2">{ title }</a>
            </div>
            
            <div className="flex-none">
                {/* User profile or settings can go here */}
            </div>
        </div>
    )
}
