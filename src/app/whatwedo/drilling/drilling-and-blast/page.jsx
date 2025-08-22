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

export default function ExplorationDrillAndBlastPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative w-full h-72 md:h-96">
        <Image
          src="/img/evd.png"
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
              <h4 className="uppercase text-xs font-bold mb-2 tracking-wide text-yellow-500">
               DRILL & BLAST
              </h4>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                We offers all types of services <br />in surface mining !
              </h1>

              <p className="font-semibold mb-6">
               At Unified Mining Group, we provides efficient and cost-effective drilling operations, 
               prioritizing safety, environmental protection, and productivity.
              </p>
              <p className="mb-6">
                As a leading contractor specialized in surface mining and drilling exploration, 
                our company is committed to delivering high-quality, efficient, and safe drilling and grade control solutions and services to meet the needs of our clients in the mining industry. 
                With years of experience and a focus on innovation, we ensure the success of your project from exploration to extraction. With years of experience and a focus on innovation, 
                we ensure the success of your project from exploration to core extraction.
              </p>

             <p className="mb-8">
              By carefully selecting optimal operating conditions and equipments, we ensure minimal costs in reaching target depths without compromising personnel safety or the quality of geological data. Our commitment to environmental stewardship guides every phase of our work, while advanced technologies enable us to deliver valuable insights on subsurface formations. Ultimately, we aim to maximize productivity and contribute to the sustainable development of Burkina Faso's mining industry.

             </p>

             

              <ul className="list-disc pl-5 space-y-1 uppercase font-bold text-sm mb-6">
                <li>We provide a range of processing and refining services to help you extract the maximum value from your mineral resources</li>
                <li>UMG can also manage the entire logistics chain, ensuring that your project's materials and products reach their destinations on time and within budget.</li>
               

                 </ul>

              <hr className="border-t-2 border-orange-500 mb-6" />

              <h2 className="uppercase font-bold mb-4 text-sm">
                You might also be interested in
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/perenti-company" className="relative block group">
                  <Image
                    src="/img/devvi.png"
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
