import { BellIcon } from "@heroicons/react/24/solid"

export default function Header() {
    return (
        <header
            className="flex justify-between items-center p-5 border-b border-gray-300"
        >
            <div className="flex justify-around items-center w-1/3">
                <h1
                    className="text-secondary text-2xl font-poppins"
                >JF Delivery Admin</h1>
                <h2
                    className="text-gray-800 text-lg font-poppins"
                >Painel Administrativo</h2>
            </div>
            <div className="flex items-center gap-7">
                <BellIcon className="size-6 text-yellow-500" />
                <div className="flex items-center gap-2">
                    <p
                        className="bg-primary rounded-full px-3 py-1.5 text-button font-poppins"
                    >A</p>
                    <p
                        className="text-secondary text-base font-inter"
                    >Admin</p>
                </div>
            </div>
        </header>
    )
}