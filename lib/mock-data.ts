export type MoveStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';

export interface Move {
    id: string;
    customerName: string;
    email: string;
    phone: string;
    fromAddress: string;
    toAddress: string;
    date: string;
    status: MoveStatus;
    volume: number; // m3
    items: InventoryItem[];
    totalCost?: number;
}

export interface InventoryItem {
    id: string;
    name: string;
    category: 'Living Room' | 'Bedroom' | 'Kitchen' | 'Office' | 'Other';
    volume: number; // m3
    quantity: number;
    isFragile?: boolean;
    requiresDisassembly?: boolean;
}

export const INVENTORY_CATALOG: Omit<InventoryItem, 'id' | 'quantity'>[] = [
    { name: 'Sofá 3 Lugares', category: 'Living Room', volume: 1.5 },
    { name: 'Sofá 2 Lugares', category: 'Living Room', volume: 1.0 },
    { name: 'Poltrona', category: 'Living Room', volume: 0.5 },
    { name: 'Mesa de Jantar', category: 'Living Room', volume: 1.2 },
    { name: 'Cadeira', category: 'Living Room', volume: 0.2 },
    { name: 'TV 55"', category: 'Living Room', volume: 0.3, isFragile: true },
    { name: 'Cama Casal (Estrutura)', category: 'Bedroom', volume: 1.0, requiresDisassembly: true },
    { name: 'Colchão Casal', category: 'Bedroom', volume: 0.8 },
    { name: 'Roupeiro', category: 'Bedroom', volume: 2.0, requiresDisassembly: true },
    { name: 'Mesinha de Cabeceira', category: 'Bedroom', volume: 0.2 },
    { name: 'Frigorífico', category: 'Kitchen', volume: 1.0 },
    { name: 'Máquina de Lavar', category: 'Kitchen', volume: 0.6 },
    { name: 'Caixa Média (Livros/Roupas)', category: 'Other', volume: 0.1 },
    { name: 'Caixa Grande (Louça/Frágil)', category: 'Other', volume: 0.15, isFragile: true },
];

export const MOCK_MOVES: Move[] = [
    {
        id: 'MOV-001',
        customerName: 'João Silva',
        email: 'joao.silva@example.com',
        phone: '+351 912 345 678',
        fromAddress: 'Rua de Santo António, Faro',
        toAddress: 'Avenida da Liberdade, Lisboa',
        date: '2024-06-15',
        status: 'confirmed',
        volume: 15,
        items: [],
        totalCost: 850,
    },
    {
        id: 'MOV-002',
        customerName: 'Sarah Jenkins',
        email: 'sarah.j@example.com',
        phone: '+44 7700 900077',
        fromAddress: 'Marina de Vilamoura',
        toAddress: 'London, UK',
        date: '2024-07-01',
        status: 'pending',
        volume: 25,
        items: [],
    },
    {
        id: 'MOV-003',
        customerName: 'Empresa XYZ Lda',
        email: 'contact@xyz.pt',
        phone: '+351 289 000 000',
        fromAddress: 'Portimão Center',
        toAddress: 'Lagoa Business Park',
        date: '2024-05-20',
        status: 'completed',
        volume: 40,
        items: [],
        totalCost: 1200,
    },
];
