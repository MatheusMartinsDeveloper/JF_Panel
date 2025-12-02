
export default function Table() {
    return (
        <div className="w-full bg-white border border-gray-300 rounded-md">
            <header className="flex justify-between items-center w-full p-3 bg-gray-100">
                <span className="text-secondary text-xs uppercase font-inter">Pedido</span>
                <span className="text-secondary text-xs uppercase font-inter">Cliente</span>
                <span className="text-secondary text-xs uppercase font-inter">Items</span>
                <span className="text-secondary text-xs uppercase font-inter">Total</span>
                <span className="text-secondary text-xs uppercase font-inter">Status</span>
                <span className="text-secondary text-xs uppercase font-inter">Ações</span>
            </header>
            <div className="flex flex-col w-full">
                <div className="flex justify-between items-center w-full p-3 border-b border-gray-200">
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1234</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >14:30</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >João Silva</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >Rua das Flores, 123</span>
                    </div>
                    <div>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >2x X-Tudo 1x Coca-Cola 2L</span>
                    </div>
                    <div>
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 45,90</span>
                    </div>
                    <div>
                        <span
                            className="px-3 py-1 rounded-full bg-green-200 text-green-700 text-xs font-inter"
                        >Entregue</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span
                            className="text-primary text-sm font-inter"
                        >Ver</span>
                        <span
                            className="text-blue-500 text-sm font-inter"
                        >Editar</span>
                    </div>
                </div>
                <div className="flex justify-between items-center w-full p-3 border-b border-gray-200">
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1235</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >14:25</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >Maria Santos</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >Av. Principal, 456</span>
                    </div>
                    <div>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >2x X-Tudo 1x Coca-Cola 2L</span>
                    </div>
                    <div>
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 32,50</span>
                    </div>
                    <div>
                        <span
                            className="px-3 py-1 rounded-full bg-yellow-200 text-yellow-700 text-xs font-inter"
                        >Preparando</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span
                            className="text-primary text-sm font-inter"
                        >Ver</span>
                        <span
                            className="text-blue-500 text-sm font-inter"
                        >Editar</span>
                    </div>
                </div>
                <div className="flex justify-between items-center w-full p-3 border-b border-gray-200">
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1236</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >14:20</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >Pedro Costa</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >Rua do Comércio, 789</span>
                    </div>
                    <div>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >2x X-Tudo 1x Coca-Cola 2L</span>
                    </div>
                    <div>
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 67,80</span>
                    </div>
                    <div>
                        <span
                            className="px-3 py-1 rounded-full bg-blue-200 text-blue-700 text-xs font-inter"
                        >A caminho</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span
                            className="text-primary text-sm font-inter"
                        >Ver</span>
                        <span
                            className="text-blue-500 text-sm font-inter"
                        >Editar</span>
                    </div>
                </div>
                <div className="flex justify-between items-center w-full p-3 border-b border-gray-200">
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >#1237</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >14:15</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span
                            className="text-secondary text-sm font-poppins"
                        >Ana Oliveira</span>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >Rua Nova, 321</span>
                    </div>
                    <div>
                        <span
                            className="text-gray-700 text-sm font-inter"
                        >2x X-Tudo 1x Coca-Cola 2L</span>
                    </div>
                    <div>
                        <span
                            className="text-secondary text-sm font-poppins"
                        >R$ 28,90</span>
                    </div>
                    <div>
                        <span
                            className="px-3 py-1 rounded-full bg-red-200 text-red-700 text-xs font-inter"
                        >Pedente</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span
                            className="text-primary text-sm font-inter"
                        >Ver</span>
                        <span
                            className="text-blue-500 text-sm font-inter"
                        >Editar</span>
                    </div>
                </div>
            </div>
        </div>
    );
}