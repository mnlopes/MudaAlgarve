"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, Truck, Globe, Package, MapPin, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

type Step = 'service-type' | 'locations' | 'details' | 'contact'

export function QuoteWizard() {
    const [step, setStep] = useState<Step>('service-type')
    const [formData, setFormData] = useState({
        serviceType: '', // local, international, storage
        fromLocation: '',
        toLocation: '',
        date: '',
        name: '',
        email: '',
        phone: '',
    })

    const handleNext = (nextStep: Step) => setStep(nextStep)
    const handleBack = (prevStep: Step) => setStep(prevStep)

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between mb-2 text-sm font-medium text-muted-foreground">
                    <span className={cn(step === 'service-type' && "text-primary")}>Serviço</span>
                    <span className={cn(step === 'locations' && "text-primary")}>Moradas</span>
                    <span className={cn(step === 'details' && "text-primary")}>Detalhes</span>
                    <span className={cn(step === 'contact' && "text-primary")}>Contacto</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-300 ease-in-out"
                        style={{
                            width: step === 'service-type' ? '25%' :
                                step === 'locations' ? '50%' :
                                    step === 'details' ? '75%' : '100%'
                        }}
                    />
                </div>
            </div>

            {/* Step 1: Service Type */}
            {step === 'service-type' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <h2 className="text-2xl font-bold text-center mb-8">Qual o tipo de serviço?</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <ServiceCard
                            icon={<Truck className="h-8 w-8" />}
                            title="Mudança Local/Nacional"
                            description="Dentro do Algarve ou para qualquer ponto de Portugal."
                            onClick={() => {
                                setFormData({ ...formData, serviceType: 'local' })
                                handleNext('locations')
                            }}
                        />
                        <ServiceCard
                            icon={<Globe className="h-8 w-8" />}
                            title="Internacional"
                            description="De/Para o estrangeiro (Europa, Brasil, EUA, etc)."
                            onClick={() => {
                                setFormData({ ...formData, serviceType: 'international' })
                                handleNext('locations')
                            }}
                        />
                        <ServiceCard
                            icon={<Package className="h-8 w-8" />}
                            title="Apenas Embalamento"
                            description="Serviço profissional de embalamento dos seus bens."
                            onClick={() => {
                                setFormData({ ...formData, serviceType: 'packing' })
                                handleNext('details')
                            }}
                        />
                    </div>
                </div>
            )}

            {/* Step 2: Locations */}
            {step === 'locations' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <h2 className="text-2xl font-bold text-center mb-8">Onde será a mudança?</h2>
                    <div className="grid gap-6 max-w-lg mx-auto">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Morada de Origem</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    className="w-full pl-10 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Ex: Faro, Algarve"
                                    value={formData.fromLocation}
                                    onChange={(e) => setFormData({ ...formData, fromLocation: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Morada de Destino</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    className="w-full pl-10 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder={formData.serviceType === 'international' ? "Ex: Paris, França" : "Ex: Lisboa"}
                                    value={formData.toLocation}
                                    onChange={(e) => setFormData({ ...formData, toLocation: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex justify-between pt-4">
                            <Button variant="outline" onClick={() => handleBack('service-type')}>
                                <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                            </Button>
                            <Button onClick={() => handleNext('details')}>
                                Continuar <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Placeholder for other steps */}
            {/* Step 3: Details */}
            {step === 'details' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <h2 className="text-2xl font-bold text-center mb-8">Detalhes da Mudança</h2>
                    <div className="grid gap-6 max-w-lg mx-auto">

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Data Prevista</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="date"
                                    className="w-full pl-10 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Dimensão Aproximada</label>
                            <select
                                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                onChange={(e) => console.log(e.target.value)} // Placeholder for volume logic
                            >
                                <option value="">Selecione o tamanho da casa...</option>
                                <option value="T0/Studio">Estúdio / T0</option>
                                <option value="T1">Apartamento T1</option>
                                <option value="T2">Apartamento T2</option>
                                <option value="T3">Apartamento T3</option>
                                <option value="T4+">Moradia / T4+</option>
                                <option value="Office">Escritório</option>
                            </select>
                        </div>

                        <div className="flex justify-between pt-4">
                            <Button variant="outline" onClick={() => handleBack('locations')}>
                                <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                            </Button>
                            <Button onClick={() => handleNext('contact')}>
                                Continuar <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Step 4: Contact */}
            {step === 'contact' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <h2 className="text-2xl font-bold text-center mb-8">Os seus dados</h2>
                    <div className="grid gap-6 max-w-lg mx-auto">

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Nome Completo</label>
                            <input
                                type="text"
                                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                placeholder="João Silva"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email</label>
                                <input
                                    type="email"
                                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    placeholder="joao@exemplo.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Telefone</label>
                                <input
                                    type="tel"
                                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    placeholder="+351 912 345 678"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex justify-between pt-4">
                            <Button variant="outline" onClick={() => handleBack('details')}>
                                <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                            </Button>
                            <Button
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => {
                                    alert("Pedido enviado com sucesso! (Simulação)")
                                    // Reset or redirect logic here
                                }}
                            >
                                Pedir Orçamento Grátis
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function ServiceCard({ icon, title, description, onClick }: { icon: React.ReactNode, title: string, description: string, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="flex flex-col items-center text-center p-8 rounded-xl border bg-card hover:border-primary hover:shadow-md transition-all group"
        >
            <div className="h-16 w-16 rounded-full bg-secondary/20 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="font-bold text-lg mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </button>
    )
}
