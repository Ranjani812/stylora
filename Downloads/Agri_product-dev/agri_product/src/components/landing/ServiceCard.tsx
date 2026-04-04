interface ServiceCardProps {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export default function ServiceCard({
  image,
  imageAlt,
  title,
  description,
  buttonLabel,
  buttonHref,
}: ServiceCardProps) {
  return (
    <div
      className="rounded-2xl overflow-hidden bg-[#2b8fa8] shadow-md
                 transition-transform duration-300 hover:-translate-y-1
                 hover:shadow-xl flex flex-col group"
    >
      <div className="w-full h-[280px] overflow-hidden shrink-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center
                     transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="px-7 pt-7 pb-8 flex flex-col gap-3 flex-1">
        <h3 className="text-[22px] font-bold text-white leading-snug">{title}</h3>
        <p className="text-[15px] text-white opacity-90 leading-relaxed flex-1">{description}</p>
        <a
          href={buttonHref}
          className="mt-2 self-start inline-block px-6 py-3
                     border-2 border-white rounded-md
                     text-white text-[13px] font-bold tracking-widest uppercase
                     transition-colors duration-200
                     hover:bg-white hover:text-[#2b8fa8]"
        >
          {buttonLabel}
        </a>
      </div>
    </div>
  );
}