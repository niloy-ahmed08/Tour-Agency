
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  LuArrowUpRight,
  LuMapPin,
  LuX,
  LuCalendarDays,
  LuClock3,
  LuCheck,
} from "react-icons/lu";

type Destination = {
  name: string;
  subtitle: string;
  description: string;
  location: string;
  image: string;
  alt: string;
  bestTime: string;
  duration: string;
  experiences: string[];
  slug: string;
};

const DESTINATIONS: Destination[] = [
  {
    name: "Maldives",
    subtitle: "A Private Island Escape",
    description:
      "Spend your days by crystal-clear water, discover quiet islands, and enjoy the beauty of the Indian Ocean.",
    location: "Indian Ocean",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85",
    alt: "Beautiful tropical island surrounded by turquoise water in Maldives",
    bestTime: "November – April",
    duration: "4 – 6 Days",
    experiences: [
      "Island hopping",
      "Snorkeling and diving",
      "Sunset cruises",
      "Overwater villa stays",
    ],
    slug: "maldives",
  },
  {
    name: "Switzerland",
    subtitle: "The Beauty of the Alps",
    description:
      "Explore charming mountain villages, scenic railway routes, and breathtaking alpine landscapes.",
    location: "Central Europe",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=85",
    alt: "Swiss alpine mountain landscape with beautiful scenery",
    bestTime: "June – September",
    duration: "5 – 7 Days",
    experiences: [
      "Mountain train journeys",
      "Alpine village visits",
      "Lake cruises",
      "Mountain excursions",
    ],
    slug: "switzerland",
  },
  {
    name: "Dubai",
    subtitle: "Where Modern Meets Tradition",
    description:
      "From iconic architecture to golden desert sunsets, discover a city full of unforgettable experiences.",
    location: "United Arab Emirates",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    alt: "Dubai skyline illuminated during sunset",
    bestTime: "November – March",
    duration: "4 – 5 Days",
    experiences: [
      "Burj Khalifa visit",
      "Desert safari",
      "Dubai Marina",
      "Shopping and city tours",
    ],
    slug: "dubai",
  },
  {
    name: "Bali",
    subtitle: "Slow Down in Paradise",
    description:
      "Find your own rhythm among tropical beaches, green rice terraces, and peaceful island retreats.",
    location: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1500&q=85",
    alt: "Lush tropical landscape and rice terraces in Bali",
    bestTime: "April – October",
    duration: "5 – 7 Days",
    experiences: [
      "Tropical beaches",
      "Rice terrace visits",
      "Traditional temples",
      "Waterfall exploration",
    ],
    slug: "bali",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export function FeaturedDestinations() {
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);

  useEffect(() => {
    if (!selectedDestination) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedDestination(null);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedDestination]);

  const closeModal = () => setSelectedDestination(null);

  return (
    <>
      <section
        id="destinations"
        className="overflow-hidden bg-[#e8f1fba2] px-5 py-14 text-[#172B45] sm:px-8 lg:px-12 lg:py-[76px]"
      >
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B58A45]">
                Discover Somewhere New
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl lg:text-[42px]">
                Destinations Worth Exploring
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-6 text-gray-500">
                A few places we love, each offering a different way to
                experience the world.
              </p>
            </div>

            <Link
              to="/packages"
              className="group inline-flex w-fit items-center gap-2 border-b border-[#B58A45] pb-1 text-sm font-semibold text-[#172B45] transition-colors hover:text-[#B58A45]"
            >
              View All Packages
              <LuArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>

          {/* Destination Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {DESTINATIONS.map((destination, index) => (
              <motion.article
                key={destination.slug}
                variants={cardVariants}
                onClick={() => setSelectedDestination(destination)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedDestination(destination);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Explore ${destination.name}`}
                className="group cursor-pointer outline-none"
              >
                <div className="relative h-[250px] overflow-hidden rounded-xl bg-[#E8E8E4] sm:h-[270px] lg:h-[285px]">
                  <motion.img
                    src={destination.image}
                    alt={destination.alt}
                    loading="lazy"
                    decoding="async"
                    whileHover={{ scale: 1.055 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#172B45]">
                    <LuMapPin size={12} />
                    {destination.location}
                  </span>

                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#172B45] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#B58A45] group-hover:text-white">
                    <LuArrowUpRight size={17} />
                  </span>
                </div>

                <div className="px-1 pt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B58A45]">
                        {destination.subtitle}
                      </p>

                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#172B45]">
                        {destination.name}
                      </h3>
                    </div>

                    <span className="mt-1 text-[11px] font-medium text-gray-400">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-[13px] leading-[1.7] text-gray-500">
                    {destination.description}
                  </p>

                  <div className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-[#172B45] transition-colors group-hover:text-[#B58A45]">
                    Discover Destination
                    <LuArrowUpRight size={14} />
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Destination Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="destination-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[88vh] w-full max-w-[620px] overflow-y-auto rounded-xl bg-white shadow-2xl"
            >
              <div className="relative h-[210px] sm:h-[245px]">
                <img
                  src={selectedDestination.image}
                  alt={selectedDestination.alt}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close destination details"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#172B45] transition hover:bg-[#B58A45] hover:text-white"
                >
                  <LuX size={19} />
                </button>

                <div className="absolute bottom-5 left-6 text-white">
                  <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-white/80">
                    <LuMapPin size={13} />
                    {selectedDestination.location}
                  </p>
                  <h2
                    id="destination-modal-title"
                    className="mt-1 text-3xl font-semibold"
                  >
                    {selectedDestination.name}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-sm leading-6 text-gray-500">
                  {selectedDestination.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4 border-y border-gray-100 py-4">
                  <div>
                    <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      <LuCalendarDays size={15} />
                      Best Time
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#172B45]">
                      {selectedDestination.bestTime}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      <LuClock3 size={15} />
                      Duration
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#172B45]">
                      {selectedDestination.duration}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-base font-semibold text-[#172B45]">
                    Experiences to Enjoy
                  </h3>

                  <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedDestination.experiences.map((experience) => (
                      <li
                        key={experience}
                        className="flex items-center gap-2 text-[13px] text-gray-600"
                      >
                        <LuCheck className="shrink-0 text-[#B58A45]" size={16} />
                        {experience}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-gray-100 pt-5">
                  <Link
                    to={`/packages?destination=${selectedDestination.slug}`}
                    onClick={closeModal}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B58A45]"
                  >
                    Explore Packages
                    <LuArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FeaturedDestinations;
