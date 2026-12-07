import { ButtonLink } from "./ButtonLink";

export default function Header() {
    return (
        <div className="flex flex-row gap-2 justify-between">
            <div>
                <ButtonLink label={"Inicio"} href={"#"} />
                <ButtonLink label={"Serviços"} href={"#"} />
                <ButtonLink label={"Sobre nós"} href={"#"} />
                <ButtonLink label={"Contactos"} href={"#"} />
            </div>
            <ButtonLink primary={true} label={"Comprar peças"} href={"#"} />
        </div>
    )
}