import ServicesCard from "./ServiceCard";

const services = [
  {
    id: 1,
    image: "/coreservice/laborcard.png",
    imageAlt: "Agricultural workers planting in rice paddy field",
    title: "Skilled Labour Hiring",
    description:
      "Hire verified agricultural labour teams for planting, harvesting, and field operations.",
    buttonLabel: "HIRE LABOUR",
    buttonHref: "/hire-labour",
  },
  {
    id: 2,
    image: "/coreservice/machinery_rental.png",
    imageAlt: "Green tractor with spray equipment in a field",
    title: "Farm Machinery Rental",
    description:
      "Book tractors and agricultural equipment with flexible time-slot scheduling.",
    buttonLabel: "RENT MACHINERY",
    buttonHref: "/rent-machinery",
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#1a2e44] tracking-tight mb-3">
            Core Services
          </h2>
          <p className="text-[17px] text-gray-500 font-normal">
            Everything you need for modern farming
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {services.map((service) => (
            <ServicesCard key={service.id} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}