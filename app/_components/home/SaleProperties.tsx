import PropertyCard from "@/app/_components/home/PropertyCard";


export default function SaleProperties() {
  const properties = [
    {
      image: "/imovel-venda-1.jpg",
      title: "Apartamento Moderno",
      location: "Jardins, São Paulo",
      bedrooms: 3,
      bathrooms: 2,
      area: 120,
      price: "R$ 850.000",
    },
    {
      image: "/imovel-venda-2.jpg",
      title: "Casa Contemporânea",
      location: "Alphaville, Barueri",
      bedrooms: 4,
      bathrooms: 3,
      area: 250,
      price: "R$ 1.200.000",
    },
    {
      image: "/imovel-venda-3.jpg",
      title: "Cobertura Premium",
      location: "Brooklin, São Paulo",
      bedrooms: 3,
      bathrooms: 3,
      area: 180,
      price: "R$ 1.500.000",
    },
  ];

  return (
    <section id="comprar" className="section-container">
      <h2 className="section-title">Imóveis para Comprar</h2>
      <p className="section-subtitle">Oportunidades selecionadas para você</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property, index) => (
          <PropertyCard key={index} {...property} isRental={false} />
        ))}
      </div>
    </section>
  );
};
