import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Truck } from "lucide-react"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                    <Truck className="h-6 w-6" />
                    <span>MudaAlgarve</span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/servicos" className="transition-colors hover:text-primary">
                        Serviços
                    </Link>
                    <Link href="/sobre" className="transition-colors hover:text-primary">
                        Sobre Nós
                    </Link>
                    <Link href="/contactos" className="transition-colors hover:text-primary">
                        Contactos
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="hidden md:block text-sm font-medium hover:text-primary">
                        Área Cliente
                    </Link>
                    <Button asChild>
                        <Link href="/orcamento">Pedir Orçamento</Link>
                    </Button>
                </div>
            </div>
        </header>
    )
}
