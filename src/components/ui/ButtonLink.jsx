export function ButtonLink({label, href, variant, big = false, icon = null}) {
    return (
        // beside de primary variant we have the full-rounded-bordered button called bordered, that is used in the header component
        // <button className={`px-6 py-2 rounded-(--rounded-sm) ${variant === "primary" ? "hover:text-[#111] bg-(--primary) font-medium text-black" : "hover:text-gray-300 bg-transparent text-(--white)"}`}>
        //     <a href={href}>{label}</a>
        // </button>
        <button className = { `px-8 py-2 rounded-(--rounded-sm) cursor-pointer
                ${big && "px-12 py-4 text-xl"} 
                ${variant === "bordered" && "border-2 border-amber-50 bg-transparent text-white"} 
                ${variant === "primary" && "font-medium text-black hover:text-[#111] bg-(--primary)"}
                ${variant == "secondary" && "text-white bg-transparent"}
                ${icon && "flex flex-row gap-2 items-center"}
                `}
        >
            {icon && icon}
            <a href={href}>{label}</a>
        </button>
    )
}