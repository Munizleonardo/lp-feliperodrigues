import { Building2, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground/60 text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="font-bold text-foreground text-lg">Felipe Rodrigues | Creci:</span>
            </div>
            <p className="text-sm opacity-80">
              Transformando sonhos em realidade através do mercado imobiliário.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#sobre" className="hover:text-primary transition-colors">
                  Sobre o Corretor
                </a>
              </li>
              <li>
                <a href="#comprar" className="hover:text-primary transition-colors">
                  Imóveis à Venda
                </a>
              </li>
              <li>
                <a href="#alugar" className="hover:text-primary transition-colors">
                  Imóveis para Alugar
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/felipeerodrigues_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-background/20 text-center text-sm opacity-80">
          <p>Copyright © {currentYear} - Felipe Rodrigues. Todos os direitos reservados.</p>
          <p className="mt-2">CRECI: 12345-F</p>
        </div>
      </div>
    </footer>
  );
};