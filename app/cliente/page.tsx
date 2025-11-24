import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Truck, Calendar, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";

export default function ClientDashboard() {
    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Olá, João! 👋</h1>
                    <p className="text-slate-500">Aqui está o estado da sua mudança.</p>
                </div>
                <Button asChild>
                    <Link href="/cliente/inventario">
                        <Package className="mr-2 h-4 w-4" />
                        Adicionar Itens ao Inventário
                    </Link>
                </Button>
            </div>

            {/* Move Status Card */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Truck className="h-5 w-5 text-primary" />
                            <CardTitle className="text-lg">Mudança #12345</CardTitle>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">Em Planeamento</Badge>
                    </div>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-slate-500">Origem</p>
                            <p className="font-semibold text-slate-900">Faro, Algarve</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-slate-500">Destino</p>
                            <p className="font-semibold text-slate-900">Lisboa, Portugal</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-slate-500">Data Prevista</p>
                            <div className="flex items-center gap-2 text-slate-900 font-semibold">
                                <Calendar className="h-4 w-4 text-primary" />
                                15 de Outubro, 2024
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="mt-8 relative">
                        {/* Background Line */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 rounded-full"></div>

                        {/* Active Progress Line */}
                        <div className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 rounded-full transition-all duration-500" style={{ width: '25%' }}></div>

                        <div className="relative flex justify-between">
                            <TimelineStep status="completed" label="Pedido" />
                            <TimelineStep status="current" label="Orçamento" />
                            <TimelineStep status="pending" label="Agendado" />
                            <TimelineStep status="pending" label="Em Trânsito" />
                            <TimelineStep status="pending" label="Concluído" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Quick Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="pt-6 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                            <Package className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-slate-900">24</p>
                            <p className="text-sm text-slate-500">Itens no Inventário</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="pt-6 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-slate-900">0</p>
                            <p className="text-sm text-slate-500">Tarefas Pendentes</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="pt-6 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                            <Clock className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-slate-900">21 Dias</p>
                            <p className="text-sm text-slate-500">Até à Mudança</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function TimelineStep({ status, label }: { status: 'completed' | 'current' | 'pending', label: string }) {
    return (
        <div className="flex flex-col items-center gap-2 bg-white px-2 z-10">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${status === 'completed' ? 'bg-primary border-primary text-white' :
                status === 'current' ? 'bg-white border-primary text-primary' :
                    'bg-slate-50 border-slate-200 text-slate-300'
                }`}>
                {status === 'completed' ? <CheckCircle2 className="h-5 w-5" /> :
                    status === 'current' ? <div className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" /> :
                        <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                }
            </div>
            <span className={`text-xs font-medium ${status === 'pending' ? 'text-slate-400' : 'text-slate-900'
                }`}>{label}</span>
        </div>
    )
}
