import RankClientsCard from "./RankClientsCard";

export default function RankClients() {
    return (
        <div className='flex flex-col gap-5 w-1/2 p-10 border border-gray-300 rounded-md bg-white'>
            <h3
                className="text-secondary text-lg font-inter"
            >Top Clientes</h3>
            <div className="flex flex-col gap-5 w-full">
                <RankClientsCard 
                    image={"A"}
                    name={"Ana Oliveira"}
                    orders={"31"}
                    money={"800,30"}
                    rank={"#1"}
                    color={"text-yellow-500"}
                />
                <RankClientsCard 
                    image={"J"}
                    name={"João Silva"}
                    orders={"23"}
                    money={"567,30"}
                    rank={"#2"}
                    color={"text-gray-300"}
                />
                <RankClientsCard 
                    image={"M"}
                    name={"Maria Santos"}
                    orders={"15"}
                    money={"300,30"}
                    rank={"#3"}
                    color={"text-orange-700"}
                />
            </div>
        </div>
    );
}