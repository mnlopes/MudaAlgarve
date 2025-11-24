"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useRouter } from "next/navigation"
import { Lock, Mail } from "lucide-react"

export default function LoginPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        // Simulate API call
        setTimeout(() => {
            setLoading(false)
            router.push('/cliente')
        }, 1000)
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            <main className="flex-1 flex items-center justify-center py-20 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 w-full max-w-md">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-slate-900">Área de Cliente</h1>
                        <p className="text-slate-500">Aceda à sua mudança e inventário</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <input
                                    type="email"
                                    className="w-full pl-10 h-10 rounded-md border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="seu@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <input
                                    type="password"
                                    className="w-full pl-10 h-10 rounded-md border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-10" disabled={loading}>
                            {loading ? "A entrar..." : "Entrar"}
                        </Button>

                        <div className="text-center text-sm text-slate-500">
                            Ainda não tem conta? <a href="/orcamento" className="text-primary hover:underline">Pedir Orçamento</a>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    )
}
