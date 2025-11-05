"use client"
import { Bed, Bath, Maximize } from "lucide-react";
import { Button } from "@/app/_components/ui/button";

import Image from "next/image"

interface PropertyCardProps {
  image: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  price: string;
  isRental?: boolean;
}

export default function PropertyCard( {
  image,
  title,
  location,
  bedrooms,
  bathrooms,
  area,
  price,
  isRental,
}: PropertyCardProps) {


  return (
    <div
      className="group bg-card rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
      style={{
        boxShadow: "var(--shadow-card)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-card-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-card)";
      }}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          width={600}
          height={400}
        />

        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
          {isRental ? "Aluguel" : "Venda"}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4">{location}</p>

        {/* Features */}
        <div className="flex items-center gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4 text-primary" />
            <span>{bedrooms} Quartos</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4 text-primary" />
            <span>{bathrooms} Banheiros</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="h-4 w-4 text-primary" />
            <span>{area}m²</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <div className="text-2xl font-bold text-primary">{price}</div>
            {isRental && <div className="text-xs text-muted-foreground">/mês</div>}
          </div>
          <Button variant="default" className="bg-primary hover:bg-primary-dark">
            Ver Detalhes
          </Button>
        </div>
      </div>
    </div>
  );
}