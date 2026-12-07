import { ButtonLink } from "./ButtonLink";
import * as Icons from "lucide-react";

export default function ServiceCard({ title, description, imgSource, price = null, href = "#"}) {
    return (
       <div className="bg-(--secondary) p-4 rounded-(--rounded-sm) flex flex-col gap-4">

            <div className={`rounded-(--rounded-sm) bg-cover bg-center aspect-square`} style={{ backgroundImage: `url('${imgSource}')` }}></div>

            <div className="flex flex-col h-32 overflow-hidden">
                <h3 className="text-white text-xl font-medium line-clamp-1">{title}</h3>
                <p className="text-[#ffffff7e] text-lg line-clamp-3">{description}</p>
            </div>

            <div className="flex flex-row justify-between items-center">
                {price && 
                    <div className="flex flex-col ">
                        <span className="text-white text-[12px]">PREÇO</span>
                        <span className="text-white text-lg">{price.toFixed(2)} MZN</span>
                    </div>}
                <ButtonLink variant={"primary"} label={"Adicionar"} href={href} icon={<Icons.ShoppingBag size={18} />} />
            </div>

       </div> 
    )
}