import { Award, Users, Home } from "lucide-react";
import corretorPerfil from "@/public/corretor-perfil.png";
import Image from "next/image";
import Link from "next/link";


export default function AboutSection() {
  return (
    <section id="sobre" className="section-container bg-secondary/50">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Image Column */}
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
            <Image
              src={corretorPerfil}
              alt="Felipe Rodrigues - Corretor de Imóveis"
              className="w-full h-auto object-cover"
              width={600}
              height={400}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          </div>
          
          {/* Floating Stats Card */}
          <div className="flex flex-col justify-center bg-card rounded-xl p-6 shadow-lg">
            <div className="flex justify-center text-4xl font-bold text-primary mb-1">5+</div>
            <div className="flex justify-center text-sm text-muted-foreground">Anos de Experiência</div>
          </div>
        </div>

        {/* Content Column */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Conheça seu Corretor</h2>
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-primary mb-1">Felipe Rodrigues</h3>
            <p className="text-muted-foreground mb-1">Agente Imobiliário na <Link href="https://www.instagram.com/lagos.imoveis23/" target="_blank"><span className="font-bold text-primary hover:text-foreground">Lagos Imóveis</span></Link></p>
            <p className="text-sm font-medium">CRECI: 12345-F</p>
          </div>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Com alguns anos de experiência no mercado imobiliário, minha missão é 
            transformar sonhos em realidade. Especialista em imóveis residenciais e comerciais, 
            ofereço atendimento personalizado e comprometimento total com cada cliente. Seja 
            comprando, vendendo ou alugando, você terá ao seu lado um parceiro dedicado ao 
            seu sucesso.
          </p>

          {/* Features */}
          <div className="flex justify-center gap-6">
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div className="font-semibold">Certificado</div>
              <div className="text-sm text-muted-foreground">CRECI Ativo</div>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div className="font-semibold">150+</div>
              <div className="text-sm text-muted-foreground">Clientes Felizes</div>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Home className="h-6 w-6 text-primary" />
              </div>
              <div className="font-semibold">100+</div>
              <div className="text-sm text-muted-foreground">Negócios Fechados</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};