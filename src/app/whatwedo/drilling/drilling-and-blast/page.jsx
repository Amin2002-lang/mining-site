"use client";

import { motion } from 'framer-motion';
import PageHero from '../../../../components/PageHero';
import ServicesNav from '../../../../components/ServicesNav';


export default function DrillingAndBlastPage() {
  const services = [
    {
      title: "Blast Hole Drilling",
      description: "High-precision blast hole drilling for optimal fragmentation and efficient ore extraction.",
      features: [
        "Rotary Blast Hole Drilling",
        "Down-the-Hole (DTH) Drilling",
        "Hole Diameter: 89mm to 311mm",
        "Depth Capacity: up to 50m",
        "GPS-guided Drill Pattern",
        "Real-time Quality Monitoring"
      ]
    },
    {
      title: "Blasting Services",
      description: "Professional blasting operations designed for maximum efficiency and safety.",
      features: [
        "Blast Design & Engineering",
        "Explosive Loading & Charging",
        "Electronic Detonation Systems",
        "Vibration & Air Blast Monitoring",
        "Fragmentation Analysis",
        "Environmental Compliance"
      ]
    },
    {
      title: "Technical Support",
      description: "Comprehensive technical services to optimize your drilling and blasting operations.",
      features: [
        "Drill Pattern Optimization",
        "Blast Modeling & Simulation",
        "Fragmentation Studies",
        "Cost-Benefit Analysis",
        "Training & Capacity Building",
        "Safety Audits & Compliance"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Drilling & Blast"
        subtitle="Precision Operations"
        image="/img/grt.jpg"
      />

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Integrated Drilling & Blasting Solutions
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our drilling and blasting services combine advanced technology with experienced personnel to deliver
              optimal fragmentation, improved productivity, and enhanced safety across all mining operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-lg"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Process Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 p-10 rounded-lg text-white"
          >
            <h3 className="text-3xl font-bold mb-6">Our Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Site Assessment", desc: "Geological and geotechnical evaluation" },
                { step: "02", title: "Design", desc: "Optimal drill pattern and blast design" },
                { step: "03", title: "Execution", desc: "Precision drilling and controlled blasting" },
                { step: "04", title: "Analysis", desc: "Performance monitoring and optimization" }
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl font-black text-amber-500 mb-3">{item.step}</div>
                  <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                  <p className="text-slate-300 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <ServicesNav
        prev={{ label: "Drilling Overview", link: "/whatwedo/drilling" }}
        next={{ label: "Equipment Fleet", link: "/whatwedo/drilling/equipment" }}
        parent={{ label: "All Services", link: "/whatwedo/service" }}
      />
    </div>
  );
}