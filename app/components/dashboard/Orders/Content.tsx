import CardInfo from "./CardInfo";
import Table from "./Table";

export default function Content() {
    return (
        <section className="flex flex-col gap-10 w-full p-5 bg-gray-100">
            <div>
                <h1
                    className="text-secondary text-2xl font-poppins"
                >Pedidos</h1>
                <p
                    className="text-gray-700 text-sm font-inter"
                >Gerencie todos os seus pedidos</p>
            </div>
            <div
                className="flex gap-5 w-full"
            >
                <CardInfo title={"Pedentes"} info={"12"} color="text-red-500" />
                <CardInfo title={"Preparando"} info={"8"} color="text-yellow-500" />
                <CardInfo title={"A caminho"} info={"5"} color="text-blue-500" />
                <CardInfo title={"Entregues"} info={"16"} color="text-green-500" />
            </div>
            <Table />
        </section>
    );
}