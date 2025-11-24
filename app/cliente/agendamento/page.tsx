"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Calendar as CalendarIcon, Clock, MapPin, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AgendamentoPage() {
    const [date, setDate] = useState("2024-10-15")

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Agendamento</h1>
                <p className="text-slate-500">Gerencie as datas e horários da sua mudança.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Current Schedule Card */}
                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CalendarIcon className="h-5 w-5 text-primary" />
                            Mudança Confirmada
                        </CardTitle>
                        <CardDescription>Detalhes do serviço agendado</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <div className="bg-white p-2 rounded-md shadow-sm">
                                <span className="block text-xs font-bold text-blue-600 uppercase text-center">OUT</span>
                                <span className="block text-2xl font-bold text-slate-900 text-center">15</span>
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">Terça-feira, 15 de Outubro</p>
                                <p className="text-sm text-slate-600">Chegada da equipa: 09:00 - 09:30</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Clock className="h-5 w-5 text-slate-400" />
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Duração Estimada</p>
                                    <p className="text-sm text-slate-500">6 a 8 horas</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-slate-400" />
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Itinerário</p>
                                    <p className="text-sm text-slate-500">Faro ➝ Lisboa</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Reschedule Request */}
                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle>Pedir Alteração</CardTitle>
                        <CardDescription>Precisa de mudar a data? Envie um pedido.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="p-3 bg-yellow-50 border border-yellow-100 rounded-md flex gap-3 text-sm text-yellow-800 mb-4">
                                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                                <p>Alterações a menos de 48h da data podem ter custos adicionais.</p>
                            </div>

                            <div className="space-y-2">
                                <Label>Nova Data Preferencial</Label>
                                <Input type="date" />
                            </div>

                            <div className="space-y-2">
                                <Label>Motivo / Observações</Label>
                                <textarea
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Ex: Imprevisto pessoal..."
                                />
                            </div>

                            <Button className="w-full">Enviar Pedido de Alteração</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
