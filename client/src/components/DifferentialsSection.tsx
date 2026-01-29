import { Zap, Users, Music, Headphones, Award, Sparkles } from "lucide-react";

const differentials = [
  {
    icon: Award,
    title: "Acesso Direto a Produtor Internacional",
    description: "Mentoria com Ramilson Maia, produtor com carreira consolidada no mercado global",
  },
  {
    icon: Music,
    title: "Experiência Multi-Gênero",
    description: "Expertise em Drum & Bass, Eletrônica, Pop e MPB com técnicas aplicáveis a qualquer estilo",
  },
  {
    icon: Zap,
    title: "Feedback Técnico Real",
    description: "Análise prática e honesta de seus projetos com orientações implementáveis",
  },
  {
    icon: Headphones,
    title: "Técnicas Práticas, Sem Teoria Excessiva",
    description: "Foco em aplicação imediata com ferramentas e métodos que funcionam",
  },
  {
    icon: Users,
    title: "Networking Entre Artistas",
    description: "Conexão com produtores e artistas em diferentes níveis de desenvolvimento",
  },
  {
    icon: Sparkles,
    title: "Possibilidade de Collabs e Remixes",
    description: "Oportunidades de colaboração e participação em compilações exclusivas",
  },
];

export default function DifferentialsSection() {
  return (
    <section className="py-20 bg-gradient-dark-subtle relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Por Que Esta Mentoria?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diferenciais que transformam sua jornada em produção musical
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group card-minimal hover-glow-cyan"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Highlight Box */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Exclusividade Garantida</h3>
          <p className="text-gray-300 text-lg mb-6">
            Vagas limitadas para garantir qualidade e atenção personalizada. Cada aluno recebe orientação dedicada do Ramilson Maia.
          </p>
          <div className="inline-block px-6 py-2 bg-primary/20 border border-primary rounded-full">
            <span className="text-primary font-semibold">⏰ Inscrições abertas por tempo limitado</span>
          </div>
        </div>
      </div>
    </section>
  );
}
