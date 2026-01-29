import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const handleCTA = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/hero-studio.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-8 inline-block">
            <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-semibold">
              🎧 Mentoria Exclusiva
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="text-gradient">
              Produção Musical
            </span>
            <br />
            <span className="text-white">na Prática</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Acompanhamento próximo com Ramilson Maia. Do zero ao lançamento de suas próprias músicas com qualidade profissional.
          </p>

          {/* Key Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto">
            {[
              { icon: "🎯", text: "100% Individual" },
              { icon: "💻", text: "Online ao Vivo" },
              { icon: "🎵", text: "Resultado Real" },
            ].map((benefit, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-2 text-gray-300 animate-fade-in-up"
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                <span className="text-2xl">{benefit.icon}</span>
                <span className="font-semibold">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <button
              onClick={handleCTA}
              className="btn-primary group"
            >
              Agendar Minha Mentoria
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={handleCTA}
              className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold transition-all duration-300 hover:bg-primary/10"
            >
              Saiba Mais
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-12 border-t border-white/10">
            <p className="text-sm text-gray-400 mb-4">Confiado por artistas e produtores em:</p>
            <div className="flex justify-center items-center gap-8 flex-wrap opacity-60">
              <span className="text-gray-400">🎵 Drum & Bass</span>
              <span className="text-gray-400">🎹 Eletrônica</span>
              <span className="text-gray-400">🎤 Pop</span>
              <span className="text-gray-400">🎸 MPB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
