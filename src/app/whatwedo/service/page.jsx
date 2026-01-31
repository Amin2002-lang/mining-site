"use client";

import { useEffect, useState } from "react";
import { motion } from 'framer-motion';
import PageHero from '../../../components/PageHero';
import Link from 'next/link';
import ServicesNav from '../../../components/ServicesNav';


export default function ServicesPage() {
  const [serviceImages, setServiceImages] = useState([]);

  useEffect(() => {
    const fetchImages = async () => {
      const res = await fetch("/api/images?category=service");
      const data = await res.json();
      setServiceImages(data);
    };

    fetchImages();
  }, []);

  const services = [
    {
      title: "Exploration Drilling",
      description: "Advanced exploration drilling services to identify and evaluate mineral deposits with precision and efficiency, utilizing state-of-the-art technology and experienced geologists.",
      image: "/img/ertg.jpg",
      capabilities: [
        "Diamond Core Drilling",
        "Reverse Circulation (RC)",
        "Geological Analysis",
        "Real-time Reporting"
      ]
    },
    {
      title: "Production Drilling",
      description: "Optimized production drilling services designed to maximize extraction efficiency while maintaining the highest safety and environmental standards throughout operations.",
      image: "/img/ertd.jpg",
      capabilities: [
        "Blast Hole Drilling",
        "Grade Control",
        "Precision Drilling",
        "Quality Assurance"
      ]
    },
    {
      title: "Load & Haul",
      description: "Complete transport and material handling solutions with a modern fleet and highly qualified operators ensuring efficient movement of materials across mining sites.",
      image: "/img/fdf.jpg",
      capabilities: [
        "Modern Fleet",
        "Experienced Operators",
        "Efficient Logistics",
        "24/7 Operations"
      ]
    },
    {
      title: "TSF Construction",
      description: "Specialized construction and management of tailings storage facilities according to international standards, ensuring environmental compliance and long-term stability.",
      image: "/img/grt.jpg",
      capabilities: [
        "International Standards",
        "Environmental Compliance",
        "Structural Engineering",
        "Monitoring Systems"
      ]
    },
    {
      title: "Grade Control",
      description: "Precision grade control services ensuring accurate ore extraction and waste minimization, optimizing mining operations and maximizing resource recovery.",
      image: "/img/ertg.jpg",
      capabilities: [
        "Accurate Sampling",
        "Real-time Data",
        "Quality Assurance",
        "Cost Efficiency"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Our Services"
        subtitle="What We Do"
        image="/img/grt.jpg"
      />

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Specialized in Surface Mining Excellence
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Unified Mining Group delivers comprehensive surface mining and exploration drilling services across Burkina Faso and West Africa, combining expertise, innovation, and safety.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, idx) => {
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
                    {/* Image */}
                    <div className={`relative h-96 ${!isEven ? 'lg:order-2' : ''}`}>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className={`p-10 flex flex-col justify-center ${!isEven ? 'lg:order-1' : ''}`}>
                      <h3 className="text-3xl font-bold text-slate-900 mb-4">
                        {service.title}
                      </h3>

                      <p className="text-slate-600 text-lg leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <div className="space-y-2">
                        {service.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                            <span className="text-slate-700">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Images Gallery */}
      {serviceImages.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Services in Action</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {serviceImages.map((img, idx) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative h-64 overflow-hidden rounded-lg shadow-lg"
                >
                  <img
                    src={img.url}
                    alt={img.name || "Service"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {img.name && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-4">
                      <h4 className="text-white font-bold">{img.name}</h4>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sub-services Links */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/whatwedo/drilling" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg shadow-lg">
                <img src="/img/ertg.jpg" alt="Drilling Services" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/60 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">Drilling Services</h3>
                </div>
              </div>
            </Link>
            <Link href="/whatwedo/fleetrental" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg shadow-lg">
                <img src="/img/fdf.jpg" alt="Equipment Rental" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/60 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">Equipment Rental</h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Contact our team to discuss how we can support your mining operations
          </p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>

      <ServicesNav
        next={{ label: "Drilling Services", link: "/whatwedo/drilling" }}
        parent={{ label: "Home", link: "/" }}
      />
    </div>
  );
}