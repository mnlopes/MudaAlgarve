import Link from "next/link"
import { Truck, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                            <Truck className="h-6 w-6" />
                            <span>MudaAlgarve</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            A sua parceira de confiança para mudanças no Algarve, nacionais e internacionais. Transportamos as suas memórias com segurança.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Serviços</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/servicos/mudancas-locais" className="hover:text-primary">Mudanças Locais</Link></li>
                            <li><Link href="/servicos/internacional" className="hover:text-primary">Internacional</Link></li>
                            <li><Link href="/servicos/embalamento" className="hover:text-primary">Embalamento Profissional</Link></li>
                            <li><Link href="/servicos/armazenagem" className="hover:text-primary">Armazenagem</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Empresa</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/sobre" className="hover:text-primary">Sobre Nós</Link></li>
                            <li><Link href="/contactos" className="hover:text-primary">Contactos</Link></li>
                            <li><Link href="/login" className="hover:text-primary">Área de Cliente</Link></li>
                            <li><Link href="/admin" className="hover:text-primary">Backoffice</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Contactos</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                <span>+351 912 345 678</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <span>geral@mudalgarve.com</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>Faro, Algarve, Portugal</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} MudaAlgarve. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    )
}
