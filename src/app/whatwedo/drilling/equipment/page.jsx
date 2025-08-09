// src/app/whatwedo/sercice/page.jsx
import Image from "next/image";
import SideMenu from "@/components/ui/SideNavMenu";
import Link from "next/link";

const sideMenuItems = [
  { id: "our-service", label: "Our Service", href: "/whatwedo/sercice" },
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
  { id: "fleet-rental", label: "Fleet Rental", href: "/whatwedo/fleetrental" },
];

export default function ExplorationDrillingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative w-full h-72 md:h-96">
        <Image
          src="/img/devv.png"
          alt="Mining site"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* 3 colonnes : 170px | carte | 170px */}
      <div className="grid grid-cols-[16px_minmax(0,1fr)_16px] md:grid-cols-[170px_minmax(0,1fr)_170px] gap-0">
        
        {/* MENU : sticky sur desktop */}
        <aside className="hidden md:block sticky top-20 self-start pt-6 md:pt-12">
          <SideMenu
            title=""
            items={sideMenuItems}
            className="w-[170px] text-sm leading-tight break-words"
          />
        </aside>

        {/* CARTE qui chevauche l'image */}
        <div className="relative -mt-10 md:-mt-14 z-10">
          <div className="bg-white p-5 md:p-10 ">
            <article>
              <h4 className="uppercase text-xs font-bold mb-2 tracking-wide">
                Exploration Drilling
              </h4>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                Diverse exploration drilling fleet
              </h1>

              <p className="font-semibold mb-6">
                AMS has assembled a fleet of exploration rigs, built to our own
                specifications, because we know what’s needed in the challenging
                conditions of Africa.
              </p>
              <p className="mb-6">
                Our exploration drilling services ensure we deliver whatever you
                need, wherever your site is located. Every piece of our purpose‑built
                equipment must meet certain criteria before we consider it ready for
                drilling in Ghana and other African countries.
              </p>

              <ul className="list-disc pl-6 mb-6 space-y-1">
                <li>Capable</li>
                <li>Competitive</li>
                <li>Reliable</li>
                <li>Modern</li>
              </ul>

              <p className="mb-8">
                Our trained drilling experts work with a fleet covering all bases
                when it comes to exploration drilling in Africa. It includes DRA
                1200 and KL 900 multipurpose machines, Schramm, KL 150 and our DRA
                160 equivalent. We also have DRA 800 diamond drills and big air with
                boosters for those looking at deeper and dryer RC holes. If you’re an
                explorer looking for modern drilling service with experience in
                Africa, speak to us first.
              </p>

              <hr className="border-t-2 border-orange-500 mb-6" />

              <h2 className="uppercase font-bold mb-4 text-sm">
                You might also be interested in
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/perenti-company" className="relative block group">
                  <Image
                    src="/img/evd.png"
                    alt="A Perenti Company"
                    width={600}
                    height={300}
                    className="object-cover w-full h-48"
                  />
                  <span className="absolute bottom-2 left-2 text-white font-bold text-lg">
                    A Perenti Company
                  </span>
                </Link>

                <Link href="/suppliers" className="relative block group">
                  <Image
                    src="/img/evd.png"
                    alt="Suppliers"
                    width={600}
                    height={300}
                    className="object-cover w-full h-48"
                  />
                  <span className="absolute bottom-2 left-2 text-white font-bold text-lg">
                    Suppliers
                  </span>
                </Link>
              </div>
            </article>
          </div>

          {/* espace sous la carte */}
          <div className="h-8 md:h-12" />
        </div>

        {/* Colonne droite vide (marge miroir) */}
        <div aria-hidden="true" />
      </div>
    </div>
  );
}
