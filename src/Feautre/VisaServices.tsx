
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FiArrowUpRight,
  FiClock,
  FiFileText,
  FiHeadphones,
  FiShield,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";

type VisaCountry = {
  id: number;
  name: string;
  flag: string;
  image: string;
  visaTypes: string[];
  processing: string;
  description: string;
};

const countries: VisaCountry[] = [
  {
    id: 1,
    name: "United Arab Emirates",
    flag: "🇦🇪",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    visaTypes: ["Tourist Visa", "Visit Visa"],
    processing: "Processing time varies",
    description: "Explore Dubai and experience the beauty of the UAE.",
  },
  {
    id: 2,
    name: "Thailand",
    flag: "🇹🇭",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800",
    visaTypes: ["Tourist Visa", "Single Entry"],
    processing: "Processing time varies",
    description: "Discover tropical beaches, culture and beautiful cities.",
  },
  {
    id: 3,
    name: "Malaysia",
    flag: "🇲🇾",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
    visaTypes: ["Tourist Visa", "Multiple Entry"],
    processing: "Processing time varies",
    description: "Experience modern cities and beautiful natural places.",
  },
  {
    id: 4,
    name: "Singapore",
    flag: "🇸🇬",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800",
    visaTypes: ["Tourist Visa", "Visit Visa"],
    processing: "Processing time varies",
    description: "Visit one of Asia's most exciting destinations.",
  },
  {
    id: 5,
    name: "Turkey",
    flag: "🇹🇷",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800",
    visaTypes: ["Tourist Visa", "Visit Visa"],
    processing: "Processing time varies",
    description: "Explore historic architecture and unique landscapes.",
  },
  {
    id: 6,
    name: "United Kingdom",
    flag: "🇬🇧",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800",
    visaTypes: ["Standard Visitor", "Business Visa"],
    processing: "Processing time varies",
    description: "Discover historic landmarks and vibrant cities.",
  },
  {
    id: 7,
    name: "France",
    flag: "🇫🇷",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    visaTypes: ["Schengen Visa", "Tourist Visa"],
    processing: "Processing time varies",
    description: "Experience art, culture and unforgettable destinations.",
  },
  {
    id: 8,
    name: "Italy",
    flag: "🇮🇹",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800",
    visaTypes: ["Schengen Visa", "Tourist Visa"],
    processing: "Processing time varies",
    description: "Discover beautiful coastlines and historic cities.",
  },
  {
    id: 9,
    name: "United States",
    flag: "🇺🇸",
    image: "https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?w=800",
    visaTypes: ["Visitor Visa", "Business Visa"],
    processing: "Processing time varies",
    description: "Plan your journey to the United States.",
  },
  {
    id: 10,
    name: "Canada",
    flag: "🇨🇦",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800",
    visaTypes: ["Visitor Visa", "Business Visa"],
    processing: "Processing time varies",
    description: "Explore Canada's cities and natural beauty.",
  },
  {
    id: 11,
    name: "Australia",
    flag: "🇦🇺",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800",
    visaTypes: ["Visitor Visa", "Tourist Visa"],
    processing: "Processing time varies",
    description: "Discover Australia's iconic destinations.",
  },
  {
    id: 12,
    name: "Japan",
    flag: "🇯🇵",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    visaTypes: ["Tourist Visa", "Visit Visa"],
    processing: "Processing time varies",
    description: "Experience Japan's culture and modern lifestyle.",
  },
];

const supportItems = [
  {
    icon: FiHeadphones,
    title: "24/7 Support",
    description: "We're here when you need us",
  },
  {
    icon: FiShield,
    title: "Trusted Guidance",
    description: "Helpful visa application guidance",
  },
  {
    icon: FiFileText,
    title: "Document Support",
    description: "Assistance with your documents",
  },
  {
    icon: FiCheckCircle,
    title: "Application Assistance",
    description: "Support throughout your process",
  },
];

type ApplicationForm = {
  name: string;
  email: string;
  phone: string;
  destination: string;
  visaType: string;
  travelDate: string;
};

const initialForm: ApplicationForm = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  visaType: "",
  travelDate: "",
};

