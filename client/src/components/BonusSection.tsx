import { Gift } from "lucide-react";

const bonuses = [
  {
    icon: "🎛️",
    title: "Template de Produção",
    description: "Projeto aberto do Ramilson Maia com setup profissional pronto para usar como base",
  },
  {
    icon: "🎵",
    title: "Pack Exclusivo de Samples",
    description: 'Biblioteca "Ramilson Essentials" com samples, presets e efeitos selecionados',
  },
  {
    icon: "🎧",
    title: "Seleção para Remix e Collab",
    description: "Músicas dos alunos selecionadas para remix, colaborações e compilações exclusivas",
  },
];

export default function BonusSection() {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <Gift className="w-6 h-6 text-accent" />
            <span className="text-accent font-semibold uppercase tracking-wide text-sm">Bônus Exclusivos</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Recursos Adicionais
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ferramentas e materiais para potencializar sua aprendizagem
          </p>
        </div>

        {/* Bonuses Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {bonuses.map((bonus, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card */}
              <div className="card-minimal hover-glow-purple h-full">
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {bonus.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{bonus.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{bonus.description}</p>

                {/* Accent Line */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-accent to-transparent rounded-b-lg w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
