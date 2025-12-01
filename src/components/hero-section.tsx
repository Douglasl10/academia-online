import Link from "next/link";
import { Button } from "./ui/button";

export default function HeroSection() {
    return (
        <section className="bg-black text-white py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                    Transforme seu corpo com <span className="text-red-500">treino personalizado</span>
                </h1>
                <p className="text-xl text-gray-300 mb-8">
                    Acesse planos de treino profissionais criados especialmente para você pela nossa equipe de professores.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link href="#planos">
                      <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg">
                        Ver planos
                      </Button>
                    </Link>
                    <Link href="/login">
                      <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg">
                        Acessar área de membros
                      </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}