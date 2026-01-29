import { CheckCircle2 } from "lucide-react";

export default function AboutMentorship() {
  return (
    <section className="py-20 bg-gradient-dark-subtle relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Sobre a Mentoria</h2>
            <p className="section-subtitle">
              Um programa pensado para transformar sua paixão em produção profissional
            </p>
          </div>

          {/* Main Description */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Left Content */}
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Essa mentoria foi criada para quem quer aprender produção musical <span className="text-primary font-semibold">de verdade</span>, com acompanhamento próximo, direcionamento claro e foco em resultado real.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Trata-se de um programa <span className="text-primary font-semibold">100% online, ao vivo e individual</span>, pensado para transformar artistas iniciantes em produtores capazes de criar, finalizar e lançar suas próprias músicas com qualidade profissional.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Se você já é produtor, aprimore suas técnicas e refine seu som com orientação especializada.
              </p>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="rounded-xl overflow-hidden border border-primary/20 hover-glow-cyan">
                <img
                  src="/images/producer-workspace.jpg"
                  alt="Workspace de Produtor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
            </div>
          </div>

          {/* Format & Structure */}
          <div className="bg-card border border-border rounded-xl p-8 mb-16">
            <h3 className="text-2xl font-bold mb-8 text-white">Formato e Estrutura</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎧",
                  title: "Mentoria Exclusiva e Individual",
                  description: "Aula inaugural com todos os inscritos para alinhamento. Acompanhamento individual personalizado a partir da aula inaugural.",
                },
                {
                  icon: "💻",
                  title: "Formato Online ao Vivo",
                  description: "Aulas via Google Meeting em horários flexíveis. Acesso a gravações para revisão posterior.",
                },
                {
                  icon: "🎯",
                  title: "Objetivo Claro",
                  description: "Do zero (ou básico) até a finalização e lançamento de músicas próprias. Aperfeiçoamento para quem já atua no mercado.",
                },
              ].map((item, i) => (
                <div key={i} className="card-minimal border-left-accent">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h4 className="text-lg font-bold text-white mb-3">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-8 text-white">Por que escolher essa mentoria?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Acompanhamento próximo e personalizado",
                "Foco 100% em resultado prático",
                "Sem teoria excessiva, técnicas reais",
                "Acesso a ferramentas e recursos exclusivos",
                "Networking com outros artistas",
                "Possibilidade de colaborações e remixes",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
