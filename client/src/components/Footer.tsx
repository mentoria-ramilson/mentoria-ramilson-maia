export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Mentoria Ramilson Maia</h3>
            <p className="text-gray-400 text-sm">
              Produção Musical na Prática. Transformando artistas em produtores profissionais.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Programa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  Módulos
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  Bônus
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:drumandbassbrazuca@gmail.com" className="text-gray-400 hover:text-primary transition-colors">
                  Email
                </a>
              </li>
              <li>
                <a href="https://wa.link/nlootq" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/ramilsonmaiaoficial/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© {currentYear} Mentoria Ramilson Maia. Todos os direitos reservados.</p>
            <p className="mt-4 md:mt-0">
              Desenvolvido com <span className="text-primary">♪</span> para produtores
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
