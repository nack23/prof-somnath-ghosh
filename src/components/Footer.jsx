import React from "react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Research", href: "#research" },
  { label: "Publications", href: "#publications" },
  { label: "Gallery", href: "#gallery" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="w-full bg-gradient-to-br from-[#1c1c3a] to-[#2a2a5a] relative overflow-hidden">

      {/* subtle glow, same as stats section */}
      <div  className="pointer-events-none absolute -top-1/2 -left-1/2 w-[200%] h-[200%] rotate-[25deg] bg-[radial-gradient(circle,rgba(124,58,237,0.15),transparent_70%)]"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 md:px-12 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 text-center sm:text-left">

          {/* About */}
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              Prof. Somnath Ghosh
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#c4b5fd]">
              Assistant Professor, IIT Delhi
            </p>
            <p className="mt-3 text-[13px] sm:text-sm text-[#e0e0ff] leading-relaxed max-w-xs mx-auto sm:mx-0">
              Department of Chemical Engineering, working on Microfluidics,
              CFD, Fluid Mechanics and Colloids.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 items-center sm:items-start">
              {quickLinks.map((link, i) => (
                <li key={i}>
                 <a
                    href={link.href}
                    className="text-[13px] sm:text-sm text-[#e0e0ff] hover:text-[#ff4d6d] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white tracking-wide uppercase">
              Contact
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 items-center sm:items-start text-[13px] sm:text-sm text-[#e0e0ff]">
              <li>
                <a
                  href="mailto:somnath@iitd.ac.in"
                  className="hover:text-[#ff4d6d] transition-colors duration-200"
                >
                  somnath@iitd.ac.in
                </a>
              </li>
              <li className="flex items-start gap-1.5 justify-center sm:justify-start max-w-[220px]">
                <span className="leading-relaxed">
                  Department of Chemical Engineering, IIT Delhi Main Road, IIT
                  Campus, Hauz Khas, New Delhi, Delhi, India
                </span>
              </li>
              <li>New Delhi, Delhi, India - 110016</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-10 sm:mt-12 border-t border-white/10"></div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-[12px] sm:text-[13px] text-[#a5a0d6]">
            © {year} Research Group, IIT Delhi. All
            rights reserved.
          </p>
          <p className="text-[12px] sm:text-[13px] text-[#a5a0d6]">
            Department of Chemical Engineering
          </p>
        </div>

        {/* Designer credit */}
        <div className="mt-4 text-center">
          <p className="text-[12px] sm:text-[13px] text-[#8b86c4]">
            Design by{" "}
            <a
              href="https://www.linkedin.com/in/mohalam"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#c4b5fd] hover:text-[#ff4d6d] transition-colors duration-200"
            >
              zahid
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
