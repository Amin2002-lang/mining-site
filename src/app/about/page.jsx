"use client";

import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero';
import Link from 'next/link';

const OurCompanyPage = () => {
  const values = [
    { title: "Excellence", description: "Committed to delivering the highest quality in every project" },
    { title: "Safety", description: "Prioritizing the wellbeing of our team and communities" },
    { title: "Innovation", description: "Pioneering solutions for modern mining challenges" },
    { title: "Sustainability", description: "Responsible mining practices for future generations" }
  ];

  const partners = [
    { name: "Burkina Equipment", logo: "/img/partners/BE.png" },
    { name: "Epiroc", logo: "/img/partners/epiroc.png" },
    { name: "TotalEnergies", logo: "/img/partners/total.png" },
    { name: "Endeavour Mining", logo: "/img/partners/Endeavour.png" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Our Company"
        subtitle="About UMG"
        image="/img/dep.png"
      />

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Leading Mining Contractor in West Africa
              </h2>
              <div className="space-y-4 text-slate-700 text-lg leading-relaxed">
                <p>
                  Unified Mining Group is a trusted contractor for surface mining and exploration drilling services across Burkina Faso and West Africa.
                </p>
                <p>
                  With years of experience and a commitment to excellence, we deliver safe, efficient, and innovative solutions for grade control and drilling operations, ensuring project success from exploration to extraction.
                </p>
                <p>
                  Our comprehensive services include Load & Haul, Drill and Blast, Equipment Rental, Tailings Dams construction, and Exploration & Grade control drilling throughout the region.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96"
            >
              <img
                src="/img/drill.png"
                alt="Mining Operations"
                className="w-full h-full object-cover rounded-lg shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              The principles that guide our operations and relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Operations Images */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-96 group overflow-hidden rounded-lg">
              <img
                src="/img/drill.png"
                alt="Mining Operations"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6">
                <h3 className="text-2xl font-bold text-white">Mining Operations</h3>
                <p className="text-slate-200">Large-scale operations across West Africa</p>
              </div>
            </div>
            <div className="relative h-96 group overflow-hidden rounded-lg">
              <img
                src="/img/ag1.png"
                alt="Drilling Services"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6">
                <h3 className="text-2xl font-bold text-white">Drilling Services</h3>
                <p className="text-slate-200">Advanced exploration and production drilling</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Trusted Partners</h2>
            <p className="text-slate-600 text-lg">Working with industry leaders across West Africa</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {partners.map((partner, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md flex items-center justify-center hover:shadow-xl transition-shadow"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-20 object-contain grayscale hover:grayscale-0 transition-all"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-pages Navigation */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/about/team" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg">
                <img src="/img/dep.png" alt="Our Team" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/60 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">Our Team</h3>
                </div>
              </div>
            </Link>
            <Link href="/about/goal" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg">
                <img src="/img/umg.jpg" alt="Our Goals" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/60 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">Our Goals</h3>
                </div>
              </div>
            </Link>
            <Link href="/about/policies" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg">
                <img src="/img/jk.png" alt="Our Policies" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/60 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">Our Policies</h3>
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
            Ready to Work Together?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Let's discuss how we can support your mining operations
          </p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default OurCompanyPage;