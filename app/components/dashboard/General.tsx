import CardInfo from "./General/CardInfo";
import Chart from "./General/Chart";
import LastOrders from "./General/LastOrders";
import { FaBox } from "react-icons/fa";
import { IoIosCash } from "react-icons/io";
import { IoFastFood } from "react-icons/io5";
import { FaUsers } from "react-icons/fa";


export default function General() {
    return (
        <section className="flex flex-col gap-10 w-full p-5 bg-gray-100">
            <div>
                <h1
                    className="text-secondary text-2xl font-poppins"
                >Dashboard</h1>
                <p
                    className="text-gray-700 text-sm font-inter"
                >Visão geral do seu negócio</p>
            </div>
            <div
                className="flex gap-5 w-full"
            >
                <CardInfo title={"Pedidos Hoje"} info={"24"} color={"text-green-500"} icon={<FaBox className="text-gray-700 size-7" />} />
                <CardInfo title={"Receita Hoje"} info={"R$ 484,73"} color={"text-green-500"} icon={<IoIosCash className="text-gray-700 size-7" />} />
                <CardInfo title={"Produtos Ativos"} info={"45"} icon={<IoFastFood className="text-gray-700 size-7" />} />
                <CardInfo title={"Clientes Ativos"} info={"113"} icon={<FaUsers className="text-gray-700 size-7" />} />
            </div>
            <div className="flex justify-between gap-5 w-full">
                <Chart />
                <LastOrders />
            </div>
        </section>
    );
}