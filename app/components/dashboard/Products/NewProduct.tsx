
export default function NewProduct() {
    return (
        <section className="flex flex-col gap-10 w-full p-5 border border-gray-300 rounded-md bg-white">
            <div>
                <h1
                    className="text-secondary text-2xl font-poppins"
                >Adicionar novo Produto</h1>
            </div>
            <div className="flex flex-col gap-5 w-full">
                <div className="flex justify-between w-full">
                    <div className="flex justify-between gap-3 w-full">
                        <div className="flex flex-col w-full">
                            <label 
                                htmlFor="name"
                                className="text-secondary text-base font-inter"
                            >Nome do Produto</label>
                            <input 
                                type="text" 
                                id="name" 
                                placeholder="Ex: X-Bacon"
                                className="p-3 border-2 border-gray-300 rounded-md outline-none hover:border-[#F15143] focus:border-[#F15143]"    
                            />
                        </div>
                        <div className="flex flex-col w-full">
                            <label 
                                htmlFor="category"
                                className="text-secondary text-base font-inter"    
                            >Categoria</label>
                            <select 
                                name="category" 
                                id="category" 
                                className="p-3 border-2 border-gray-300 rounded-md outline-none hover:border-[#F15143] focus:border-[#F15143]" 
                            >
                                <optgroup>
                                    <option value="">Lanches</option>
                                    <option value="">Porções</option>
                                    <option value="">Sobremesas</option>
                                    <option value="">Refrigerantes</option>
                                </optgroup>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between w-full">
                    <div className="flex justify-between gap-3 w-full">
                        <div className="flex flex-col w-full">
                            <label 
                                htmlFor="price"
                                className="text-secondary text-base font-inter"    
                            >Preço</label>
                            <input 
                                type="text" 
                                id="price"
                                placeholder="Ex: R$ 0,00" 
                                className="p-3 border-2 border-gray-300 rounded-md outline-none hover:border-[#F15143] focus:border-[#F15143]"     
                            />
                        </div>
                        <div className="flex flex-col w-full">
                            <label 
                                htmlFor="status"
                                className="text-secondary text-base font-inter"
                            >Status</label>
                            <select 
                                name="status" 
                                id="status"
                                className="p-3 border-2 border-gray-300 rounded-md outline-none hover:border-[#F15143] focus:border-[#F15143]"     
                            >
                                <optgroup>
                                    <option value="">Disponível</option>
                                    <option value="">Baixo Estoque</option>
                                    <option value="">Indisponível</option>
                                </optgroup>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col w-full">
                    <label 
                        htmlFor="description"
                        className="text-secondary text-base font-inter"    
                    >Descrição</label>
                    <textarea  
                        name="description" 
                        id="description"
                        placeholder="Descreva o Produto..."
                        className="p-3 border-2 border-gray-300 rounded-md outline-none hover:border-[#F15143] focus:border-[#F15143]"   
                    ></textarea>
                </div>
                <div className="flex justify-end">
                    <span
                        className="p-4 rounded-md bg-primary text-button text-base font-poppins cursor-pointer transition-all delay-75 hover:scale-95"
                    >Adicionar Produto</span>
                </div>
            </div>
        </section>
    );
}