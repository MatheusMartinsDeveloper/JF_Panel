import CardInfo from "./CardInfo"
import Table from "./Table"
import Chart from "./Chart"
import RankClients from "./RankClients"

export default function Content() {
    return (
        <section className="flex flex-col gap-10 w-full p-5 bg-gray-100 ">
            <div>
                <h1
                    className="text-secondary text-2xl font-poppins"
                >Usuários</h1>
                <p
                    className="text-gray-700 text-sm font-inter"
                >Gerencie seus Clientes</p>
            </div>
            <div className="flex gap-5 w-full">
                <CardInfo
                    title={"Total de Usuários"}
                    info={"64"}
                    color={"text-black"}
                />
                <CardInfo
                    title={"Usuários Ativos"}
                    info={"62"}
                    color={"text-black"}
                />
                <CardInfo
                    title={"Novos este mês"}
                    info={"64"}
                    color={"text-green-500"}
                />
                <CardInfo
                    title={"Receita Total"}
                    info={"R$ 4.300"}
                    color={"text-green-500"}
                />
            </div>
            <Table />
            <div className="flex gap-5 w-full">
                <Chart />
                <RankClients />
            </div>
        </section>
    )
}