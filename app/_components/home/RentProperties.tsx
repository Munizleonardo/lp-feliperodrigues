import PropertyCard from "@/app/_components/home/PropertyCard";


export default function RentProperties() {
  const properties = [
    {
      image: "/imovel-aluguel-1.jpg",
      title: "Studio Completo",
      location: "Vila Madalena, São Paulo",
      bedrooms: 1,
      bathrooms: 1,
      area: 45,
      price: "R$ 2.800",
    },
    {
      image: "/imovel-aluguel-2.jpg",
      title: "Apartamento Familiar",
      location: "Moema, São Paulo",
      bedrooms: 3,
      bathrooms: 2,
      area: 95,
      price: "R$ 4.500",
    },
    {
      image: "/imovel-aluguel-3.jpg",
      title: "Residencial Moderno",
      location: "Perdizes, São Paulo",
      bedrooms: 2,
      bathrooms: 2,
      area: 70,
      price: "R$ 3.200",
    },
  ];

  console.log(properties);

  return (
    <section id="alugar" className="section-container bg-secondary/30">
      <h2 className="section-title">Opções para Aluguel</h2>
      <p className="section-subtitle">Encontre o lugar ideal para morar</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property, index) => (
          <PropertyCard key={index} {...property} isRental={true} />
        ))}
      </div>
    </section>
  );
};