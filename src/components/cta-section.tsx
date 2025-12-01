import Link from "next/link";
import { Button } from "./ui/button";


export default function CTASection() {
    return (
        <section className="bg-black text-white py-16 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-6">
                    Pronto para começar sua transformação?
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                    Junte-se a milhares de membros que já estão alcançando seus objetivos.
                </p>
                <Link href="/login">
                    <Button className="bg-red-500 hover:bg-red-600 text-white px-10 py-6 text-lg">
                        Fazer Login ou Cadastro
                    </Button>
                </Link>
            </div>
        </section>
    )
}