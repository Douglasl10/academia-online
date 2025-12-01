"use client"

import PlanCard from "./plan-card"

const plans = [
    {
        id: 1,
        name: "Plano basico",
        price: "R$ 69,90",
        description: "Ideal para iniciantes",
        features: [
            "Acesso á plataforma",
            "1 treino personalizado por mês",
            "Acompanhamento basico",
            "Comunidade exclusiva"
        ],
        highlighted: false,
    },

    {
        id: 2,
        name: "PLano Premium",
        price: "R$109,90",
        description: "Mais treinos, mais resultados",
        features: [
            "Acesso á plataforma",
            "4 treinos personalizados por mês",
            "Acompanhamento Detalhado",
            "Comunidade exclusiva",
            "Dicas nutricionais"
        ],
        highlighted: true
    },
    {
        id: 3,
        name: "Plano VIP+",
        price: "169,90",
        description: "Maximo suporte e resultados",
        features: [
            "Acesso á plataforma",
            "treinos ilimitados",
            "Aompanhamento profissional",
            "Comunidade exclusiva",
            "Dicas nutricionais",
            "Consulta mensal com professor",
            "Suplementos",
            "Acesso a qualquer academia LifeFit"
        ],
        highlighted: false,
    },
]


export default function PlansSection() {
    return (
        <section className="py-20 px-4 bg-gray-50" id="planos">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4">
                    Nossos planos
                </h2>
                <p className="text-center text-gray-600 mb-12">
                    Escolha o plano perfeito para seus objetivos.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                   {plans.map((plan) => (
                    <PlanCard key={plan.id} plan={plan} />
                   ))}
                </div>
            </div>
        </section>
    )
}