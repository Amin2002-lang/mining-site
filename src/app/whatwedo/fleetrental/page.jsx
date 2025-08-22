"use client";

import Image from "next/image";
import Link from "next/link";
import SideMenu from "@/components/ui/SideNavMenu";

const sideMenuItems = [
  { id: "our-service", label: "Our Service", href: "/whatwedo/service" }, // fix typo
  {
    id: "drilling-service",
    label: "Drilling Service",
    children: [
      { id: "drilling-and-blast", label: "Drilling and Blast", href: "/whatwedo/drilling/drilling-and-blast" },
      { id: "equipment", label: "Equipment", href: "/whatwedo/drilling/equipment" },
      { id: "others", label: "Others", href: "/whatwedo/drilling/others" },
      { id: "rules", label: "Rules", href: "/whatwedo/drilling/rules" },
    ],
  },
  { id: "grade-control", label: "Grade-Control", href: "/whatwedo/fleetrental" },
];

export default function ExplorationGradeControlPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <div className="relative w-full h-48 sm:h-64 md:h-[420px]">
        <Image
          src="/img/devv.png"
          alt="Mining site"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Layout (3 colonnes en desktop: 165px | 1fr | 165px) */}
      <div
        className="
          w-full mx-auto
          px-[5px] sm:px-4 md:px-0
          py-6
          grid grid-cols-1
          md:grid-cols-[165px_1fr_165px]
          gap-4 md:gap-0
        "
      >
        {/* Side menu (hidden mobile) */}
        <aside className="hidden md:block sticky top-36 mt-32 self-start w-[165px]">
          <SideMenu title="" items={sideMenuItems} className="w-[165px] text-sm leading-tight" />
        </aside>

        {/* CARD (colonne centrale) – chevauchement du HERO en desktop */}
        <div className="relative z-20 min-w-0  -mt-24">
          <div className="bg-white w-full p-3 sm:p-6 md:p-10">
            <article className="w-full break-words whitespace-normal hyphens-none">
              <h4 className="uppercase text-xs font-bold mb-2 tracking-wide text-yellow-500">
                Grade-Control
              </h4>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight mb-4">
                We offers great grade control services !

              </h1>
              <p className="text-sm sm:text-base md:text-lg font-semibold leading-relaxed text-slate-800 mb-4">
                At Unified Mining Group, we offer comprehensive grade control services and techniques from Burkina Faso throughout West Africa.
                As a leading contractor with years of experience, our company has developped techniques that are critical to optimizing the efficiency and profitability of mining operations on our clients projects.
                Our grade control approach involves precise sampling, detailed analysis, and real-time data to ensure accurate ore delineation and prevent dilution, enabling our clients to maximize the value of their resources.

              </p>
              <br />

              <p className="text-2xl sm:text-2xl md:text-3xl font-extrabold leading-tight">
                GRADE CONTROL & SAMPLING
              </p>
              <br />
              <p className="text-sm sm:text-base leading-relaxed text-slate-700 mb-4">
                Through experience we developped our techniques for better efficiency espicially under West-African geological and weather conditions.
              </p>
            
              <p className="text-sm sm:text-base leading-relaxed text-slate-700 mb-6">
                We use these advanced techniques, geological modeling, assaying, and on-site monitoring, to deliver reliable information that informs mining decisions and enhances recovery rates. Our commitment to accuracy and efficiency in grade control not only reduces operational risks but also ensures sustainable and responsible resource extraction..
              </p>
              <hr className="border-t-2 border-orange-500 mb-6" />
              <h2 className="uppercase font-bold text-sm mb-3">
                You might also be interested in
              </h2>

              {/* Cards images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link href="/perenti-company" className="block">
                  <div className="relative w-full aspect-video overflow-hidden rounded-md">
                    <Image
                      src="/img/devv.png"
                      alt="A Perenti Company"
                      fill
                      className="object-cover"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                    />
                  </div>
                  <span className="mt-2 inline-block font-bold text-base sm:text-lg">
                    A Perenti Company
                  </span>
                </Link>
                <Link href="/suppliers" className="block">
                  <div className="relative w-full aspect-video overflow-hidden rounded-md">
                    <Image
                      src="/img/devv.png"
                      alt="Suppliers"
                      fill
                      className="object-cover"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                    />
                  </div>
                  <span className="mt-2 inline-block font-bold text-base sm:text-lg">
                    Suppliers
                  </span>
                </Link>
              </div>
            </article>
          </div>

          {/* espace après la carte */}
          <div className="h-6 sm:h-8 md:h-12" />
        </div>

        {/* Colonne droite = marge fixe 165px (vide) */}
        <div aria-hidden="true" className="hidden md:block w-[165px]" />
      </div>
    </div>
  );
}

