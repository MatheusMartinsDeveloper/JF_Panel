import Link from "next/link";
import { LockClosedIcon } from "@heroicons/react/24/solid";

export default function Home() {
  return (
    <div
      className="flex justify-center items-center w-full h-screen"
    >
      <div
        className="flex-col space-y-10"
      >
        <div
          className="text-center space-y-5"
        >
          <h1
            className={"text-primary text-6xl font-poppins"}
          >JF Delivery</h1>
          <p
            className="text-secondary text-lg font-inter"
          >Painel Administrativo</p>
        </div>      
        <div
          className="w-full"
        >
          <Link 
            href={"/login"}
            className="flex justify-center items-center gap-3 w-full p-5 rounded-2xl shadow-md shadow-gray-500 text-button font-poppins bg-primary transition-all delay-75 hover:scale-95"  
          >
            <LockClosedIcon className="size-5" />
            Acessar Painel
          </Link>
        </div>
      </div>
    </div>
  );
}