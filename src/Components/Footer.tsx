



import { Link } from "react-router";
import {
  LuArrowUpRight,
  LuMapPin,
  LuPhone,
  LuMail,
  LuFacebook,
  LuInstagram,
  LuLinkedin,
  LuArrowRight,
} from "react-icons/lu";

const Footer = () => {
  return (
    <footer className="bg-[#172B45] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 lg:px-12 lg:pt-14">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.1fr] lg:gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B58A45] text-lg font-bold text-white">
                W
              </span>
              <span className="text-xl font-bold tracking-wide">
                Wander<span className="text-[#D6B477]">Way.</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-[13px] leading-6 text-gray-300">
              Discover new destinations, plan meaningful journeys, and travel
              with confidence. We're here to make every journey easier.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: LuFacebook, href: "#" },
                { icon: LuInstagram, href: "#" },
                { icon: LuLinkedin, href: "#" },
              ].map(({ icon: Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  aria-label={["Facebook", "Instagram", "LinkedIn"][index]}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-gray-300 transition hover:border-[#B58A45] hover:bg-[#B58A45] hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-wide">
              Quick Links
            </h3>

            <ul className="space-y-3 text-[13px] text-gray-300">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Destinations", "/destinations"],
                ["Packages", "/packages"],
                ["Contact Us", "/contact"],
              ].map(([label, path]) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="transition hover:pl-1 hover:text-[#D6B477]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-wide">
              Our Services
            </h3>

            <ul className="space-y-3 text-[13px] text-gray-300">
              {[
                "Visa Assistance",
                "Flight Booking",
                "International Tours",
                "Domestic Tours",
                "Hotel Booking",
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="transition hover:pl-1 hover:text-[#D6B477]"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-wide">
              Get In Touch
            </h3>

            <ul className="space-y-4 text-[13px] text-gray-300">
              <li className="flex items-start gap-3">
                <LuMapPin className="mt-0.5 shrink-0 text-[#D6B477]" size={17} />
                <span>Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-center gap-3">
                <LuPhone className="shrink-0 text-[#D6B477]" size={17} />
                <span>+880 1XXX-XXXXXX</span>
              </li>

              <li className="flex items-center gap-3">
                <LuMail className="shrink-0 text-[#D6B477]" size={17} />
                <span>info@wanderway.com</span>
              </li>
            </ul>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#D6B477] transition hover:gap-3"
            >
              Talk to Our Team
              <LuArrowRight size={15} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} WanderWay. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5 text-xs text-gray-400">
            <Link to="/privacy-policy" className="transition hover:text-[#D6B477]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-[#D6B477]">
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

