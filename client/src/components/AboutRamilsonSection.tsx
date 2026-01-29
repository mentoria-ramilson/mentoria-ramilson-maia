import { Music, Globe, BookOpen, Disc3 } from "lucide-react";

export default function AboutRamilsonSection() {
  const discography = [
    { year: "1999", title: "Ram Science e Música", type: "Album" },
    { year: "2001", title: "Drum Bass Brazuca Vol. 1", type: "Album" },
    { year: "2002", title: 'Kaleidoscópio "Tem que Valer"', type: "Album" },
    { year: "2003", title: "Drum Bass Brazuca Vol. 2", type: "Album" },
    { year: "2005", title: 'Kaleidoscópio "Feliz denovo"', type: "Single" },
    { year: "2005", title: 'Kaleidoscópio "Meu Sonho"', type: "Single" },
    { year: "2006", title: "Sambass 3", type: "Album" },
    { year: "2008", title: 'Kaleidoscópio "O que Faz Vibrar"', type: "Single" },
    { year: "2008", title: 'Kaleidoscópio "Você me Apareceu"', type: "Album" },
    { year: "2011", title: "Pará", type: "EP" },
    { year: "2011", title: "Ram Science", type: "Single" },
    { year: "2013", title: 'Kaleidoscópio "Estrelas"', type: "Single" },
    { year: "2015", title: 'Kaleidoscópio "Amava Você"', type: "Single" },
    { year: "2016", title: 'Kaleidoscópio "Menino Lindo"', type: "Single" },
    { year: "2019", title: 'Kaleidoscópio "Amava Você"', type: "Album" },
    { year: "2022", title: 'Kaleidoscópio "Você me Apareceu"', type: "House Remixes Album" },
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Logo and Main Title */}
        <div className="text-center mb-16">
          <div className="mb-8 flex justify-center">
            <img
              src="/images/logo-ramilson.png"
              alt="Ramilson Maia"
              className="h-24 object-contain"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            Sobre Ramilson Maia
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Produtor, DJ e educador com carreira internacional consolidada
          </p>
        </div>

        {/* Main Bio */}
        <div className="max-w-4xl mx-auto mb-16 bg-card border border-border rounded-xl p-8">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Ramilson Maia é reconhecido pelo mega sucesso <span className="text-primary font-semibold">"Tem que Valer"</span> com seu grupo <span className="text-accent font-semibold">Kaleidoscópio</span>, um nome proeminente na cena musical. Além de seus remixes eletrizantes para artistas como <span className="text-primary">Daniela Mercury, Roberto Carlos, Vanessa da Mata</span> e outros, Ramilson é um DJ experiente que tem animado pistas em todo o mundo, desde o Japão até os Emirados Árabes.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Em 2017, pela <span className="text-accent font-semibold">Irma Records</span> (Itália), Ramilson lançou o álbum <span className="text-primary font-semibold">"Mistura Tropical"</span>, apresentando novos talentos brasileiros à cena da música eletrônica, incluindo o single <span className="text-accent font-semibold">"BOCA LOCA"</span> em parceria com Kuda e Marcelo Mira.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Em 2024, Ramilson Maia volta aos palcos internacionais seguido de uma série de lançamentos de música latina e brasileira, com sua primeira estreia sendo a música <span className="text-primary font-semibold">"Baila"</span> em parceria com Kuda.
          </p>
        </div>

        {/* Four Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Carreira */}
          <div className="card-minimal hover-glow-cyan group">
            <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Globe className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Carreira Internacional</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              DJ experiente com apresentações em todo o mundo, desde o Japão até os Emirados Árabes, levando a música brasileira para palcos internacionais.
            </p>
          </div>

          {/* Cultura Nacional */}
          <div className="card-minimal hover-glow-purple group">
            <div className="mb-4 inline-flex p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
              <Music className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Cultura Nacional</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leva os sucessos do Kaleidoscópio para o mundo, retratando através da música vários estados brasileiros com composições na língua brasileira.
            </p>
          </div>

          {/* Educação */}
          <div className="card-minimal hover-glow-cyan group">
            <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Educação</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Fez parte do corpo docente do primeiro curso de graduação em Produção Musical focado em música eletrônica no Brasil durante 14 anos.
            </p>
          </div>

          {/* Discografia */}
          <div className="card-minimal hover-glow-purple group">
            <div className="mb-4 inline-flex p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
              <Disc3 className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Discografia</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Mais de 20 anos de produção musical com álbuns, EPs e singles lançados em plataformas internacionais.
            </p>
          </div>
        </div>

        {/* Discography Section */}
        <div className="bg-card border border-border rounded-xl p-8">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
            <Disc3 className="w-6 h-6 text-primary" />
            Discografia Completa
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            {discography.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-background/50 rounded-lg border border-border/30 hover:border-primary/30 transition-colors"
              >
                <div className="flex-shrink-0">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    {item.year}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                  <p className="text-gray-400 text-xs mt-1">{item.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Aprenda com um Produtor Experiente</h3>
          <p className="text-gray-300 text-lg mb-6">
            Tenha acesso direto ao conhecimento e experiência de Ramilson Maia na mentoria exclusiva de produção musical.
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex"
          >
            Agendar Mentoria
          </a>
        </div>
      </div>
    </section>
  );
}
