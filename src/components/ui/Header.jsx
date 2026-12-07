import { ButtonLink } from "./ButtonLink";
import * as Icons from "lucide-react";

export default function Header() {
    return (
        <div className="flex flex-row gap-2 justify-between">
            <div>
                <ButtonLink variant={"secondary"} label={"Inicio"} href={"#"} />
                <ButtonLink variant={"secondary"} label={"Serviços"} href={"#"} />
                <ButtonLink variant={"secondary"} label={"Sobre nós"} href={"#"} />
                <ButtonLink variant={"secondary"} label={"Contactos"} href={"#"} />
            </div>
            <ButtonLink variant={"primary"} label={"Comprar peças"} icon={<Icons.ShoppingBag size={18} />} href={"#"} />
        </div>
    )
}