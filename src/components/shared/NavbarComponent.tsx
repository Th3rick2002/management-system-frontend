interface NavbarProps {
    title: string
}

export function NavbarComponent(data: NavbarProps) {
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <a className="btn btn-ghost text-xl">{ data.title }</a>
        </div>
    )
}