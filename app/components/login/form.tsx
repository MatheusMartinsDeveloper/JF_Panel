import Link from "next/link";

export default function Form() {
    return (
        <div
            className="flex-col items-center justify-center w-1/4 p-10 rounded-md bg-card"
        >
            <div className="flex flex-col gap-5 w-full">
                <div className="flex flex-col items-center gap-3">
                    <h2
                        className="text-black text-3xl font-poppins"
                    >JF Admin</h2>
                    <p
                        className="text-secondary text-base font-inter"
                    >Acesse o painel administrativo</p>
                </div>
                <form className="w-full">
                    <div className="flex flex-col items-center gap-5 w-full">
                        <div
                            className="flex flex-col w-full"
                        >
                            <label 
                                htmlFor="email"
                                className="text-secondary text-base font-inter"
                            >Email</label>
                            <input 
                                type="email" 
                                id="email"
                                className="border-2 border-gray-900 rounded-md py-2 px-5 outline-none focus:border-[#F15143] hover:border-[#F15143]"
                            />
                        </div>
                        <div
                            className="flex flex-col w-full"
                        >
                            <label 
                                htmlFor="password"
                                className="text-secondary text-base font-inter"    
                            >Senha</label>
                            <input 
                                type="text" 
                                id="password" 
                                className="border-2 border-gray-900 rounded-md py-2 px-5 outline-none focus:border-[#F15143] hover:border-[#F15143]"
                            />
                        </div>
                        <div className="flex justify-between items-center w-full">
                            <div className="flex items-center gap-3">
                                <input type="checkbox" name="" id="" />
                                <p
                                    className="text-secondary text-base font-inter"
                                >Lembra-me</p>
                            </div>
                            <p
                                className="text-primary text-base font-inter"
                            >Esqueceu a senha?</p>
                        </div>
                        <Link 
                            href={"/dashboard"}
                            className="w-full p-3 rounded-md bg-primary text-button text-base text-center uppercase font-poppins"    
                        >Entrar</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}