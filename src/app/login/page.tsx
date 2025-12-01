"use client"

import Header from "../../components/header"
import { Button } from "../../components/ui/button"
import { useState } from "react"

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isSignUp, setIsSignUp] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmi = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)

        setTimeout(() => {
            if (email && password) {
                localStorage.setItem("user", JSON.stringify({ email }))
                window.location.href = "/dashboard"
            }

            setIsLoading(false)
        }, 1000)
    }

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
                    <h1 className="text-3xl font-bold text-center mb-2">
                        <span className="text-red-500">Bem-vindo</span>
                        á LifeFit
                    </h1>
                    <p className="text-center text-gray-600 mg-8">
                        {isSignUp ? "Crie sua conta" : "Faça login"}
                    </p>

                    <form onSubmit={handleSubmi} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-black mb-1">
                                Email
                            </label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@emai.com" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:border-transparent outline-none focus:ring-2 focus:ring-red-500" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-black mb-1">
                                Senha
                            </label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:border-transparent outline-none focus:ring-2 focus:ring-red-500" required />
                        </div>

                        <Button type="submit" disabled={isLoading} className="w-full bg-red-500 hover:bg-red-600 text-white py-2 font-bold">
                            {isSignUp ? "Cadastrar" : "Entrar"}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <button onClick={() => setIsSignUp(!isSignUp)} className="text-red-500 hover:text-red-600 font-semibold">
                            {isSignUp ? "Já tem uma conta? Faça login" : "Não tem uma conta? Crie uma"}
                        </button>
                    </div>

                    <p className="text-center text-gray-500 text-sm mt-4">
                        Para testes, use qualquer email e senha
                    </p>
                </div>
            </div>
        </>
    )

}