export default function VisaServices() {
  const [selectedCountry, setSelectedCountry] =
    useState<VisaCountry | null>(null);

  const [checkerCountry, setCheckerCountry] = useState("");
  const [checkerType, setCheckerType] = useState("Tourist Visa");

  const [form, setForm] = useState<ApplicationForm>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (field: keyof ApplicationForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const applyForCountry = (country: VisaCountry) => {
    setForm((previous) => ({
      ...previous,
      destination: country.name,
      visaType: country.visaTypes[0],
    }));

    setSelectedCountry(null);

    document.getElementById("apply-visa")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleChecker = () => {
    const country = countries.find(
      (item) => item.name === checkerCountry
    );

    if (country) {
      setSelectedCountry(country);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className=" text-[#111111]">
      {/* HERO */}
      <section className=" bg-white px-5 py-4 sm:px-8 lg:px-12 lg:py-5">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-5 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#777777]">
              WANDERWAY VISA SERVICES
            </span>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Your Journey
              <br />
              Starts With the
              <br />
              Right Visa.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#666666] sm:text-base">
              Make your international travel plans easier with reliable
              visa guidance, document assistance and dedicated support
              throughout your application journey.
            </p>

            <a
              href="#visa-destinations"
              className="mt-8 inline-flex items-center gap-3 bg-[#111111] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#333333]"
            >
              Explore Visa Services
              <FiArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* VISA CHECKER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white p-6 shadow-[0_12px_45px_rgba(0,0,0,0.05)] sm:p-8"
          >
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#888888]">
              QUICK VISA CHECK
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight">
              Check Visa Requirements
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#777777]">
              Select your destination and visa category to explore our
              available assistance.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Select Destination
                </label>
                <select
                  value={checkerCountry}
                  onChange={(e) => setCheckerCountry(e.target.value)}
                  className="w-full border border-[#E7E7E7] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                >
                  <option value="">Choose a country</option>
                  {countries.map((country) => (
                    <option key={country.id} value={country.name}>
                      {country.flag} {country.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Visa Category
                </label>
                <select
                  value={checkerType}
                  onChange={(e) => setCheckerType(e.target.value)}
                  className="w-full border border-[#E7E7E7] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                >
                  <option>Tourist Visa</option>
                  <option>Visit Visa</option>
                  <option>Business Visa</option>
                  <option>Student Visa</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleChecker}
                disabled={!checkerCountry}
                className="flex w-full items-center justify-center gap-2 bg-[#111111] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Check Visa Options
                <FiArrowUpRight />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SUPPORT FEATURES */}
      <section className="border-b border-[#EEEEEE]  bg-white px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 md:grid-cols-4">
          {supportItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="text-center"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center bg-[#F5F5F3] text-[#222222]">
                  <Icon size={20} />
                </div>

                <h3 className="mt-3 text-sm font-bold">{item.title}</h3>
                <p className="mt-1 text-xs leading-5 text-[#888888]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* VISA DESTINATIONS */}
      <section
        id="visa-destinations"
        className="bg-[#e8f1fba0] px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#888888]">
              EXPLORE VISA DESTINATIONS
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Where Would You Like to Go?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#777777]">
              Choose your destination and let us help you prepare for
              your next journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {countries.map((country, index) => (
              <motion.article
                key={country.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
                className="overflow-hidden border border-[#EAEAEA] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />

                  <div className="absolute left-3 top-3 bg-white px-3 py-1.5 text-xs font-semibold">
                    Visa Assistance
                  </div>
                </div>

                <div className="px-4 py-5 text-center">
                  <div className="text-3xl">{country.flag}</div>

                  <h3 className="mt-2 text-base font-bold">
                    {country.name}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#888888]">
                    {country.description}
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {country.visaTypes.map((type) => (
                      <span
                        key={type}
                        className="bg-[#F5F5F3] px-2.5 py-1.5 text-[10px] font-semibold text-[#555555]"
                      >
                        {type}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#777777]">
                    <FiClock size={13} />
                    {country.processing}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCountry(country)}
                    className="mt-5 flex w-full items-center justify-center gap-2 border border-[#111111] px-4 py-3 text-xs font-bold transition hover:bg-[#111111] hover:text-white"
                  >
                    Explore Visa Details
                    <FiArrowUpRight size={15} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* APPLY FOR VISA */}
      <section
        id="apply-visa"
        className="scroll-mt-2 bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:pt-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#888888]">
              START YOUR APPLICATION
            </span>

            <h2 className="mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Apply for Your Visa With Confidence.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#777777]">
              Share your travel details with us. Our team will help you
              understand the next steps for your visa application.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-sm font-semibold">
                <FiCheckCircle className="text-[#555555]" size={18} />
                Personal application assistance
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold">
                <FiCheckCircle className="text-[#555555]" size={18} />
                Clear guidance on required documents
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold">
                <FiCheckCircle className="text-[#555555]" size={18} />
                Support throughout the process
              </div>
            </div>
          </div>

          <div className="bg-[#f0f5f9] p-6 sm:p-8">
            <h3 className="text-xl font-bold">Visa Application Form</h3>
            <p className="mt-2 text-sm text-[#777777]">
              Fill in your information to get started.
            </p>

            {submitted ? (
              <div className="mt-8 border border-[#DDDDDD] bg-white p-7 text-center">
                <FiCheckCircle className="mx-auto text-3xl" />
                <h4 className="mt-3 text-lg font-bold">
                  Application Received
                </h4>
                <p className="mt-2 text-sm text-[#777777]">
                  This is a demo confirmation. Connect a backend to
                  receive and process real applications.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialForm);
                  }}
                  className="mt-5 text-sm font-bold underline"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Full Name
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => updateForm("name", e.target.value)}
                      placeholder="Your full name"
                      className="w-full border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      placeholder="Your email address"
                      className="w-full border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateForm("phone", e.target.value)}
                      placeholder="+880"
                      className="w-full border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Destination
                    </label>
                    <select
                      required
                      value={form.destination}
                      onChange={(e) =>
                        updateForm("destination", e.target.value)
                      }
                      className="w-full border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                    >
                      <option value="">Select country</option>
                      {countries.map((country) => (
                        <option key={country.id} value={country.name}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Visa Type
                    </label>
                    <select
                      required
                      value={form.visaType}
                      onChange={(e) =>
                        updateForm("visaType", e.target.value)
                      }
                      className="w-full border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                    >
                      <option value="">Select visa type</option>
                      <option>Tourist Visa</option>
                      <option>Visit Visa</option>
                      <option>Business Visa</option>
                      <option>Student Visa</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Expected Travel Date
                    </label>
                    <input
                      required
                      type="date"
                      value={form.travelDate}
                      onChange={(e) =>
                        updateForm("travelDate", e.target.value)
                      }
                      className="w-full border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 bg-[#111111] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#333333]"
                >
                  Submit Application
                  <FiArrowUpRight size={17} />
                </button>

                <p className="text-center text-[11px] leading-5 text-[#888888]">
                  Submitting this demo form does not send your information
                  to a server.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* VISA DETAILS MODAL */}
      <AnimatePresence>
        {selectedCountry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
            onClick={() => setSelectedCountry(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden bg-white"
            >
              <button
                onClick={() => setSelectedCountry(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-white text-[#111111]"
                aria-label="Close details"
              >
                <FiX size={19} />
              </button>

              <img
                src={selectedCountry.image}
                alt={selectedCountry.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-6 text-center">
                <div className="text-3xl">{selectedCountry.flag}</div>

                <h3 className="mt-2 text-2xl font-bold">
                  {selectedCountry.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#777777]">
                  {selectedCountry.description}
                </p>

                <div className="mt-5 border-y border-[#EEEEEE] py-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
                    Available Visa Categories
                  </p>

                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {selectedCountry.visaTypes.map((type) => (
                      <span
                        key={type}
                        className="bg-[#F5F5F3] px-3 py-2 text-xs font-semibold"
                      >
                        {type}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-xs text-[#777777]">
                    <FiClock className="mr-1 inline" />
                    {selectedCountry.processing}
                  </p>
                </div>

                <p className="mt-4 text-xs leading-5 text-[#888888]">
                  Visa requirements, fees and processing times depend on
                  the destination and applicant's circumstances. Final
                  decisions are made by the relevant authorities.
                </p>

                <button
                  onClick={() => applyForCountry(selectedCountry)}
                  className="mt-5 flex w-full items-center justify-center gap-2 bg-[#111111] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#333333]"
                >
                  Apply for Visa
                  <FiArrowUpRight />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
