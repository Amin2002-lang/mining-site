"use client";

import { motion } from 'framer-motion';
import PageHero from '../../../../components/PageHero';
import ServicesNav from '../../../../components/ServicesNav';


export default function OthersPage() {
  const additionalServices = [
    {
      title: "Geological Services",
      description: "Comprehensive geological support for exploration and mining operations.",
      services: [
        "Geological Mapping & Interpretation",
        "Core Logging & Sampling",
        "Geochemical Analysis Coordination",
        "Resource Estimation Support",
        "Structural Geology Studies",
        "Mineralization Assessment"
      ],
      image: "/img/drill.png"
    },
    {
      title: "Geotechnical Services",
      description: "Specialized geotechnical investigations for mine planning and safety.",
      services: [
        "Geotechnical Drilling Programs",
        "Rock Mass Characterization",
        "Slope Stability Analysis",
        "Foundation Investigations",
        "Hydrogeological Studies",
        "Ground Penetrating Radar (GPR)"
      ],
      image: "/img/ag1.png"
    },
    {
      title: "Environmental Services",
      description: "Environmental monitoring and compliance support for sustainable operations.",
      services: [
        "Environmental Baseline Studies",
        "Water Quality Monitoring",
        "Dust & Noise Monitoring",
        "Rehabilitation Planning",
        "Environmental Impact Assessments",
        "Compliance Reporting"
      ],
      image: "/img/fde.png"
    },
    {
      title: "Training & Development",
      description: "Professional training programs to build local capacity and expertise.",
      services: [
        "Drill Operator Training",
        "Safety & Health Training",
        "Equipment Maintenance Training",
        "Geological Technician Training",
        "Supervisory Skills Development",
        "Technical Certification Programs"
      ],
      image: "/img/equip.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Additional Services"
        subtitle="Comprehensive Support"
        image="/img/drill.png"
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
              Complete Mining Support Services
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Beyond drilling, we offer a comprehensive range of technical services to support every aspect
              of your mining operations, from exploration through to production and closure.
            </p>
          </motion.div>

          <div className="space-y-20">
            {additionalServices.map((service, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg shadow-lg overflow-hidden"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={`relative h-96 ${!isEven ? 'lg:order-2' : ''}`}>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                      <div className="absolute bottom-6 left-6">
                        <h3 className="text-3xl font-bold text-white">{service.title}</h3>
                      </div>
                    </div>

                    <div className={`p-10 flex flex-col justify-center ${!isEven ? 'lg:order-1' : ''}`}>
                      <p className="text-lg text-slate-600 leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="space-y-3">
                        {service.services.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
                            <span className="text-slate-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 bg-slate-50 p-10 rounded-lg"
          >
            <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Why Choose Our Services
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Expertise", desc: "Experienced professionals across all disciplines" },
                { title: "Quality", desc: "ISO-certified processes and procedures" },
                { title: "Safety", desc: "Zero-harm culture and rigorous protocols" },
                { title: "Value", desc: "Cost-effective solutions without compromising quality" }
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <ServicesNav
        prev={{ label: "Equipment Fleet", link: "/whatwedo/drilling/equipment" }}
        next={{ label: "Fleet Rental", link: "/whatwedo/fleetrental" }}
        parent={{ label: "All Services", link: "/whatwedo/service" }}
      />
    </div>
  );
}
