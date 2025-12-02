
export default function LastOrders() {
    return (
        <div className="flex flex-col gap-5 w-1/2 p-5 border border-gray-300 rounded-md bg-white">
            <h3
                className="text-secondary text-lg font-inter"
            >Pedidos Recentes</h3>
            <div className="w-full">
                <div className="flex justify-between items-center w-full p-3 rounded-md bg-gray-200">
                    <div className="flex flex-col">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1234</span>
                        <span
                            className="text-gray-700 font-inter"
                        >João Silva</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 45,90</span>
                        <span
                            className="px-3 py-1 rounded-full bg-green-200 text-green-700 text-xs font-inter"
                        >Entregue</span>
                    </div>
                    <span
                        className="text-gray-700 text-sm font-inter"
                    >14:30</span>
                </div>
            </div>
            <div className="w-full">
                <div className="flex justify-between items-center w-full p-3 rounded-md bg-gray-200">
                    <div className="flex flex-col">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1235</span>
                        <span
                            className="text-gray-700 font-inter"
                        >Maria Santos</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 32,50</span>
                        <span
                            className="px-3 py-1 rounded-full bg-yellow-200 text-yellow-700 text-xs font-inter"
                        >Preparando</span>
                    </div>
                    <span
                        className="text-gray-700 text-sm font-inter"
                    >14:25</span>
                </div>
            </div>
            <div className="w-full">
                <div className="flex justify-between items-center w-full p-3 rounded-md bg-gray-200">
                    <div className="flex flex-col">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1236</span>
                        <span
                            className="text-gray-700 font-inter"
                        >Pedro Costa</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 67,80</span>
                        <span
                            className="px-3 py-1 rounded-full bg-blue-200 text-blue-700 text-xs font-inter"
                        >A caminho</span>
                    </div>
                    <span
                        className="text-gray-700 text-sm font-inter"
                    >14:20</span>
                </div>
            </div>
            <div className="w-full">
                <div className="flex justify-between items-center w-full p-3 rounded-md bg-gray-200">
                    <div className="flex flex-col">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1237</span>   
                        <span
                            className="text-gray-700 font-inter"
                        >Ana Oliveira</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 28,90</span>
                        <span
                            className="px-3 py-1 rounded-full bg-red-200 text-red-700 text-xs font-inter"
                        >Pedente</span>
                    </div>
                    <span
                        className="text-gray-700 text-sm font-inter"
                    >14:15</span>
                </div>
            </div>
        </div>
    )
}