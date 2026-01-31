"use client";

import { motion } from 'framer-motion';
import PageHero from '../../../../components/PageHero';
import ServicesNav from '../../../../components/ServicesNav';


export default function EquipmentPage() {
  const equipment = [
    {
      category: "Drilling Rigs",
      items: [
        { name: "Atlas Copco SmartROC D65", specs: "Blast hole drilling, 89-127mm, up to 54m depth" },
        { name: "Sandvik DI550", specs: "Surface drilling, 105-165mm holes" },
        { name: "Epiroc FlexiROC T45", specs: "Production drilling, versatile applications" },
        { name: "Boart Longyear LF90", specs: "Diamond core drilling, exploration" }
      ]
    },
    {
      category: "Support Equipment",
      items: [
        { name: "Air Compressors", specs: "Atlas Copco XRVS 476, 900-1150 CFM" },
        { name: "Auxiliary Equipment", specs: "Drill rods, bits, hammers, stabilizers" },
        { name: "Survey Equipment", specs: "GPS positioning, digital surveying tools" },
        { name: "Safety Equipment", specs: "Complete PPE, monitoring systems" }
      ]
    },
    {
      category: "Maintenance Fleet",
      items: [
        { name: "Service Vehicles", specs: "Mobile workshops, lube trucks" },
        { name: "Parts Inventory", specs: "Comprehensive spare parts stock" },
        { name: "Diagnostic Tools", specs: "Advanced equipment diagnostics" },
        { name: "Field Support", specs: "24/7 maintenance capabilities" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Drilling Equipment"
        subtitle="Fleet & Technology"
        image="/img/fdf.jpg"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              State-of-the-Art Equipment Fleet
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our modern fleet of drilling equipment is maintained to the highest standards, ensuring reliable
              performance, safety, and efficiency across all operations.
            </p>
          </motion.div>

          <div className="space-y-16">
            {equipment.map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h3 className="text-3xl font-bold text-slate-900 mb-8">{category.category}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.items.map((item, i) => (
                    <div key={i} className="bg-slate-50 p-6 rounded-lg border-l-4 border-amber-500">
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{item.name}</h4>
                      <p className="text-slate-600">{item.specs}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 bg-slate-900 p-10 rounded-lg text-white"
          >
            <h3 className="text-3xl font-bold mb-8 text-center">Equipment Advantages</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-black text-amber-500 mb-3">100%</div>
                <h4 className="text-xl font-bold mb-2">Availability</h4>
                <p className="text-slate-300">Well-maintained fleet with minimal downtime</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black text-amber-500 mb-3">24/7</div>
                <h4 className="text-xl font-bold mb-2">Support</h4>
                <p className="text-slate-300">Round-the-clock maintenance and technical support</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black text-amber-500 mb-3">ISO</div>
                <h4 className="text-xl font-bold mb-2">Certified</h4>
                <p className="text-slate-300">International quality and safety standards</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ServicesNav
        prev={{ label: "Drilling & Blast", link: "/whatwedo/drilling/drilling-and-blast" }}
        next={{ label: "Other Services", link: "/whatwedo/drilling/others" }}
        parent={{ label: "All Services", link: "/whatwedo/service" }}
      />
    </div>
  );
}