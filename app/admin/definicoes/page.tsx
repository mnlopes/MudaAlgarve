"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"

export default function AdminSettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Definições da Empresa</h1>
                <p className="text-slate-500">Configurações globais do sistema.</p>
            </div>

            <Tabs defaultValue="general" className="w-full">
                <TabsList>
                    <TabsTrigger value="general">Geral</TabsTrigger>
                    <TabsTrigger value="pricing">Preços Base</TabsTrigger>
                    <TabsTrigger value="users">Utilizadores</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="mt-6 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informação da Empresa</CardTitle>
                            <CardDescription>Dados visíveis nas faturas e emails.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Nome da Empresa</Label>
                                    <Input defaultValue="MudaAlgarve Lda." />
                                </div>
                                <div className="space-y-2">
                                    <Label>NIF</Label>
                                    <Input defaultValue="500 123 456" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label>Morada da Sede</Label>
                                    <Input defaultValue="Rua do Comércio, 123, 8000 Faro" />
                                </div>
                            </div>
                            <Button>Guardar Alterações</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="pricing" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Calculadora de Orçamentos</CardTitle>
                            <CardDescription>Valores base para simulações automáticas.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label>Preço / m³ (Local)</Label>
                                    <Input type="number" defaultValue="45" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Preço / m³ (Nacional)</Label>
                                    <Input type="number" defaultValue="65" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Taxa Mínima</Label>
                                    <Input type="number" defaultValue="150" />
                                </div>
                            </div>
                            <Button>Atualizar Preços</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
