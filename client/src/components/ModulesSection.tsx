import { Card } from "@/components/ui/card";

const modules = [
  {
    number: "01",
    title: "Fundamentos + Identidade",
    description: "Construa uma base técnica sólida e defina seu direcionamento artístico",
    topics: [
      "Introdução profissional à produção",
      "Setup e organização do estúdio",
      "Identidade sonora e desenvolvimento",
      "Análise de mercado e referências",
    ],
    deliverables: ["Setup configurado", "Roadmap personalizado"],
    color: "from-cyan-500/20 to-cyan-500/5",
    borderColor: "border-left-accent",
  },
  {
    number: "02",
    title: "Criação Musical na Prática",
    description: "Saia do zero e comece a criar ideias musicais consistentes",
    topics: [
      "Criação de melodias e harmonias",
      "Construção de grooves e drums",
      "Teoria aplicada à eletrônica",
      "Técnicas para deixar o som grande",
    ],
    deliverables: ["1 Sketch de música", "Feedback individual"],
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-left-accent-purple",
  },
  {
    number: "03",
    title: "Sound Design e Estética",
    description: "Desenvolva identidade própria através do som",
    topics: [
      "Síntese sonora avançada",
      "Criação de ambiências e atmosferas",
      "Layers e texturas profissionais",
      "Timbres próprios (assinatura sonora)",
    ],
    deliverables: ["Orientação ECAD/ISRC", "Preparação para distribuição"],
    color: "from-cyan-500/20 to-purple-500/10",
    borderColor: "border-left-accent",
  },
  {
    number: "04",
    title: "Mixagem e Masterização",
    description: "Finalize sua música com qualidade profissional",
    topics: [
      "Mixagem descomplicada",
      "Equalização prática e eficaz",
      "Compressão e sidechain",
      "Loudness e master final",
    ],
    deliverables: ["Música finalizada e pronta"],
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-left-accent-purple",
  },
  {
    number: "05",
    title: "Remix, Lançamento e Carreira",
    description: "Profissionalize seu trabalho e lance no mercado",
    topics: [
      "Como criar remixes profissionais",
      "Distribuição em plataformas (Spotify, Beatport)",
      "Registro de faixas e ISRC",
      "Estratégias de marketing e carreira",
    ],
    deliverables: ["1 Remix concluído", "Plano de lançamento", "Possível compilação"],
    color: "from-cyan-500/20 to-cyan-500/5",
    borderColor: "border-left-accent",
  },
];

export default function ModulesSection() {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            O Que Você Vai Aprender
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estrutura completa de 5 módulos práticos que levam você do zero ao lançamento profissional
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {modules.map((module, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br ${module.color} border border-border rounded-xl p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-cyan-500/20 ${module.borderColor}`}
            >
              {/* Module Number */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {module.number}
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white pr-8">{module.title}</h3>
                <p className="text-gray-400 text-sm">{module.description}</p>

                {/* Topics */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide">Tópicos</p>
                  <ul className="space-y-1">
                    {module.topics.map((topic, i) => (
                      <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables */}
                <div className="pt-4 border-t border-border/50">
                  <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-2">Entregas</p>
                  <div className="flex flex-wrap gap-2">
                    {module.deliverables.map((deliverable, i) => (
                      <span
                        key={i}
                        className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20"
                      >
                        ✓ {deliverable}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full Width Note */}
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <p className="text-gray-300 text-lg">
            <span className="text-primary font-semibold">Cada módulo é personalizado</span> conforme seu nível e objetivos. O acompanhamento individual garante que você saia com <span className="text-accent font-semibold">músicas finalizadas e prontas para lançamento</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
