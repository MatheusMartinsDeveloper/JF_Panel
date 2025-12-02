import { FaMedal } from "react-icons/fa6";

export default function RankClientsCard({ image, name, orders, money, rank, color }: any) {
    return (
        <div className="flex justify-between items-center p-5 rounded-md bg-gray-100">
            <div className="flex items-center gap-5">
                <span
                    className="px-3.5 py-2 rounded-full  bg-primary text-white text-sm font-poppins"
                >{image}</span>
                <div className="flex flex-col items-center">
                    <span
                        className="text-secondary text-sm font-poppins"
                    >{name}</span>
                    <span
                        className="text-gray-700 text-sm font-inter"
                    >{orders} pedidos</span>
                </div>
            </div>
            <div className="flex flex-col items-center gap-2">
                <span
                    className="text-green-500 text-sm font-poppins"
                >R$ {money}</span>
                <div className="flex items-center gap-2">
                    <FaMedal className={`${color}`} />
                    <span
                        className="text-secondary text-sm font-inter"
                    >{rank}</span>
                </div>
            </div>
        </div>
    );
}