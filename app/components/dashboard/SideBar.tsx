"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChartBar } from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";
import { IoFastFood } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { CiLogout } from "react-icons/ci";

export default function SideBar() {
    const pathname = usePathname();

    return (
        <section className="flex flex-col justify-between py-5 w-1/6 h-full">
            <div className="flex flex-col items-center w-full">
                <div className={`flex justify-center items-center gap-2 w-full p-3 ${pathname == "/dashboard" ? "bg-primary-light border-r-2 border-[#F15143]" : ""}`}>
                    <Link 
                        href={"/dashboard"}
                        className={`flex justify-center items-center gap-2 w-full text-base font-poppins ${pathname == "/dashboard" ? "text-primary" : "text-secondary"}`}
                    >
                        <FaChartBar className={`${pathname == "/dashboard" ? "text-primary" : "text-secondary"}`} />
                        Dashboard
                    </Link>
                </div>
                <div className={`flex justify-center items-center gap-2 w-full p-3 ${pathname == "/dashboard/pedidos" ? "bg-primary-light border-r-2 border-[#F15143]" : ""}`}>
                    <Link 
                        href={"/dashboard/pedidos"}
                        className={`flex justify-center items-center gap-2 w-full text-base font-poppins ${pathname == "/dashboard/pedidos" ? "text-primary" : "text-secondary"}`}
                    >
                        <MdDeliveryDining className={`${pathname == "/dashboard/pedidos" ? "text-primary" : "text-secondary"}`} />
                        Pedidos
                    </Link>
                </div>
                <div className={`flex justify-center items-center gap-2 w-full p-3 ${pathname == "/dashboard/produtos" ? "bg-primary-light border-r-2 border-[#F15143]" : ""}`}>
                    <Link 
                        href={"/dashboard/produtos"}
                        className={`flex justify-center items-center gap-2 w-full text-base font-poppins ${pathname == "/dashboard/produtos" ? "text-primary" : "text-secondary"}`}
                    >
                        <IoFastFood className={`${pathname == "/dashboard/produtos" ? "text-primary" : "text-secondary"}`} />
                        Produtos
                    </Link>
                </div>
                <div className={`flex justify-center items-center gap-2 w-full p-3 ${pathname == "/dashboard/usuarios" ? "bg-primary-light border-r-2 border-[#F15143]" : ""}`}>
                    <Link 
                        href={"/dashboard/usuarios"}
                        className={`flex justify-center items-center gap-2 w-full text-base font-poppins ${pathname == "/dashboard/usuarios" ? "text-primary" : "text-secondary"}`}
                    >
                        <FaUser className={`${pathname == "/dashboard/usuarios" ? "text-primary" : "text-secondary"}`} />
                        Usuários
                    </Link>
                </div>
            </div>
            <div className="w-full">
                <Link
                    href={"/login"}
                    className="flex justify-center items-center gap-2 w-full p-3 text-base font-poppins hover:text-[#F15143] hover:bg-[#ff7a6b57] hover:border-r-2 hover:border-[#F15143]"
                >
                    <CiLogout />
                    Sair
                </Link>
            </div>
        </section>
    )
}