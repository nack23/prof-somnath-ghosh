import React, { useState } from "react";

function Header() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full min-h-[130px] py-4 md:py-0 md:h-[150px] overflow-hidden bg-gradient-to-br from-[#1a1033] to-[#2b0f3a]">

      {/* Background image (falls back to gradient above if missing) */}
      {!imgError && (
        <img
          src={import.meta.env.BASE_URL + "bk.png"}
          alt=""
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Header content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between h-full px-4 md:px-8 gap-3 md:gap-0">

        {/* LEFT LOGO */}
        <div className="flex flex-row md:flex-col items-center gap-2.5 md:gap-1 md:min-w-[220px] order-1">
          <img
            src={import.meta.env.BASE_URL + "logo.png"}
            alt="logo"
            className="w-12 h-12 md:w-[70px] md:h-[70px] object-contain shrink-0"
          />
          <div className="flex flex-col items-center">
            <h2 className="m-0 text-white font-bold text-sm md:text-[22px] tracking-wide leading-tight text-center whitespace-nowrap">
              IIT Delhi
            </h2>
            <p className="m-0 text-[9px] md:text-[12px] text-[#ff4da6] border-t-2 border-[#ff4da6] pt-1 px-1 w-fit text-center whitespace-nowrap">
              Indian Institute of Technology Delhi
            </p>
          </div>
        </div>

        {/* CENTER TEXT */}
        <div className="flex-1 text-center px-1 order-2 min-w-0">
          <h1 className="m-0 text-white font-semibold text-lg md:text-[30px] tracking-wide leading-tight">
            Prof. Somnath Ghosh
          </h1>
          <h3 className="m-0 text-[#e0d6ff] font-normal text-xs md:text-[16px]">
            Department of Chemical Engineering
          </h3>
        </div>

        {/* RIGHT SPACE */}
        <div className="hidden md:block min-w-[220px] order-3"></div>

      </div>
    </div>
  );
}

export default Header;