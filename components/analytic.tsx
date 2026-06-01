import Link from "next/link";

interface AnalyticCardProps {
    title: string;
    value: number | string;
    link?: string;
}

function AnalyticCard({ title, value, link }: AnalyticCardProps){
    return(
        <div className="py-4 px-5 rounded-lg bg-white shadow-sm border">

            <div className="flex flex-col ">
                <p className="text-xl text-gray-500">{title}</p>
                <p className="text-4xl font-bold my-2">{value.toLocaleString()}</p>
                <Link href={link || "#"} className="py-2.5 px-5 text-center  mt-4 bg-black rounded-lg text-white  font-semibold text-lg">View Details</Link>
            </div>

        </div>
    )
}

export default AnalyticCard;