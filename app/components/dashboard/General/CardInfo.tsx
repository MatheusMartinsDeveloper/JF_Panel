
export default function CardInfo({ title, info, color, icon }: any) {
    return (
        <div
            className="flex justify-between items-center w-full border border-gray-300 rounded-md p-5 bg-white"
        >
            <div className="flex flex-col gap-2">
                <h3
                    className="text-gray-700 text-sm font-inter"
                >{title}</h3>
                <span
                    className={`${color} text-2xl font-poppins`}
                >{info}</span>
            </div>
            <div>
                {icon}
            </div>
        </div>
    );
}