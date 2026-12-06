import { Link } from "react-router";
import { motion } from "motion/react";

/** Real photograph of a tropical shoreline. Sean Oulashin, via Unsplash. */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-76px)] w-full overflow-hidden bg-[#111111] text-[#FFFFFF]"
    >
      <motion.img
        src={HERO_IMAGE}
        alt=""
        aria-hidden="true"
        width={2400}
        height={1600}
        fetchPriority="high"
        decoding="async"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover object-[center_62%]"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#111111]/75 via-[#111111]/45 to-[#111111]/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#111111]/55 via-transparent to-[#111111]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full items-end px-5 pb-20 pt-16 sm:px-8 sm:pb-24 lg:items-center lg:px-12 lg:pb-16 lg:pt-16">
        <div className="w-full max-w-3xl">
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
            className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/70 sm:text-xs"
          >
            Discover the World with WanderWay
          </motion.p>

          <motion.h1
            id="hero-heading"
            {...fadeUp}
            transition={{ duration: 0.75, delay: 0.24, ease: "easeOut" }}
            className="mt-5 max-w-4xl font-sans text-[2.35rem] font-medium leading-[1.08] tracking-[-0.035em] text-[#FFFFFF] sm:text-6xl sm:leading-[1.04] lg:text-[5.15rem]"
          >
            The World Is Waiting.
            <span className="mt-1 block">Let&apos;s Explore.</span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.38, ease: "easeOut" }}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg"
          >
            Discover extraordinary destinations, unforgettable experiences and
            journeys designed around you.
          </motion.p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, delay: 0.5, ease: "easeOut" }}
            >
              <Link
                to="/destinations"
                className="inline-flex h-12 w-full items-center justify-center bg-[#FFFFFF] px-6 text-[13px] font-medium tracking-[0.02em] text-[#111111] transition-colors duration-200 hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] sm:w-auto"
              >
                Explore Destinations
              </Link>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, delay: 0.62, ease: "easeOut" }}
            >
              <Link
                to="/booking"
                className="inline-flex h-12 w-full items-center justify-center border border-white/45 px-6 text-[13px] font-medium tracking-[0.02em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] sm:w-auto"
              >
                Plan Your Journey
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.24em] text-white/70">
          Scroll
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block h-8 w-px bg-white/80"
        />
      </motion.div>
    </section>
  );
}

export default Hero;
