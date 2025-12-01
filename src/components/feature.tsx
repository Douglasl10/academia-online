export default function Feature() {
    const features = [
        {
            icon: "📱",
            title: "Acesso em Qualquer lugar",
            description: "Use em seu celular, tablet ou computador"
        },
        {
            icon: "👨‍🏫",
            title: "Treinos Personalizados",
            description: "Treinos personalizados para atingir seus objetivos"
        },
        {
            icon: "📊",
            title: "Acompanhamento Personalizado",
            description: "Acompanhamento personalizado para monitorar seus progressos"
        },
        {
            icon: "💬",
            title: "Suporte ao Cliente",
            description: "Suporte ao cliente 24/7 para qualquer dúvida"
        }
    ]

    return (
        <section className="py-20 px-4 bg-white" id="recursos">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold">
                    Por que escolher a LifeFit?
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="text-center p-6 rounded-lg hover:bg-gray-50 transition">
                            <div className="text-5xl mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}