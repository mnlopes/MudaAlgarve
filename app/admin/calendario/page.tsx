"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const EVENTS = [
    { date: 15, title: 'Mudança João Silva', type: 'move' },
    { date: 15, title: 'Vistoria Hotel', type: 'survey' },
    { date: 20, title: 'Mudança Maria F.', type: 'move' },
    { date: 22, title: 'Entrega Caixas', type: 'delivery' },
]

export default function CalendarPage() {
    const [currentMonth, setCurrentMonth] = useState('Outubro 2024')

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Calendário</h1>
                    <p className="text-slate-500">Agendamento de equipas e viaturas.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="font-semibold min-w-[120px] text-center">{currentMonth}</span>
                    <Button variant="outline" size="icon">
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button className="ml-4">
                        <Plus className="mr-2 h-4 w-4" />
                        Novo Evento
                    </Button>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="grid grid-cols-7 border-b border-slate-200">
                        {DAYS.map(day => (
                            <div key={day} className="p-4 text-center text-sm font-medium text-slate-500 border-r border-slate-200 last:border-r-0">
                                {day}
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 auto-rows-[140px]">
                        {/* Empty days for start of month padding (e.g. starts on Tuesday) */}
                        <div className="border-b border-r border-slate-200 bg-slate-50/50"></div>
                        <div className="border-b border-r border-slate-200 bg-slate-50/50"></div>

                        {/* Days 1-31 */}
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                            const dayEvents = EVENTS.filter(e => e.date === day)
                            return (
                                <div key={day} className="p-2 border-b border-r border-slate-200 relative hover:bg-slate-50 transition-colors group">
                                    <span className="text-sm font-medium text-slate-700">{day}</span>
                                    <div className="mt-2 space-y-1">
                                        {dayEvents.map((event, idx) => (
                                            <div
                                                key={idx}
                                                className={`text-xs p-1.5 rounded truncate cursor-pointer ${event.type === 'move' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                                                        event.type === 'survey' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' :
                                                            'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                    }`}
                                            >
                                                {event.title}
                                            </div>
                                        ))}
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="absolute bottom-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Plus className="h-3 w-3" />
                                    </Button>
                                </div>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
