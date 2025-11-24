import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Package, Globe, Truck, ShieldCheck, Star, Clock, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section - Modern Split Layout */}
        <section className="relative pt-20 pb-32 lg:pt-32 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="flex-1 text-center lg:text-left z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-primary text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Disponível para agendamentos
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                  Mudanças que <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                    transportam memórias.
                  </span>
                </h1>
                <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Do Algarve para o mundo. Serviço premium de mudanças residenciais e comerciais com embalamento profissional e dedicação total.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" className="h-14 px-8 text-lg shadow-xl shadow-blue-900/20 hover:shadow-blue-900/30 transition-all hover:-translate-y-1" asChild>
                    <Link href="/orcamento">
                      Pedir Orçamento Grátis <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-slate-200 hover:bg-white hover:text-primary" asChild>
                    <Link href="/servicos">Nossos Serviços</Link>
                  </Button>
                </div>

                <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-slate-500">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <span>4.9/5 Avaliações</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <span>Seguro Total</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 relative w-full max-w-xl lg:max-w-none">
                <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute -bottom-8 -left-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?q=80&w=2070&auto=format&fit=crop"
                    alt="Profissionais a carregar carrinha de mudanças"
                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8">
                    <p className="text-white font-medium">Equipa especializada em embalamento frágil</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section - Elegant Cards */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Excelência em cada detalhe</h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                Não transportamos apenas caixas, cuidamos da sua história. Escolha o serviço ideal para a sua nova etapa.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {/* Service 1 */}
              <div className="group relative p-8 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/5">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-2xl"></div>
                <div className="h-14 w-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                  <Package className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Embalamento Premium</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Utilizamos materiais de proteção de elite e técnicas específicas para obras de arte, loiças e mobiliário delicado.
                </p>
                <Link href="/servicos/embalamento" className="inline-flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                  Ver detalhes <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

              {/* Service 2 */}
              <div className="group relative p-8 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/5">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-2xl"></div>
                <div className="h-14 w-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                  <Globe className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Internacional</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Especialistas em rotas europeias e transatlânticas. Tratamos de toda a burocracia alfandegária para si.
                </p>
                <Link href="/servicos/internacional" className="inline-flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                  Ver detalhes <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

              {/* Service 3 */}
              <div className="group relative p-8 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/5">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-2xl"></div>
                <div className="h-14 w-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                  <Truck className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Chave na Mão</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Serviço completo de desmontagem, transporte e montagem no destino. A sua única preocupação é abrir a porta.
                </p>
                <Link href="/servicos/mudancas-locais" className="inline-flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                  Ver detalhes <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section - Split Layout with Image */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

              {/* Image Side */}
              <div className="flex-1 relative w-full">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full z-0"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-slate-100 rounded-full z-0"></div>
                <img
                  src="https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?q=80&w=2070&auto=format&fit=crop"
                  alt="Caixas e embalamento profissional"
                  className="relative z-10 w-full h-auto rounded-2xl shadow-2xl"
                />
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-full text-green-600">
                      <ShieldCheck className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Garantia Total</p>
                      <p className="text-sm text-slate-500">Seus bens segurados</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-sm font-medium mb-6">
                  <Star className="h-4 w-4 fill-primary" />
                  Porquê a MudaAlgarve?
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                  Mais do que transportar caixas, <br />
                  <span className="text-primary">honramos a sua confiança.</span>
                </h2>
                <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                  Sabemos que abrir a porta de sua casa exige confiança. É por isso que não usamos subcontratados e tratamos cada objeto como se fosse nosso.
                </p>

                <div className="space-y-8">
                  <div className="flex gap-5">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-primary">
                        <Clock className="h-6 w-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Pontualidade Britânica</h3>
                      <p className="text-slate-600">
                        Respeitamos o seu tempo. Chegamos à hora marcada e cumprimos os prazos de entrega estipulados.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-primary">
                        <ShieldCheck className="h-6 w-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Seguro Multirriscos</h3>
                      <p className="text-slate-600">
                        Durma tranquilo. Todos os serviços incluem seguro de responsabilidade civil e de carga até 50.000€.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-primary">
                        <MapPin className="h-6 w-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Conhecimento Local</h3>
                      <p className="text-slate-600">
                        Conhecemos cada rua do Algarve. Evitamos atrasos e conhecemos os melhores acessos para o seu prédio.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-3xl p-12 lg:p-20 shadow-2xl border border-slate-100 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full -ml-32 -mb-32 opacity-50"></div>

              <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 relative z-10">Pronto para a sua nova vida?</h2>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto relative z-10">
                Peça um orçamento gratuito em menos de 2 minutos. Sem compromisso, apenas profissionalismo.
              </p>
              <div className="relative z-10">
                <Button size="lg" className="h-16 px-10 text-xl rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105" asChild>
                  <Link href="/orcamento">Começar Agora</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
