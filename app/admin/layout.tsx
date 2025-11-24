"use client"

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Truck, Calendar, Users, Settings, LogOut } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            <div className="flex-1 container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
                {/* Admin Sidebar */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-slate-900 text-slate-300 rounded-xl shadow-lg p-6 sticky top-24">
                        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-700">
                            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                                AD
                            </div>
                            <div>
                                <p className="font-bold text-sm text-white">Administrador</p>
                                <p className="text-xs text-slate-400">MudaAlgarve</p>
                            </div>
                        </div>

                        <nav className="space-y-2">
                            <NavLink href="/admin" icon={<LayoutDashboard className="h-4 w-4" />} label="Dashboard" active={pathname === "/admin"} />
                            <NavLink href="/admin/mudancas" icon={<Truck className="h-4 w-4" />} label="Mudanças" active={pathname === "/admin/mudancas"} />
                            <NavLink href="/admin/calendario" icon={<Calendar className="h-4 w-4" />} label="Calendário" active={pathname === "/admin/calendario"} />
                            <NavLink href="/admin/clientes" icon={<Users className="h-4 w-4" />} label="Clientes" active={pathname === "/admin/clientes"} />
                            <NavLink href="/admin/definicoes" icon={<Settings className="h-4 w-4" />} label="Definições" active={pathname === "/admin/definicoes"} />

                            <div className="pt-6 mt-6 border-t border-slate-700">
                                <Link href="/" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-900/20 rounded-md transition-colors">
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
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
        >
            {icon}
            {label}
        </Link>
    )
}
