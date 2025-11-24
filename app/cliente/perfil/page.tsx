"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { User, Lock, Bell } from "lucide-react"

export default function SettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Definições</h1>
                <p className="text-slate-500">Gerencie o seu perfil e preferências.</p>
            </div>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                    <TabsTrigger value="profile">Perfil</TabsTrigger>
                    <TabsTrigger value="security">Segurança</TabsTrigger>
                    <TabsTrigger value="notifications">Notificações</TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informação Pessoal</CardTitle>
                            <CardDescription>Atualize os seus dados de contacto.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                                    <User className="h-10 w-10" />
                                </div>
                                <Button variant="outline" size="sm">Alterar Foto</Button>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Nome Completo</Label>
                                    <Input defaultValue="João Silva" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Telefone</Label>
                                    <Input defaultValue="+351 912 345 678" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label>Email</Label>
                                    <Input defaultValue="joao.silva@exemplo.com" disabled className="bg-slate-50" />
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <Button>Guardar Alterações</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Security Tab */}
                <TabsContent value="security" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Segurança</CardTitle>
                            <CardDescription>Gerencie a sua palavra-passe.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Palavra-passe Atual</Label>
                                <Input type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label>Nova Palavra-passe</Label>
                                <Input type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label>Confirmar Nova Palavra-passe</Label>
                                <Input type="password" />
                            </div>

                            <div className="pt-4 flex justify-end">
                                <Button variant="outline" className="mr-2">Cancelar</Button>
                                <Button>Atualizar Palavra-passe</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Preferências de Contacto</CardTitle>
                            <CardDescription>Escolha como quer ser notificado sobre a sua mudança.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-start space-x-3">
                                <Checkbox id="email-notif" defaultChecked />
                                <div className="grid gap-1.5 leading-none">
                                    <Label htmlFor="email-notif" className="font-medium">Notificações por Email</Label>
                                    <p className="text-sm text-slate-500">Receba atualizações sobre o estado da mudança e faturas.</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <Checkbox id="sms-notif" defaultChecked />
                                <div className="grid gap-1.5 leading-none">
                                    <Label htmlFor="sms-notif" className="font-medium">Notificações por SMS</Label>
                                    <p className="text-sm text-slate-500">Receba alertas urgentes no dia da mudança.</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <Checkbox id="marketing" />
                                <div className="grid gap-1.5 leading-none">
                                    <Label htmlFor="marketing" className="font-medium">Marketing e Ofertas</Label>
                                    <p className="text-sm text-slate-500">Receba novidades sobre serviços de parceiros.</p>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <Button>Guardar Preferências</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
