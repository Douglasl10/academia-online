export default function Footer() {
    return (
        <footer className="bg-black text-white py-12 px-4 border-red-500">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h4 className="text-red-500 font-bold mb-4">
                            LifeFit
                        </h4>
                        <p className="text-gray-400">
                            Transformando vidas através da nutrição e do exercício.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">
                            Produto
                        </h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                               <a href="#" className="hover:text-red-500">Planos</a> 
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500">Preços</a> 
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500">Recursos</a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">
                            Empresa
                        </h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <a href="#" className="hover:text-red-500">Sobre</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500">Blog</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500">Contato</a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">
                            Redes Sociais
                        </h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <a href="#" className="hover:text-red-500">Privacidade</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500">Termos</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
                    <p>© 2025 - Todos os direitos reservados da LifeFiit</p>
                </div>
            </div>
        </footer>
    )
}