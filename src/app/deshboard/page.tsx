"use client"

import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import React, { useEffect, useState } from "react"

interface WorkoutRequest {
    id: number
    goal: string
    level: string
    days: number
    date: string
    status: "pendente" | "aprovado" | "pronto"
}


export default function DashBoardPage() {
    const [user, setUser] = useState<{ email: string } | null>(null)
    const [workoutRequests, setWorkoutRequests] = useState<WorkoutRequest[]>([])
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        const userData = localStorage.getItem("user")

        if (!userData) {
            window.location.href = "/login"
            return
        }
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(JSON.parse(userData))

        const saved = localStorage.getItem("workoutRequests")

        if (saved) {
            setWorkoutRequests(JSON.parse(saved))
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("user")
        localStorage.removeItem("workoutRequests")
        window.location.href = "/"
    }

    const handleAddRequest = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const newRequest: WorkoutRequest = {
            id: Date.now(),
            goal: formData.get("goal") as string,
            level: formData.get("level") as string,
            days: Number.parseInt(formData.get("days") as string),
            date: new Date().toLocaleDateString("pt-BR"),
            status: "pendente",
        }

        const updated = [...workoutRequests, newRequest]
        setWorkoutRequests(updated)
        localStorage.setItem("workoutRequests", JSON.stringify(updated))
        setShowForm(false)
            ; (e.target as HTMLFormElement).reset()
    }

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gray-50 py-12 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">
                                Bem-Vindo <span className="text-red-500">{user?.email?.split("@")[0]}</span>!
                            </h1>
                            <p className="text-gray-600">
                                Gerencie seus treinos e solicitações.
                            </p>
                        </div>
                        <Button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white">
                            Sair
                        </Button>
                    </div>

                    <div className="mb-8">
                        <Button onClick={() => setShowForm(!showForm)} className="bg-gray-800 text-white px-6 py-3">
                            {showForm ? "Cancelar" : "+ Solicitar Novo Treino"}
                        </Button>
                    </div>

                    {showForm && (
                        <div className="bg-white p-8 rounded-lg shadow mb-8">
                            <h2 className="text-2xl font-bold mb-6">
                                Solicitar Plano de Treino
                            </h2>

                            <form onSubmit={handleAddRequest} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-black mb:2">
                                            Seu objetivo
                                        </label>
                                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                                            name="goal"
                                            required>
                                            <option value="">
                                                Selecione seu objetivo
                                            </option>
                                            <option value="ganho-de-massa">
                                                Ganho de massa muscular
                                            </option>
                                            <option value="perda-de-gordura">
                                                Perda de gordura corporal
                                            </option>
                                            <option value="resistencia">
                                                Ganho de resistência
                                            </option>
                                            <option value="hipertrofia">
                                                Hipertrofia muscular
                                            </option>
                                            <option value="Saude geral">
                                                Saúde geral
                                            </option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-black mb-2">
                                            Seu Nivel
                                        </label>
                                        <select name="level" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus-ring-red-500 outline-none">
                                            <option value="iniciante">
                                                Iniciante
                                            </option>
                                            <option value="intermediario">
                                                Intermediário
                                            </option>
                                            <option value="avancado">
                                                Avançado
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Quantos dias por semana você treina?
                                    </label>
                                    <input type="number" name="days" min="1" max="7" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none" placeholder="Ex: 5" />
                                </div>
                                <Button type="submit" className="bg-red-500 hover:bg-red-600 text-white w-full py-3 font-bold">
                                    Enviar Solicitação
                                </Button>
                            </form>
                        </div>
                    )}

                    <div className="bg-white p-8 rounded-lg shadow">
                        <h2 className="text-2xl font-bold mb-6">
                            Suas Solicitações
                        </h2>

                        {workoutRequests.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">
                                Você ainda não tem nenhuma solicitação. Clique em Solicitar novo treino para começar.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {workoutRequests.map((request) => (
                                    <div key={request.id} className="border border-gray-200 p-6 rounded-lg hover:shadow-md transition">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-lg font-bold capitalize">
                                                    {request.goal.replace("-", " ")}
                                                </h3>
                                                <p className="text-gray-600">
                                                    Nivel: <span className="capitalize">
                                                        {request.level}
                                                    </span> | {request.days} dias/semana
                                                </p>
                                            </div>
                                            <span className={`px-4 py-1 rounded-full text-white font-bold text-sm ${request.status === "pendente" ? "bg-yellow-500" : request.status === "aprovado" ? "bg-green-500" : "bg-red-500"
                                                }`}>
                                                {request.status === "pendente" ? "Pendente" : request.status === "aprovado" ? "Aprovado" : "Pronto para começar"}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Soliciitado em: {request.date}
                                        </p>

                                        {request.status === "pronto" && (
                                            <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-bold">
                                                Ver Treino
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}
