import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { QuoteWizard } from "@/components/quote-wizard";

export default function OrcamentoPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold mb-6 text-center">Pedir Orçamento</h1>
                    <p className="text-muted-foreground text-center mb-12">
                        Preencha o formulário abaixo para receber uma estimativa gratuita para a sua mudança.
                    </p>

                    <QuoteWizard />
                </div>
            </main>
            <Footer />
        </div>
    );
}
