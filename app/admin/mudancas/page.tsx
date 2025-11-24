"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Plus, Calendar, MapPin, Package } from "lucide-react"

// Mock Data for Kanban
const INITIAL_COLUMNS = {
    leads: {
        id: 'leads',
        title: 'Novos Pedidos',
        color: 'bg-blue-50 border-blue-200',
        items: [
            { id: '1', client: 'Ana Sousa', from: 'Lagos', to: 'Portimão', date: '2024-11-01', volume: 'T2', value: '€450' },
            { id: '2', client: 'Carlos M.', from: 'Faro', to: 'Lisboa', date: '2024-11-05', volume: 'T3', value: '€1200' },
        ]
    },
    survey: {
        id: 'survey',
        title: 'Vistoria / Orçamento',
        color: 'bg-yellow-50 border-yellow-200',
        items: [
            { id: '3', client: 'Hotel Algarve', from: 'Vilamoura', to: 'Albufeira', date: '2024-10-28', volume: 'Office', value: '€2500' },
        ]
    },
    scheduled: {
        id: 'scheduled',
        title: 'Agendado',
        color: 'bg-purple-50 border-purple-200',
        items: [
            { id: '4', client: 'João Silva', from: 'Faro', to: 'Lisboa', date: '2024-10-15', volume: 'T3', value: '€1450' },
            { id: '5', client: 'Maria F.', from: 'Tavira', to: 'Tavira', date: '2024-10-20', volume: 'T1', value: '€350' },
        ]
    },
    done: {
        id: 'done',
        title: 'Concluído',
        color: 'bg-green-50 border-green-200',
        items: [
            { id: '6', client: 'Pedro N.', from: 'Olhão', to: 'Faro', date: '2024-10-01', volume: 'T2', value: '€500' },
        ]
    }
}

export default function MudancasPage() {
    const [columns, setColumns] = useState(INITIAL_COLUMNS)

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Gestão de Mudanças</h1>
                    <p className="text-slate-500">Pipeline de operações.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nova Mudança
                </Button>
            </div>

            <div className="flex-1 overflow-x-auto pb-4">
                <div className="flex gap-6 h-full min-w-[1000px]">
                    {Object.values(columns).map((column) => (
                        <div key={column.id} className="w-80 flex flex-col h-full">
                            <div className={`p-3 rounded-t-lg border-b-2 font-semibold flex justify-between items-center bg-white ${column.color.replace('bg-', 'border-').replace('border-', 'text-').split(' ')[1]}`}>
                                {column.title}
                                <Badge variant="secondary" className="bg-white/50">{column.items.length}</Badge>
                            </div>
                            <div className={`flex-1 p-3 rounded-b-lg border border-t-0 bg-slate-50/50 space-y-3 overflow-y-auto ${column.color}`}>
                                {column.items.map((item) => (
                                    <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow border-slate-200">
                                        <CardContent className="p-4 space-y-3">
                                            <div className="flex justify-between items-start">
                                                <span className="font-bold text-slate-900">{item.client}</span>
                                                <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-1 text-slate-400">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </div>

                                            <div className="space-y-1 text-xs text-slate-500">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-3 w-3" />
                                                    <span className="truncate">{item.from} ➝ {item.to}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-3 w-3" />
                                                    <span>{item.date}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Package className="h-3 w-3" />
                                                    <span>{item.volume} • {item.value}</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
