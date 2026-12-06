import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { HiOutlineMenuAlt4, HiOutlineX } from "react-icons/hi";
import { LuCompass } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";

type NavItem = {
  label: string;
  to: string;
};

const NAV_LINKS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Destinations", to: "/destinations" },
  { label: "Packages", to: "/packages" },
 
  { label: "Visa Services", to: "/visa" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/** Demo number only. Replace with the agency WhatsApp line before launch. */
const WHATSAPP_HREF =
  "https://wa.me/8801700000000?text=Hello%20WanderWay%2C%20I%20would%20like%20to%20plan%20a%20trip.";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]";

function navLinkClass(isActive: boolean, mobile = false) {
  const base = mobile
    ? "group flex items-center justify-between border-b border-[#EAEAEA] py-3.5 text-[15px] tracking-[-0.01em]"
    : "group relative py-1 text-[12px] font-medium uppercase tracking-[0.16em]";

  const state = isActive
    ? "text-[#111111]"
    : "text-[#777777] hover:text-[#111111]";

  return `${base} ${state} ${focusRing} transition-colors duration-200`;
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`sticky top-0 z-50 border-b bg-[#FFFFFF] transition-colors duration-300 ${
        scrolled || menuOpen ? "border-[#EAEAEA]" : "border-transparent"
      }`}
    >
      <div className="flex h-[76px] w-full items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="WanderWay, home"
          className={`flex items-center gap-3 ${focusRing}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#EAEAEA] text-[#111111] transition-colors duration-200 hover:border-[#111111]">
            <LuCompass className="h-[17px] w-[17px]" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-[1.45rem] font-medium leading-none tracking-[-0.02em] text-[#111111]">
              WanderWay
            </span>
            <span className="mt-1.5 hidden text-[10px] uppercase tracking-[0.2em] text-[#777777] sm:block">
              Explore More. Experience More.
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => navLinkClass(isActive)}
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-[#111111] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp WanderWay, demo number"
            className={`hidden items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#777777] transition-colors duration-200 hover:text-[#111111] sm:inline-flex ${focusRing}`}
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>

          <Link
            to="/booking"
            className={`hidden bg-[#111111] px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#333333] xl:inline-flex ${focusRing}`}
          >
            Plan Your Trip
          </Link>

          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center text-[#111111] transition-colors duration-200 hover:text-[#777777] xl:hidden ${focusRing}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <HiOutlineX className="h-6 w-6" aria-hidden="true" />
            ) : (
              <HiOutlineMenuAlt4 className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#EAEAEA] bg-[#FFFFFF] xl:hidden"
          >
            <nav className="px-5 pb-6 pt-2 sm:px-8" aria-label="Mobile">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * index, duration: 0.22 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) => navLinkClass(isActive, true)}
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        <span
                          className={`h-px w-4 bg-[#111111] transition-opacity duration-200 ${
                            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/booking"
                  onClick={closeMenu}
                  className={`inline-flex items-center justify-center bg-[#111111] px-4 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#333333] ${focusRing}`}
                >
                  Plan Your Trip
                </Link>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMenu}
                  aria-label="WhatsApp WanderWay, demo number"
                  className={`inline-flex items-center justify-center gap-2 border border-[#EAEAEA] px-4 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 hover:border-[#111111] sm:hidden ${focusRing}`}
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
