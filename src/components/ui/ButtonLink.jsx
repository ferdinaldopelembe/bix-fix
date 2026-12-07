export function ButtonLink({label, href, primary = false}) {
    return (
        <button className={`px-6 py-2 rounded-(--rounded-sm) ${primary ? "hover:text-[#111] bg-(--primary) font-medium text-black" : "hover:text-gray-300 bg-transparent text-(--white)"}`}>
            <a href={href}>{label}</a>
        </button>
    )
}