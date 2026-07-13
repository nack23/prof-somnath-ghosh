import React from "react";

// Add / edit publications here — order shown = order displayed
const publications = [
  {
    title:
      "A Droplet-Based Microfluidics Route to Temperature-Responsive Colloidal Molecules",
    authors:
      "Peng F.; Månsson L.K.; Holm S.H.; Ghosh S.; Carlström G.; Crassous J.J.; Schurtenberger P.; Tegenfeldt J.",
    journal: "Journal of Physical Chemistry B",
    volume: "123",
    year: "2019",
    pages: "9260-9271",
    doi: "10.1021/acs.jpcb.9b07754",
  },
  {
    title: "Microfluidic production of snowman-shaped Janus hydrogel particles",
    authors: "Ghosh S.; Schurtenberger P.",
    journal: "Colloids and Surfaces A: Physicochemical and Engineering Aspects",
    volume: "573",
    year: "2019",
    pages: "205-210",
    doi: "10.1016/j.colsurfa.2019.04.034",
  },
  {
    title:
      "Three-dimensional microplate formation with evaporating nanoparticle suspensions on superhydrophobic surfaces",
    authors: "Ghosh S.",
    journal: "Colloids and Surfaces A: Physicochemical and Engineering Aspects",
    volume: "529",
    year: "2017",
    pages: "901-906",
    doi: "10.1016/j.colsurfa.2017.07.007",
  },
  {
    title: "Dynamics of colloids confined in microcylinders",
    authors: "Ghosh S.; Wijnperlé D.; Mugele F.; Duits M.H.G.",
    journal: "Soft Matter",
    volume: "12",
    year: "2016",
    pages: "1621-1630",
    doi: "10.1039/c5sm02581h",
  },
  {
    title:
      "Apparent wall-slip of colloidal hard-sphere suspensions in microchannel flow",
    authors: "Ghosh S.; van den Ende D.; Mugele F.; Duits M.",
    journal: "Colloids and Surfaces A: Physicochemical and Engineering Aspects",
    volume: "491",
    year: "2016",
    pages: "50-56",
    doi: "10.1016/j.colsurfa.2015.11.066",
  },
  {
    title: "Measuring advection and diffusion of colloids in shear flow",
    authors: "Duits M.; Ghosh S.; Mugele F.",
    journal: "Langmuir",
    volume: "31",
    year: "2015",
    pages: "5689-5700",
    doi: "10.1021/acs.langmuir.5b01369",
  },
  {
    title:
      "Effects of shear and walls on the diffusion of colloids in microchannels",
    authors: "Ghosh S.; Mugele F.; Duits M.H.G.",
    journal: "Physical Review E: Statistical, Nonlinear, and Soft Matter Physics",
    volume: "91",
    year: "2015",
    pages: "",
    doi: "10.1103/PhysRevE.91.052305",
  },
  {
    title: "Trapping of drops by wetting defects",
    authors:
      "'T Mannetje D.; Ghosh S.; Lagraauw R.; Otten S.; Pit A.; Berendsen C.; Zeegers J.; Van Den Ende D.; Mugele F.",
    journal: "Nature Communications",
    volume: "5",
    year: "2014",
    pages: "",
    doi: "10.1038/ncomms4559",
  },
];

// Bold "Ghosh S." wherever it appears in the author string
function AuthorLine({ authors }) {
  const parts = authors.split(/(Ghosh S\.)/g);
  return (
    <>
      {parts.map((part, i) =>
        part === "Ghosh S." ? (
          <span key={i} className="font-bold text-[#5b21b6]">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function Publications() {
  return (
    <div id="publications" className="w-full bg-[#E8E2FF] pt-4 md:pt-6 pb-16 md:pb-24">
      <div className="max-w-5xl mx-auto px-5 md:px-12">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 text-center md:text-left">
          Publications
        </h2>
        <div className="mt-2 mb-8 h-[3px] w-16 bg-[#7c3aed] mx-auto md:mx-0"></div>

        <div className="flex flex-col gap-5 sm:gap-6">
          {publications.map((pub, index) => (
            <a
              key={index}
              href={`https://doi.org/${pub.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-5 sm:p-7 pl-6 sm:pl-8 border border-stone-100 hover:-translate-y-1 overflow-hidden"
            >
              {/* Left accent bar */}
              <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#7c3aed] to-[#c4b5fd] group-hover:w-2.5 transition-all duration-300"></div>

              <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5">

                {/* Index number */}
                <div className="hidden sm:flex items-center justify-center shrink-0 w-11 h-11 rounded-full bg-[#E8E2FF] text-[#7c3aed] font-extrabold text-base">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="flex-1 min-w-0">
                  {/* Year chip (mobile: shown above title) */}
                  <span className="inline-block sm:hidden mb-2 text-[11px] font-bold text-[#7c3aed] bg-[#E8E2FF] px-2.5 py-0.5 rounded-full">
                    {pub.year}
                  </span>

                  {/* Title */}
                  <h3 className="text-[15px] sm:text-lg md:text-[1.15rem] font-bold text-stone-900 leading-snug group-hover:text-[#7c3aed] transition-colors duration-300">
                    {pub.title}
                  </h3>

                  {/* Authors */}
                  <p className="mt-2 text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                    <AuthorLine authors={pub.authors} />
                  </p>

                  {/* Journal meta line */}
                  <p className="mt-2.5 text-[13px] sm:text-sm italic text-stone-500">
                    {pub.journal}
                    {pub.volume ? `, Vol. ${pub.volume}` : ""}
                    {pub.pages ? `, pp. ${pub.pages}` : ""}
                  </p>

                  {/* Bottom row */}
                  <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#7c3aed]">
                      Read Article
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>

                    {/* Year chip (desktop) */}
                    <span className="hidden sm:inline-block text-[12px] font-bold text-[#7c3aed] bg-[#E8E2FF] px-3 py-1 rounded-full">
                      {pub.year}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}