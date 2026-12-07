
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LuArrowUpRight,
  LuMapPin,
  LuStar,
  LuPackage,
  LuLandmark,
  LuClock3,
} from "react-icons/lu";

type Destination = {
  id: number;
  name: string;
  country: string;
  region: string;
  description: string;
  image: string;
  alt: string;
  rating: string;
  reviews: number;
  packages: number;
  landmarks: number;
  duration: string;
  price: string;
};

const FILTERS = [
  "All Destinations",
  "Asia",
  "Europe",
  "Middle East",
  "Islands",
  "Africa",
  "Americas",
];

const DESTINATIONS: Destination[] = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    description:
      "Discover tropical beaches, peaceful rice terraces and rich island culture.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85",
    alt: "Tropical landscape in Bali",
    rating: "4.9",
    reviews: 128,
    packages: 12,
    landmarks: 23,
    duration: "5 Days / 4 Nights",
    price: "$850",
  },
  {
    id: 2,
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Europe",
    description:
      "Experience breathtaking mountains and unforgettable alpine journeys.",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=85",
    alt: "Swiss mountain landscape",
    rating: "4.9",
    reviews: 96,
    packages: 15,
    landmarks: 31,
    duration: "6 Days / 5 Nights",
    price: "$1,250",
  },
  {
    id: 3,
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    description:
      "Explore iconic architecture, golden deserts and a vibrant modern city.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    alt: "Dubai skyline",
    rating: "4.8",
    reviews: 214,
    packages: 18,
    landmarks: 27,
    duration: "4 Days / 3 Nights",
    price: "$650",
  },
  {
    id: 4,
    name: "Maldives",
    country: "Maldives",
    region: "Islands",
    description:
      "Escape to turquoise waters, coral reefs and peaceful island resorts.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85",
    alt: "Maldives tropical islands",
    rating: "5.0",
    reviews: 185,
    packages: 14,
    landmarks: 19,
    duration: "5 Days / 4 Nights",
    price: "$1,100",
  },
  {
    id: 5,
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    description:
      "Discover traditional temples, peaceful gardens and Japanese culture.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",
    alt: "Traditional Kyoto architecture",
    rating: "4.9",
    reviews: 142,
    packages: 11,
    landmarks: 35,
    duration: "6 Days / 5 Nights",
    price: "$980",
  },
  {
    id: 6,
    name: "Paris",
    country: "France",
    region: "Europe",
    description:
      "Enjoy romantic streets, iconic landmarks and timeless French charm.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85",
    alt: "Paris and the Eiffel Tower",
    rating: "4.8",
    reviews: 198,
    packages: 16,
    landmarks: 29,
    duration: "5 Days / 4 Nights",
    price: "$1,050",
  },
  {
    id: 7,
    name: "Cape Town",
    country: "South Africa",
    region: "Africa",
    description:
      "Explore dramatic coastlines, scenic mountains and natural beauty.",
    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=85",
    alt: "Cape Town mountain landscape",
    rating: "4.8",
    reviews: 87,
    packages: 9,
    landmarks: 21,
    duration: "6 Days / 5 Nights",
    price: "$920",
  },
  {
    id: 8,
    name: "New York",
    country: "United States",
    region: "Americas",
    description:
      "Experience an energetic city filled with iconic sights and culture.",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=85",
    alt: "New York City skyline",
    rating: "4.9",
    reviews: 167,
    packages: 13,
    landmarks: 32,
    duration: "5 Days / 4 Nights",
    price: "$1,350",
  },
  {
    id: 9,
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    description:
      "Discover whitewashed villages and stunning Mediterranean views.",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85",
    alt: "Santorini coastal architecture",
    rating: "4.9",
    reviews: 112,
    packages: 10,
    landmarks: 18,
    duration: "5 Days / 4 Nights",
    price: "$1,150",
  },
  {
    id: 10,
    name: "Phuket",
    country: "Thailand",
    region: "Asia",
    description:
      "Find beautiful beaches, tropical scenery and island adventures.",
    image:
      "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=85",
    alt: "Tropical beach in Thailand",
    rating: "4.8",
    reviews: 154,
    packages: 12,
    landmarks: 24,
    duration: "4 Days / 3 Nights",
    price: "$590",
  },
  {
    id: 11,
    name: "Istanbul",
    country: "Türkiye",
    region: "Europe",
    description:
      "Explore historic architecture and vibrant modern city life.",
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=85",
    alt: "Istanbul city architecture",
    rating: "4.8",
    reviews: 132,
    packages: 14,
    landmarks: 26,
    duration: "5 Days / 4 Nights",
    price: "$780",
  },
  {
    id: 12,
    name: "Seychelles",
    country: "Seychelles",
    region: "Islands",
    description:
      "Experience secluded beaches and clear tropical island waters.",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85",
    alt: "Seychelles tropical beach",
    rating: "4.9",
    reviews: 76,
    packages: 8,
    landmarks: 17,
    duration: "5 Days / 4 Nights",
    price: "$1,200",
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: {
      duration: 0.2,
    },
  },
};

