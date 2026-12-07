import ServiceCard from "./ServiceCard";

// Services Image Sources
import revisaoGeral from "./../../assets/imgs/revisao-geral.jpg";
import reparacaoPneus from "./../../assets/imgs/reparacao-pneus.jpg";
import ajusteTravoes from "./../../assets/imgs/ajuste-travoes.jpg";
import limpezaLubrificacao from "./../../assets/imgs/limpeza-lubrificacao.jpg";

export default function AvailbaleServices() {
    return (
        <div className="min-h-screen py-8 px-24 flex flex-col gap-4">
            <h2 className="text-4xl text-white font-medium">Serviços disponíveis</h2>
            <p className="text-white text-l">Diagnóstico rigoroso, afinacao mecanica e restauro integral com transparência de prazos e valores.</p>
            <div className="grid place-items-center grid-cols-3 gap-4">
                <ServiceCard title={"Revisão Geral"} description={"Inspeção completa da bicicleta, ajustes de transmissão, travões e aperto dos componentes para garantir segurança e bom desempenho."} price={850} imgSource={revisaoGeral} />
                <ServiceCard title={"Reparação de Pneus"} description={"Reparação de furos, substituição de câmaras de ar e verificação da pressão para uma pedalada segura e confortável."} price={250} imgSource={reparacaoPneus} />
                <ServiceCard title={"Ajuste de Travões"} description={"Regulagem dos travões, alinhamento das pastilhas e verificação do sistema de frenagem para maior controlo e segurança."} price={350} imgSource={ajusteTravoes} />
                {/* <ServiceCard title={"Limpeza e Lubrificação"} description={"Limpeza e lubrificação dos componentes para garantir o desempenho e a durabilidade da bicicleta."} price={150} imgSource={limpezaLubrificacao} /> */}
            </div>
        </div>
    )
}