"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Plus, Minus, Package, Hammer, AlertTriangle, Save, Edit2, X, Check } from "lucide-react"

// Mock Data for Categories and Items
const ROOMS = [
    { id: 'living', label: 'Sala de Estar' },
    { id: 'bedroom', label: 'Quarto' },
    { id: 'kitchen', label: 'Cozinha' },
    { id: 'office', label: 'Escritório' },
]

const COMMON_ITEMS = {
    living: [
        { id: 'sofa-3', name: 'Sofá 3 Lugares', volume: 2.5 },
        { id: 'tv-stand', name: 'Móvel TV', volume: 1.2 },
        { id: 'tv', name: 'Televisão', volume: 0.3, fragile: true },
        { id: 'table', name: 'Mesa de Jantar', volume: 1.5, disassemble: true },
    ],
    bedroom: [
        { id: 'bed-double', name: 'Cama de Casal', volume: 2.0, disassemble: true },
        { id: 'wardrobe', name: 'Roupeiro', volume: 3.0, disassemble: true },
        { id: 'nightstand', name: 'Mesa de Cabeceira', volume: 0.3 },
        { id: 'mattress', name: 'Colchão', volume: 0.8 },
    ],
    kitchen: [
        { id: 'fridge', name: 'Frigorífico', volume: 1.5 },
        { id: 'washing-machine', name: 'Máquina Lavar', volume: 0.8 },
        { id: 'box-dishes', name: 'Caixa Loiças', volume: 0.1, fragile: true },
    ],
    office: [
        { id: 'desk', name: 'Secretária', volume: 1.0, disassemble: true },
        { id: 'chair', name: 'Cadeira Escritório', volume: 0.5 },
        { id: 'monitor', name: 'Monitor', volume: 0.2, fragile: true },
    ]
}

type InventoryItem = {
    id: string
    itemId: string
    name: string
    quantity: number
    isFragile: boolean
    needsDisassembly: boolean
    volume: number
    isCustom?: boolean
}