export default function Destinations() {
  const [activeFilter, setActiveFilter] =
    useState("All Destinations");

  const filteredDestinations = useMemo(() => {
    if (activeFilter === "All Destinations") {
      return DESTINATIONS;
    }

    return DESTINATIONS.filter(
      (destination) => destination.region === activeFilter
    );
  }, [activeFilter]);

  return (
    <main className="min-h-screen bg-[#e8f1fba0]  text-[#111111]">

      {/* Page Introduction */}
     

      {/* Destination Collection */}
      <section className="px-5 py-11  pb-24 sm:px-8 lg:px-12 lg:pb-32">

        {/* Section Heading */}
        <div className="flex flex-col gap-3 border-b border-[#EAEAEA] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className=" mx-auto">

            <h2 className="mt-2 text-4xl font-bold tracking-tight lg:text-4xl sm:text-3xl">
              Discover the World
            </h2>
            <p className="text-[11px] mt-5 font-semibold uppercase tracking-[0.2em] text-[#888888]">
              Explore Destinations
              Handpicked Places
            </p>
          </div>

        </div>

        {/* Centered Category Filters */}
        <div className="mt-8 flex justify-center">
          <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto pb-3">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`shrink-0 border px-5 py-3 text-[12px] font-medium transition-all duration-300 sm:text-[13px] ${
                  activeFilter === filter
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-[#EAEAEA] bg-white text-[#666666] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Destination Cards */}
        <motion.div
          layout
          className="mx-auto mt-8 grid max-w-[1100px] grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((destination) => (
              <motion.article
                key={destination.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="group relative h-85 overflow-hidden rounded-xl bg-[#EAEAEA]"
              >
                {/* Background Image */}
                <motion.img
                  src={destination.image}
                  alt={destination.alt}
                  loading="lazy"
                  decoding="async"
                  whileHover={{ scale: 1.06 }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 h-full w-full rounded-xl object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5" />

                {/* Top Information */}
               {/* Top Information */}
<div className="absolute left-4 right-4 top-4 flex items-center justify-between">
  <span className="rounded-md bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
    {destination.region}
  </span>

  <div className="flex items-center gap-1.5 rounded-md bg-black/40 px-2.5 py-1.5 text-white backdrop-blur-sm">
    <LuStar className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]" />
    <span className="text-xs font-semibold">{destination.rating}</span>
    <span className="text-[10px] text-white/75">
      ({destination.reviews})
    </span>
  </div>
</div>

{/* Bottom Information */}
<div className="absolute inset-x-0 bottom-0 p-5 text-white">

  <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-white/75">
    <LuMapPin className="h-3 w-3" />
    {destination.country}
  </p>

  <h3 className="mt-1.5 text-2xl font-bold tracking-tight">
    {destination.name}
  </h3>

  {/* Travel Information */}
 

  {/* Price and Explore */}
  <div className="mt-4 flex items-end justify-between gap-3">

    <div>
      <p className="text-[9px] font-medium uppercase tracking-widest text-white/70">
        Starting From
      </p>

      <p className="mt-1 text-xl font-bold">
        {destination.price}
      </p>
    </div>

    <button
      type="button"
      onClick={() =>
        window.location.assign(
          `/packages?destination=${encodeURIComponent(
            destination.name.toLowerCase()
          )}`
        )
      }
      className="inline-flex items-center gap-2 rounded-md border border-white/70 px-4 py-2.5 text-[11px] font-semibold transition-all duration-300 hover:bg-white hover:text-[#111111]"
    >
      Explore
      <LuArrowUpRight className="h-3.5 w-3.5" />
    </button>

  </div>
</div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredDestinations.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold">
              No destinations found.
            </p>

            <button
              type="button"
              onClick={() => setActiveFilter("All Destinations")}
              className="mt-4 text-sm font-semibold underline underline-offset-4"
            >
              View all destinations
            </button>
          </div>
        )}

      </section>
    </main>
  );
}
