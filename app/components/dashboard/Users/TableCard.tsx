
export default function TableCard({ name, id, email, number, orders, spend, lastOrder, status }: any) {
    return (
        <div className="flex justify-between items-center w-full p-2">
            <div className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                    <span
                        className="text-secondary text-sm font-poppins"
                    >{name}</span>
                    <span
                        className="text-gray-700 text-sm font-inter"
                    >{id}</span>
                </div>
            </div>
            <div className="flex flex-col">
                <span
                    className="text-gray-700 text-sm font-inter"
                >{email}</span>
                <span
                    className="text-gray-700 text-sm font-inter"
                >{number}</span>
            </div>
            <div>
                <span
                    className="text-secondary text-sm font-poppins"
                >{orders}</span>
            </div>
            <div>
                <span
                    className="text-secondary text-sm font-poppins"
                >R$ {spend}</span>
            </div>
            <div>
                <span
                    className="text-gray-700 text-sm font-inter"
                >{lastOrder}</span>
            </div>
            <div>
                <span
                    className="px-4 py-2 rounded-full bg-green-300 text-green-700 text-sm font-inter"
                >{status}</span>
            </div>
            <div className="flex items-center gap-2">
                <span
                    className="text-primary text-sm font-inter cursor-pointer"
                >Ver</span>
                <span
                    className="text-blue-500 text-sm font-inter cursor-pointer"
                >Editar</span>
            </div>
        </div>
    )
}