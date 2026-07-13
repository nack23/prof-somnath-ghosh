import React from "react";

const stats = [
  { value: "17+", label: "Years Experience" },
  { value: "8+", label: "Publications" },
  { value: "42+", label: " Co-authors" },
  { value: "IITD", label: "Current Affiliation" },
];

const StatsSection = () => {
  return (
    <div id="stats" className="w-full bg-[#E8E2FF] flex justify-center px-4 sm:px-6 py-6 sm:py-10">
      <div className="relative w-full max-w-[1100px] rounded-[25px] bg-gradient-to-br from-[#1c1c3a] to-[#2a2a5a] shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden p-8 sm:p-10 md:p-16">

        {/* subtle glow effect */}
        <div className="pointer-events-none absolute -top-1/2 -left-1/2 w-[200%] h-[200%] rotate-[25deg] bg-[radial-gradient(circle,rgba(255,77,109,0.15),transparent_70%)]"></div>

        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 md:gap-10 text-center">
          {stats.map((item, index) => {
            const isLastInMobileRow = index % 2 === 1;
            const isLastOverall = index === stats.length - 1;

            return (
              <div
                key={index}
                className={`group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:scale-[1.08]
                  ${!isLastInMobileRow ? "border-r border-white/10" : ""}
                  md:border-r-0
                  ${!isLastOverall ? "md:border-r md:border-white/10" : ""}
                `}
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-[#ff4d6d] [text-shadow:0_0_10px_rgba(255,77,109,0.5)]">
                  {item.value}
                </h2>
                <p className="mt-2.5 text-[13px] sm:text-[15px] text-[#e0e0ff] tracking-[1.5px] uppercase">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default StatsSection;