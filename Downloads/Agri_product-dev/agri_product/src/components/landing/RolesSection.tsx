interface Role {
  id: number;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  href: string;
}

const roles: Role[] = [
  {
    id: 1,
    image: "/roleandregister/RegisterFarmer.png",
    imageAlt: "Farmer working in green field",
    title: "Register as Farmer",
    description:
      "Access weather updates, market prices, advisory, labour and machinery booking.",
    href: "/register/farmer",
  },
  {
    id: 2,
    image: "/roleandregister/videoconsultant.png",
    imageAlt: "Video consultant advising farmer in field",
    title: "Register as Video Consultant",
    description: "Provide expert crop advisory through live video sessions.",
    href: "/register/consultant",
  },
  {
    id: 3,
    image: "/roleandregister/machineryowner.png",
    imageAlt: "Tractor working in agricultural field",
    title: "Register as Machinery Owner",
    description: "List tractors and equipment for rental and manage bookings online.",
    href: "/register/machinery-owner",
  },
  {
    id: 4,
    image: "/roleandregister/labourgrouphead.png",
    imageAlt: "Labour group working in paddy field",
    title: "Register as Labour Group Head",
    description: "Register your labour team and accept farm bookings.",
    href: "/register/labour-head",
  },
];

export default function RolesSection() {
  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-[#1a2e44] tracking-tight mb-3">
            Join the Agri Product Platform
          </h2>
          <p className="text-[16px] text-gray-500">
            Register based on your role and start contributing to smarter farming.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {roles.map((role) => (
            <a
              key={role.id}
              href={role.href}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div
                className="w-[250px] h-[180px] overflow-hidden rounded-[50%] mb-6
                            shadow-md transition-transform duration-300 group-hover:scale-105
                            group-hover:shadow-lg"
              >
                <img src={role.image} alt={role.imageAlt} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[17px] font-bold text-[#1a2e44] leading-snug mb-2">
                {role.title}
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed max-w-[200px]">
                {role.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}