export default function InventoryPage() {
    const [inventory, setInventory] = useState<InventoryItem[]>([])
    const [activeTab, setActiveTab] = useState('living')
    const [editingId, setEditingId] = useState<string | null>(null)
    const [editingName, setEditingName] = useState('')
    const [showCustomForm, setShowCustomForm] = useState(false)
    const [customItem, setCustomItem] = useState({ name: '', volume: 0.5 })
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle')

    const addItem = (item: any) => {
        setInventory(prev => {
            const existing = prev.find(i => i.itemId === item.id)
            if (existing) {
                return prev.map(i => i.itemId === item.id ? { ...i, quantity: i.quantity + 1 } : i)
            }
            return [...prev, {
                id: Math.random().toString(),
                itemId: item.id,
                name: item.name,
                quantity: 1,
                isFragile: item.fragile || false,
                needsDisassembly: item.disassemble || false,
                volume: item.volume,
                isCustom: item.isCustom || false
            }]
        })
    }

    const addCustomItem = () => {
        if (!customItem.name.trim()) return

        const newItem = {
            id: `custom-${Date.now()}`,
            name: customItem.name,
            volume: customItem.volume,
            isCustom: true
        }

        addItem(newItem)
        setCustomItem({ name: '', volume: 0.5 })
        setShowCustomForm(false)
    }

    const updateQuantity = (itemId: string, delta: number) => {
        setInventory(prev => {
            return prev.map(i => {
                if (i.itemId === itemId) {
                    const newQty = Math.max(0, i.quantity + delta)
                    return { ...i, quantity: newQty }
                }
                return i
            }).filter(i => i.quantity > 0)
        })
    }

    const removeItem = (id: string) => {
        setInventory(prev => prev.filter(i => i.id !== id))
    }

    const toggleFlag = (itemId: string, flag: 'isFragile' | 'needsDisassembly') => {
        setInventory(prev => prev.map(i => i.itemId === itemId ? { ...i, [flag]: !i[flag] } : i))
    }

    const startEditing = (item: InventoryItem) => {
        setEditingId(item.id)
        setEditingName(item.name)
    }

    const saveEdit = (id: string) => {
        setInventory(prev => prev.map(i => i.id === id ? { ...i, name: editingName } : i))
        setEditingId(null)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditingName('')
    }

    const handleSave = () => {
        setSaveStatus('saving')
        // Simulate API call
        setTimeout(() => {
            setSaveStatus('saved')
            console.log('Inventário guardado:', inventory)
            setTimeout(() => setSaveStatus('idle'), 2000)
        }, 1000)
    }

    const totalVolume = inventory.reduce((acc, item) => acc + (item.volume * item.quantity), 0)
    const totalItems = inventory.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Meu Inventário</h1>
                    <p className="text-slate-500">Adicione os itens que pretende transportar.</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
                    <div className="text-right">
                        <p className="text-xs text-slate-500 font-medium">Volume Estimado</p>
                        <p className="text-xl font-bold text-primary">{totalVolume.toFixed(1)} m³</p>
                    </div>
                    <div className="h-8 w-px bg-slate-200"></div>
                    <div className="text-right">
                        <p className="text-xs text-slate-500 font-medium">Total Itens</p>
                        <p className="text-xl font-bold text-slate-900">{totalItems}</p>
                    </div>
                    <Button
                        className="ml-4"
                        onClick={handleSave}
                        disabled={saveStatus === 'saving'}
                    >
                        {saveStatus === 'saving' ? (
                            <>Guardando...</>
                        ) : saveStatus === 'saved' ? (
                            <><Check className="mr-2 h-4 w-4" /> Guardado!</>
                        ) : (
                            <><Save className="mr-2 h-4 w-4" /> Guardar</>
                        )}
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Item Selector */}
                <div className="lg:col-span-2">
                    <Card className="border-slate-200 shadow-sm">
                        <CardHeader>
                            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                <TabsList className="w-full justify-start overflow-x-auto">
                                    {ROOMS.map(room => (
                                        <TabsTrigger key={room.id} value={room.id}>{room.label}</TabsTrigger>
                                    ))}
                                </TabsList>
                            </Tabs>
                        </CardHeader>
                        <CardContent>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {COMMON_ITEMS[activeTab as keyof typeof COMMON_ITEMS]?.map((item) => {
                                    const inInventory = inventory.find(i => i.itemId === item.id)
                                    return (
                                        <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-slate-100 hover:border-primary/50 hover:bg-slate-50 transition-all">
                                            <div>
                                                <p className="font-medium text-slate-900">{item.name}</p>
                                                <div className="flex gap-2 mt-1">
                                                    {'fragile' in item && item.fragile && <Badge variant="secondary" className="text-[10px] h-5 px-1.5 bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Frágil</Badge>}
                                                    {'disassemble' in item && item.disassemble && <Badge variant="secondary" className="text-[10px] h-5 px-1.5 bg-blue-100 text-blue-700 hover:bg-blue-100">Desmontar</Badge>}
                                                </div>
                                            </div>

                                            {inInventory ? (
                                                <div className="flex items-center gap-3">
                                                    <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateQuantity(item.id, -1)}>
                                                        <Minus className="h-3 w-3" />
                                                    </Button>
                                                    <span className="font-bold w-4 text-center">{inInventory.quantity}</span>
                                                    <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateQuantity(item.id, 1)}>
                                                        <Plus className="h-3 w-3" />
                                                    </Button>
                                                </div>
                                            ) : (
                                                <Button size="sm" variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10" onClick={() => addItem(item)}>
                                                    <Plus className="mr-1 h-4 w-4" /> Adicionar
                                                </Button>
                                            )}
                                        </div>
                                    )
                                })}

                                {/* Add Custom Item Button */}
                                {!showCustomForm ? (
                                    <button
                                        onClick={() => setShowCustomForm(true)}
                                        className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-dashed border-slate-200 hover:border-primary/50 hover:bg-slate-50 transition-all text-slate-400 hover:text-primary"
                                    >
                                        <Plus className="h-6 w-6 mb-2" />
                                        <span className="text-sm font-medium">Adicionar Item Personalizado</span>
                                    </button>
                                ) : (
                                    <div className="p-4 rounded-lg border-2 border-primary/50 bg-blue-50">
                                        <div className="space-y-3">
                                            <Input
                                                placeholder="Nome do item (ex: Sofá 2 Lugares)"
                                                value={customItem.name}
                                                onChange={(e) => setCustomItem({ ...customItem, name: e.target.value })}
                                                className="bg-white"
                                            />
                                            <Input
                                                type="number"
                                                step="0.1"
                                                placeholder="Volume (m³)"
                                                value={customItem.volume}
                                                onChange={(e) => setCustomItem({ ...customItem, volume: parseFloat(e.target.value) || 0 })}
                                                className="bg-white"
                                            />
                                            <div className="flex gap-2">
                                                <Button size="sm" onClick={addCustomItem} className="flex-1">
                                                    <Check className="mr-1 h-3 w-3" /> Adicionar
                                                </Button>
                                                <Button size="sm" variant="outline" onClick={() => setShowCustomForm(false)}>
                                                    <X className="h-3 w-3" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Summary Sidebar */}
                <div>
                    <Card className="border-slate-200 shadow-sm sticky top-24">
                        <CardHeader>
                            <CardTitle className="text-lg">Resumo do Inventário</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {inventory.length === 0 ? (
                                <div className="text-center py-8 text-slate-400">
                                    <Package className="h-12 w-12 mx-auto mb-3 opacity-20" />
                                    <p>O seu inventário está vazio.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {inventory.map(item => (
                                        <div key={item.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100 group">
                                            <div className="flex justify-between items-start mb-2">
                                                {editingId === item.id ? (
                                                    <div className="flex-1 flex gap-2">
                                                        <Input
                                                            value={editingName}
                                                            onChange={(e) => setEditingName(e.target.value)}
                                                            className="h-7 text-sm"
                                                            autoFocus
                                                        />
                                                        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => saveEdit(item.id)}>
                                                            <Check className="h-3 w-3 text-green-600" />
                                                        </Button>
                                                        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={cancelEdit}>
                                                            <X className="h-3 w-3 text-red-600" />
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <div className="flex items-center gap-2 flex-1">
                                                            <span className="font-medium text-sm">{item.name}</span>
                                                            <Button
                                                                size="icon"
                                                                variant="ghost"
                                                                className="h-5 w-5 opacity-0 group-hover:opacity-100 hover:bg-slate-200"
                                                                onClick={() => startEditing(item)}
                                                            >
                                                                <Edit2 className="h-3 w-3" />
                                                            </Button>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-sm font-bold text-slate-500">x{item.quantity}</span>
                                                            <Button
                                                                size="icon"
                                                                variant="ghost"
                                                                className="h-5 w-5 hover:bg-red-100 hover:text-red-600"
                                                                onClick={() => removeItem(item.id)}
                                                            >
                                                                <X className="h-3 w-3" />
                                                            </Button>
                                                        </div>
                                                    </>
                                                )}
                                            </div>

                                            <div className="flex gap-4">
                                                <div className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={`fragile-${item.id}`}
                                                        checked={item.isFragile}
                                                        onCheckedChange={() => toggleFlag(item.itemId, 'isFragile')}
                                                    />
                                                    <Label htmlFor={`fragile-${item.id}`} className="text-xs flex items-center gap-1 cursor-pointer">
                                                        <AlertTriangle className="h-3 w-3 text-yellow-500" /> Frágil
                                                    </Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={`disassemble-${item.id}`}
                                                        checked={item.needsDisassembly}
                                                        onCheckedChange={() => toggleFlag(item.itemId, 'needsDisassembly')}
                                                    />
                                                    <Label htmlFor={`disassemble-${item.id}`} className="text-xs flex items-center gap-1 cursor-pointer">
                                                        <Hammer className="h-3 w-3 text-blue-500" /> Desmontar
                                                    </Label>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
