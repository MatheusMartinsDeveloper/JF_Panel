import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function ProductCard({ name, category, details, price, status, statusColor }: any) {
    return (
        <div className="flex justify-between w-2/5 p-5 bg-white rounded-md border border-gray-300">
            <div className="flex flex-col justify-between gap-2 h-full">
                <h1
                    className="text-secondary text-lg font-poppins"
                >{name}</h1>
                <span
                    className="text-gray-700 text-sm font-inter"
                >{category}</span>
                <p
                    className="text-secondary text-sm font-inter text-ellipsis text-nowrap"
                >{details}</p>
                <div>
                    <span
                        className="text-green-500 text-lg font-poppins"
                    >{price}</span>
                </div>
            </div>
            <div className="flex flex-col justify-between">
                <span className={`p-2 rounded-full ${statusColor} text-xs text-center font-poppins`}>{status}</span>
                <div className="flex items-center gap-5">
                    <MdEdit className="size-10 text-blue-500 cursor-pointer rounded-full p-2 transition-all delay-75 hover:bg-blue-300" />
                    <MdDelete className="size-10 text-red-500 cursor-pointer rounded-full p-2 transition-all delay-75 hover:bg-red-300" />
                </div>
            </div>
        </div>
    );
}