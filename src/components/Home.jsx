import React from "react";

const profImage = `${import.meta.env.BASE_URL}prof.png`;

export default function Home() {
  return (
    <div className="w-full bg-[#E8E2FF] py-12 md:py-20">

      <div id="home" className="max-w-5xl mx-auto px-5 md:px-12">

        {/* ===== TOP PROFILE SECTION ===== */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">

          {/* PROFILE PHOTO — rounded rectangle */}
          <div className="w-[220px] h-[270px] sm:w-[260px] sm:h-[320px] md:w-[300px] md:h-[370px] rounded-2xl overflow-hidden shrink-0 shadow-lg border-0 border-white">
            <img
              src={profImage}
              alt="Prof. Somnath Ghosh"
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = "none"; }}
            />
          </div>

          {/* INFO */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900">
              Prof. Somnath Ghosh
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-bold text-[#7c3aed] mt-2">
              Assistant Professor, IIT Delhi
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-x-4 gap-y-2 text-[14px] sm:text-[15px] md:text-base justify-items-center sm:justify-items-start">
              <span className="font-bold text-stone-900">Department:</span>
              <span className="text-stone-700">Chemical Engineering</span>

              <span className="font-bold text-stone-900">Email:</span>
              <span className="text-stone-700">somnath@iitd.ac.in</span>

              <span className="font-bold text-stone-900">Research:</span>
              <span className="text-stone-700">Microfluidics, CFD, Fluid Mechanics, Colloids</span>

              <span className="font-bold text-stone-900">Office:</span>
              <span className="text-stone-700">Block II, IIT Delhi</span>
            </div>
          </div>

        </div>

        {/* ===== EXPERTISE HEADLINE SECTION ===== */}
        <div className="mt-16 md:mt-24 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#7c3aed] leading-tight">
            Expert in Complex Fluids & Microfluidics
          </h2>

          <p className="mt-5 text-[14px] sm:text-base md:text-lg text-stone-600 leading-relaxed max-w-3xl mx-auto md:mx-0">
            Assistant Professor, Department of Chemical Engineering. Specialized in
            CFD, Microfluidics, Fluid mechanics, Functional colloids synthesis and
            their interaction, interfacial engineering.
          </p>
        </div>

      </div>

    </div>
  );
}