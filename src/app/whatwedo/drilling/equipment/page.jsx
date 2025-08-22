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
     
    ],
  },
  { id: "fleet-rental", label: "Fleet Rental", href: "/whatwedo/fleetrental" },
];

export default function ExplorationDrillingEquipmentPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative w-full h-72 md:h-96">
        <Image
          src="/img/evd.png"
          alt="Mining site"
          fill
          className="object-cover "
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
              <h4 className="uppercase text-xs font-bold mb-2 tracking-wide text-yellow-500">
                EQUIPMENT RENTAL
              </h4>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                We rent equipments for all your mining related projects !
              </h1>

              <p className="mb-6 font-semibold">
                AUnified Mining Group, through its partnership with major equipments providers also provide a comprehensive fleet of rental machinery for all surface mining operations.
               Our diverse range of equipment includes everything from excavators, bulldozers, and wheel loaders to dump trucks, graders, and drilling rigs, all designed to meet the demanding needs of the mining industry.
              </p>
              <p className="mb-6">
                Unified Mining Group has developped partnership with equipments providers ensuring that every piece of machinery in our rental fleet is maintained to the highest standards of safety and performance, providing reliability and efficiency on site.
              </p>

            

              <p className="mb-8">
               Whether for short-term projects or long-term operations, our flexible rental solutions help mines reduce capital expenditures while accessing the latest technology and equipment to maximize productivity and minimize downtime.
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
