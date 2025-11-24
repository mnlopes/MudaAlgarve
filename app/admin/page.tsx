import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Users, Calendar, DollarSign, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-slate-500">Visão geral da operação.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Mudanças Hoje" value="3" icon={<Truck className="h-4 w-4 text-blue-600" />} trend="+1 vs ontem" />
                <StatCard title="Novos Leads" value="12" icon={<Users className="h-4 w-4 text-green-600" />} trend="+4 vs ontem" />
                <StatCard title="Agendadas (Semana)" value="28" icon={<Calendar className="h-4 w-4 text-purple-600" />} trend="85% ocupação" />
                <StatCard title="Receita (Mês)" value="€14.5k" icon={<DollarSign className="h-4 w-4 text-orange-600" />} trend="+12% vs mês anterior" />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Activity / Leads */}
                <Card className="lg:col-span-2 border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle>Últimos Pedidos de Orçamento</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-600">
                                            JS
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900">João Silva</p>
                                            <p className="text-xs text-slate-500">Faro ➝ Lisboa • T3</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">Novo</span>
                                        <p className="text-xs text-slate-400 mt-1">Há 2h</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions / Status */}
                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle>Estado da Frota</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <FleetStatus name="Camião A (Iveco)" status="Em Serviço" location="A2 - Alcácer" />
                            <FleetStatus name="Camião B (Mercedes)" status="Disponível" location="Base - Faro" />
                            <FleetStatus name="Carrinha C (Ford)" status="Em Serviço" location="Lagos" />
                            <FleetStatus name="Elevador Exterior" status="Manutenção" location="Oficina" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

function StatCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
    return (
        <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    {icon}
                </div>
                <div className="flex items-end justify-between">
                    <div className="text-2xl font-bold text-slate-900">{value}</div>
                    <div className="text-xs text-green-600 flex items-center font-medium">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {trend}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

function FleetStatus({ name, status, location }: { name: string, status: string, location: string }) {
    const isAvailable = status === 'Disponível';
    const isMaintenance = status === 'Manutenção';

    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-slate-900">{name}</p>
                <p className="text-xs text-slate-500">{location}</p>
            </div>
            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${isAvailable ? 'bg-green-50 text-green-700 ring-green-600/20' :
                    isMaintenance ? 'bg-red-50 text-red-700 ring-red-600/20' :
                        'bg-yellow-50 text-yellow-800 ring-yellow-600/20'
                }`}>
                {status}
            </span>
        </div>
    )
}
