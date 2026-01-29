import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function CTASection() {
  return (
    <section id="contact" className="py-20 bg-gradient-dark-subtle relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Main CTA */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
              Pronto para Transformar Sua Produção?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Vagas limitadas e exclusivas. Mentoria personalizada com acompanhamento direto.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="https://wa.link/nlootq"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group inline-flex"
              >
                Agendar Minha Mentoria
                <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="mailto:drumandbassbrazuca@gmail.com"
                className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold transition-all duration-300 hover:bg-primary/10"
              >
                Entrar em Contato
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: "🎯", text: "100% Individual", subtext: "Acompanhamento personalizado" },
                { icon: "💯", text: "Resultado Garantido", subtext: "Músicas prontas para lançamento" },
                { icon: "🚀", text: "Acesso Vitalício", subtext: "Material e suporte permanente" },
              ].map((indicator, i) => (
                <div key={i} className="card-minimal">
                  <div className="text-4xl mb-2">{indicator.icon}</div>
                  <p className="font-semibold text-white">{indicator.text}</p>
                  <p className="text-sm text-gray-400">{indicator.subtext}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ / Additional Info */}
          <div className="bg-card border border-border rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-white mb-6">Informações Importantes</h3>
            <div className="space-y-4">
              {[
                "Aula inaugural para ajustes de setup e boas vindas",
                "Acompanhamento individual já começa na primeira aula",
                "Formato 100% online em horários flexíveis",
                "Grupo privado para networking e suporte entre alunos",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/40 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Não deixe para depois</h3>
            <p className="text-gray-300 mb-6 text-lg">
              Vagas limitadas e exclusivas para dar atenção a todos.
            </p>
            <a
              href="https://wa.link/nlootq"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group inline-flex"
            >
              Agendar Agora
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
