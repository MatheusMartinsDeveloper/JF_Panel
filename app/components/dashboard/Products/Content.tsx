import CardInfo from "./CardInfo";
import ProductCard from "./ProductCard";
import NewProduct from "./NewProduct";

export default function Content() {
    return (
        <section className="flex flex-col gap-10 w-full p-5 bg-gray-100 ">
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
                <CardInfo title={"Total de Produtos"} info={"45"} color="text-black" />
                <CardInfo title={"Disponíveis"} info={"36"} color="text-green-500" />
                <CardInfo title={"Baixo Estoque"} info={"3"} color="text-yellow-500" />
                <CardInfo title={"Indisponíveis"} info={"9"} color="text-red-500" />
            </div>
            <div className="flex flex-wrap w-full gap-5">
                <ProductCard 
                    name={"X-Burguer"} 
                    category={"Lanches"} 
                    details={"Pão, Presunto, Mussarela, Hamburguer"} 
                    price={"R$ 18,00"} 
                    status={"Disponível"} 
                    statusColor={"text-green-500 bg-green-200"} 
                />
                <ProductCard 
                    name={"X-Bacon"} 
                    category={"Lanches"} 
                    details={"Pão, Presunto, Mussarela, Hamburguer"} 
                    price={"R$ 21,00"} 
                    status={"Disponível"} 
                    statusColor={"text-green-500 bg-green-200"} 
                />
                <ProductCard 
                    name={"Fritas Completa"} 
                    category={"Porções"} 
                    details={"Batata, Cheddar, Catupiry e Bacon"} 
                    price={"R$ 30,00"} 
                    status={"Baixo Estoque"} 
                    statusColor={"text-yellow-500 bg-yellow-200"} 
                />
                <ProductCard 
                    name={"Contra Filé"} 
                    category={"Porções"} 
                    details={"Contra Filé acebolado e mandioca"} 
                    price={"R$ 65,00"} 
                    status={"Indiponível"} 
                    statusColor={"text-red-500 bg-red-200"} 
                />
            </div>
            <div>
                <NewProduct />
            </div>
        </section>
    );
}