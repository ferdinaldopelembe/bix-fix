import Header from "./Header";
import { ButtonLink } from "./ButtonLink";
import heroBg from "./../../assets/imgs/hero-bg.png";
import * as Icons from "lucide-react";

export default function HeroSection() {
    return (
        <div
            className="min-h-screen py-8 pb-12 px-24 h-full flex flex-col justify-between bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
            >
            < Header/>
            <div className="max-w-250 gap-y-4 flex flex-col">
                <h2 className="text-7xl text-white font-medium">Transformamos e restauramos bicicletas com engenharia e precisão.</h2>
                <p className="text-white text-xl">Da recuperação de clássicas à montagem de alta perfomance, cuidamos de cada peça ao milímetro.</p>
                <div className="pt-8 flex flex-row bg-transparent gap-4">
                    <ButtonLink variant={"primary"} label={"Contacte-nos"} big={true} icon={<Icons.Phone />} />
                    <ButtonLink variant={"bordered"} label={"Saiba mais"} big={true} icon={<Icons.Info />} />
                </div>
            </div>
        </div>
    )
}