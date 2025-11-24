"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Mail, Phone, MoreHorizontal, FileText } from "lucide-react"

const CLIENTS = [
    { id: 1, name: 'João Silva', email: 'joao@exemplo.com', phone: '+351 912 345 678', moves: 1, status: 'Ativo', lastMove: '15 Out 2024' },
    { id: 2, name: 'Maria Ferreira', email: 'maria@exemplo.com', phone: '+351 912 345 679', moves: 2, status: 'Ativo', lastMove: '20 Out 2024' },
    { id: 3, name: 'Hotel Algarve', email: 'info@hotelalgarve.com', phone: '+351 289 000 000', moves: 5, status: 'VIP', lastMove: '28 Out 2024' },
    { id: 4, name: 'Carlos Marques', email: 'carlos@exemplo.com', phone: '+351 912 345 680', moves: 0, status: 'Lead', lastMove: '-' },
]

export default function ClientesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
                    <p className="text-slate-500">Gestão da base de dados de clientes.</p>
                </div>
                <Button>
                    <PlusIcon className="mr-2 h-4 w-4" />
                    Novo Cliente
                </Button>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <Input placeholder="Pesquisar por nome, email..." className="pl-9" />
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Filtros</Button>
                    <Button variant="outline">Exportar</Button>
                </div>
            </div>

            <div className="rounded-md border bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nome</TableHead>
                            <TableHead>Contactos</TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead>Mudanças</TableHead>
                            <TableHead>Última Atividade</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {CLIENTS.map((client) => (
                            <TableRow key={client.id}>
                                <TableCell className="font-medium">{client.name}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col text-xs text-slate-500 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <Mail className="h-3 w-3" /> {client.email}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-3 w-3" /> {client.phone}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={client.status === 'VIP' ? 'default' : client.status === 'Lead' ? 'secondary' : 'outline'} className={
                                        client.status === 'VIP' ? 'bg-purple-100 text-purple-700 hover:bg-purple-100 border-none' :
                                            client.status === 'Lead' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-none' :
                                                'bg-green-100 text-green-700 hover:bg-green-100 border-none'
                                    }>
                                        {client.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{client.moves}</TableCell>
                                <TableCell>{client.lastMove}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

function PlusIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M5 12h14" />
            <path d="M12 5v14" />
        </svg>
    )
}
