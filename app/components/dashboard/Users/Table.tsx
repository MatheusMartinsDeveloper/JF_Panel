import TableCard from "./TableCard";

export default function Table() {
    return (
        <div className="w-full bg-white border border-gray-300 rounded-md">
            <header className="flex justify-between items-center w-full p-3 bg-gray-100">
                <span className="text-secondary text-xs uppercase font-inter">Cliente</span>
                <span className="text-secondary text-xs uppercase font-inter">Contato</span>
                <span className="text-secondary text-xs uppercase font-inter">Pedidos</span>
                <span className="text-secondary text-xs uppercase font-inter">Total Gasto</span>
                <span className="text-secondary text-xs uppercase font-inter">Ultimo Pedido</span>
                <span className="text-secondary text-xs uppercase font-inter">Status</span>
                <span className="text-secondary text-xs uppercase font-inter">Ações</span>
            </header>
            <TableCard 
                name={"João Silva"}
                id={"1"}
                email={"joao@email.com"} 
                number={"(11) 99999-9999"}
                orders={"23"}
                spend={"567,00"}
                lastOrder={"2 dias"}
                status={"Ativo"}
            />
            <TableCard 
                name={"João Silva"}
                id={"1"}
                email={"joao@email.com"} 
                number={"(11) 99999-9999"}
                orders={"23"}
                spend={"567,00"}
                lastOrder={"2 dias"}
                status={"Ativo"}
            />
            <TableCard 
                name={"João Silva"}
                id={"1"}
                email={"joao@email.com"} 
                number={"(11) 99999-9999"}
                orders={"23"}
                spend={"567,00"}
                lastOrder={"2 dias"}
                status={"Ativo"}
            />
        </div>
    );
}