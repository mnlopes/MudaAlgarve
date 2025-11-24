"use client"

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Calendar, Settings, LogOut } from "lucide-react";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            <div className="flex-1 container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sticky top-24">
                        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                JS
                            </div>
                            <div>
                                <p className="font-bold text-sm text-slate-900">João Silva</p>
                                <p className="text-xs text-slate-500">Cliente</p>
                            </div>
                        </div>

                        <nav className="space-y-2">
                            <NavLink href="/cliente" icon={<LayoutDashboard className="h-4 w-4" />} label="Visão Geral" active={pathname === "/cliente"} />
                            <NavLink href="/cliente/inventario" icon={<Package className="h-4 w-4" />} label="Meu Inventário" active={pathname === "/cliente/inventario"} />
                            <NavLink href="/cliente/agendamento" icon={<Calendar className="h-4 w-4" />} label="Agendamento" active={pathname === "/cliente/agendamento"} />
                            <NavLink href="/cliente/perfil" icon={<Settings className="h-4 w-4" />} label="Definições" active={pathname === "/cliente/perfil"} />

                            <div className="pt-6 mt-6 border-t border-slate-100">
                                <Link href="/login" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors">
                                    <LogOut className="h-4 w-4" />
                                    Sair
                                </Link>
                            </div>
                        </nav>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1">
                    {children}
                </main>
            </div>

            <Footer />
        </div>
    );
}

function NavLink({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${active
                ? "bg-primary/10 text-primary"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
        >
            {icon}
            {label}
        </Link>
    )
}
