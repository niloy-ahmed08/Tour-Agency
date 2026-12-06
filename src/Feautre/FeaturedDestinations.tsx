import { Link } from "react-router";
import { motion } from "motion/react";
import { LuArrowUpRight, LuMapPin } from "react-icons/lu";

type Destination = {
  name: string;
  subtitle: string;
  description: string;
  location: string;
  image: string;
  alt: string;
  itemClass: string;
  frameClass: string;
  wide?: boolean;
};

const DESTINATIONS: Destination[] = [
  {
    name: "Maldives",
    subtitle: "Tropical Paradise",
    description:
      "Glass-clear lagoons and low islands set far out in the Indian Ocean.",
    location: "Indian Ocean",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1800&q=80",
    alt: "Aerial view of turquoise lagoons and small islands in the Maldives",
    itemClass: "lg:col-span-7 lg:row-span-2",
    frameClass: "h-[440px] sm:h-[500px] lg:h-[640px]",
  },
  {
    name: "Switzerland",
    subtitle: "Alpine Wonders",
    description:
      "High passes, quiet valleys, and peaks that stay bright late into the day.",
    location: "Switzerland",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=80",
    alt: "Snow-covered alpine peaks rising above a valley in Switzerland",
    itemClass: "lg:col-span-5",
    frameClass: "h-[300px] sm:h-[320px] lg:h-[300px]",
  },
  {
    name: "Dubai",
    subtitle: "Beyond Imagination",
    description:
      "Desert light, a long waterfront, and a skyline built at a different scale.",
    location: "United Arab Emirates",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
    alt: "Dubai skyline and the Burj Khalifa at dusk",
    itemClass: "lg:col-span-5",
    frameClass: "h-[300px] sm:h-[320px] lg:h-[300px]",
  },
  {
    name: "Bali",
    subtitle: "Island of Serenity",
    description:
      "Terraced hills, warm coast, and a slower pace between the rice and the sea.",
    location: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1800&q=80",
    alt: "Lush green hillside and tropical landscape in Bali, Indonesia",
    itemClass: "lg:col-span-12",
    frameClass: "h-[380px] sm:h-[420px] lg:h-[460px]",
    wide: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

function DestinationLink({ name }: { name: string }) {
  return (
    <Link
      to="/destinations"
      aria-label={`Explore ${name}`}
      className="group/link mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
    >
      Explore Destination
      <LuArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

function DestinationCopy({ destination }: { destination: Destination }) {
  return (
    <>
      <p className="flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] text-[#777777]">
        <LuMapPin className="h-3.5 w-3.5" aria-hidden="true" />
        {destination.location}
      </p>
      <h3 className="mt-2 text-[1.65rem] font-medium leading-none tracking-[-0.03em] text-[#111111]">
        {destination.name}
      </h3>
      <p className="mt-2 text-[13px] uppercase tracking-[0.14em] text-[#777777]">
        {destination.subtitle}
      </p>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#777777]">
        {destination.description}
      </p>
      <DestinationLink name={destination.name} />
    </>
  );
}

export function FeaturedDestinations() {
  return (
    <section
      aria-labelledby="featured-destinations-heading"
      className="w-full overflow-x-clip bg-[#F7F7F5] px-5 py-20 text-[#111111] sm:px-8 lg:px-12 lg:py-28"
    >
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#777777] sm:text-xs">
          Explore the World
        </p>
        <h2
          id="featured-destinations-heading"
          className="mt-4 text-[2.4rem] font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
        >
          Find Your Next Escape
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#777777] sm:text-base">
          From tropical coastlines to breathtaking mountain landscapes, discover
          destinations that make every journey unforgettable.
        </p>
      </motion.header>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
        }}
        className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10"
      >
        {DESTINATIONS.map((destination) => (
          <motion.li
            key={destination.name}
            variants={cardVariants}
            className={destination.itemClass}
          >
            <figure
              className={
                destination.wide
                  ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-10"
                  : undefined
              }
            >
              <div
                className={`overflow-hidden bg-[#EAEAEA] ${destination.frameClass} ${
                  destination.wide ? "lg:col-span-8" : ""
                }`}
              >
                <motion.img
                  src={destination.image}
                  alt={destination.alt}
                  width={1600}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  whileHover={{ scale: 1.045 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />
              </div>

              <figcaption
                className={destination.wide ? "mt-5 lg:col-span-4 lg:mt-0" : "mt-5"}
              >
                <DestinationCopy destination={destination} />
              </figcaption>
            </figure>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

export default FeaturedDestinations;
