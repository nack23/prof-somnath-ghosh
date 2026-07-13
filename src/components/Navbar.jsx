import React, { useState, useRef, useEffect } from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "publications", label: "Publications" },
  { id: "gallery", label: "Gallery" },
  { id: "stats", label: "Stats" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const [underline, setUnderline] = useState({ left: 0, width: 0 });
  const [scrolled, setScrolled] = useState(false);
  const btnRefs = useRef({});
  const navRef = useRef(null);
  const headerRef = useRef(null);

  const measure = (id, setter) => {
    const el = btnRefs.current[id];
    const nav = navRef.current;
    if (el && nav) {
      const navBox = nav.getBoundingClientRect();
      const elBox = el.getBoundingClientRect();
      setter({ left: elBox.left - navBox.left, width: elBox.width, ready: true });
    }
  };

  useEffect(() => {
    measure(hovered ?? active, setIndicator);
  }, [active, hovered]);

  useEffect(() => {
    measure(active, setUnderline);
  }, [active]);

  // Re-measure on window resize so pills stay aligned responsively
  useEffect(() => {
    const onResize = () => {
      measure(hovered ?? active, setIndicator);
      measure(active, setUnderline);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, hovered]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: auto-highlight the section currently in view
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id) => {
    setActive(id);
    setOpen(false);

    const target = document.getElementById(id);
    if (!target) return;

    const headerHeight = headerRef.current?.offsetHeight ?? 0;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerHeight - 4;

    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-gradient-to-br from-[#cfc6de] via-[#dcd5ea] to-[#eee9f6] transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between lg:justify-center relative">
        <nav
          ref={navRef}
          onMouseLeave={() => setHovered(null)}
          className="hidden lg:flex items-center relative"
        >
          {/* hover/active pill background */}
          <span
            className="absolute top-1/2 -translate-y-1/2 h-8 rounded-full bg-black/5 transition-all duration-300 ease-out"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
          {/* underline for the truly active item */}
          <span
            className="absolute bottom-0 h-[2px] rounded-full bg-cyan-500 transition-all duration-300 ease-out"
            style={{ left: underline.left, width: underline.width }}
          />
          {navItems.map((item) => (
            <button
              key={item.id}
              ref={(el) => (btnRefs.current[item.id] = el)}
              onMouseEnter={() => setHovered(item.id)}
              onClick={() => go(item.id)}
              className={`relative z-10 px-4 py-2 mx-4 text-[13.5px] tracking-wide transition-colors duration-200 ${
                active === item.id
                  ? "text-black font-semibold"
                  : "text-gray-700 hover:text-black"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <span className="lg:hidden text-[15px] font-semibold text-black tracking-wide">
          {navItems.find((n) => n.id === active)?.label ?? "Menu"}
        </span>

        <button
          className="lg:hidden relative w-9 h-9 flex flex-col justify-center items-center gap-1.5 z-10"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-[1.5px] w-6 bg-black transition-transform duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`block h-[1.5px] w-6 bg-black transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-[1.5px] w-6 bg-black transition-transform duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <nav
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-white ${
          open ? "max-h-[28rem] border-t border-black/10 shadow-md" : "max-h-0"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
          {navItems.map((item, i) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
              className={`text-left px-4 py-3 rounded-lg text-[15px] transition-all duration-300 ${
                open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
              } ${
                active === item.id
                  ? "bg-cyan-50 text-cyan-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-50 active:bg-gray-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}