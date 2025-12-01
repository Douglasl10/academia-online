import Link from "next/link"
import { Button } from "./ui/button"


interface Plan {
    id: number,
    name: string,
    description: string,
    price: string,
    features: string[],
    highlighted?: boolean
}

interface PlanCardProps {
    plan: Plan
}

export default function PlanCard({ plan }: PlanCardProps) {
    return (
        <div className={`rounded-lg p-8 transition transform hover:scale-105 ${plan.highlighted ? "bg-black text-white shadow-2xl border-2 border-red-500 scale-105" :
                "bg-white border border-gray-200 shadow"
            }`}>
            {plan.highlighted && (
                <div className="bg-red-500 text-white px-4 py-1 rounded-full inline-block text-sm font-bold mb-4">
                    MAIS POPULAR
                </div>
            )}

            <h3 className="text-2xl font-bold mb-2">
                {plan.name}
            </h3>
            <p className={plan.highlighted ? "text-red-300" : "text-gray-600"}>
                {plan.description}
            </p>

            <div className="text-4xl font-bold my-6 text-red-500">
                {plan.price}
            </div>
            <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                        <span className="text-red-500">✓</span>
                        {feature}
                    </li>
                ))}
            </ul>

            <Link href="/login" className="w-full block">
                <Button className={`w-full py-6 text-lg font-bold ${plan.highlighted ? "bg-red-500 hover:bg-red-600 text-white" : "bg-black hover:bg-gray-800 text-white"
                    }`}>
                    Começar Agora
                </Button>
            </Link>
        </div>
    )
}
