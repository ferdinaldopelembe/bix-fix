import Header from "./Header";

export default function HeroSection() {
    return (
        <div className="bg-red-300 h-(calc(100dvh))">
            < Header/>
            <div className="max-w-[60vw] h-full">
                <h2 className="text-6xl text-white">Transformamos e restauramos bicicletas com engenharia e precisao</h2>
                <p className="text-white text-xl">Da recuperacao de clássicas à montagem de alta perfomance, cuidamos de cada peça ao milímetro.</p>
            </div>
        </div>
    )
}