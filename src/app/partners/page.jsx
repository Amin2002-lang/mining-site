"use client";

import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero';

const partners = [
  {
    img: '/img/partners/BE.png',
    name: 'Burkina Equipment',
    description: 'Provider of advanced mining equipment and digital solutions for efficient and safe operations across West Africa.',
    since: '2018'
  },
  {
    img: '/img/partners/Endeavour.png',
    name: 'Endeavour Mining',
    description: 'Leading gold producer committed to responsible mining and sustainable development in West Africa.',
    since: '2019'
  },
  {
    img: '/img/partners/epiroc.png',
    name: 'Epiroc',
    description: 'Global leader in mining and construction equipment, providing innovative solutions for productivity and sustainability.',
    since: '2020'
  },
  {
    img: '/img/partners/total.png',
    name: 'TotalEnergies',
    description: 'Multi-energy company providing energy solutions and supporting mining operations with reliable fuel supply.',
    since: '2017'
  },
];

export default function OurPartnersPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Our Partners"
        subtitle="Collaboration"
        image="/img/jk.png"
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
              Trusted Partnerships
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              We collaborate with industry-leading organizations who share our commitment to excellence, innovation, and sustainable mining practices
            </p>
          </motion.div>

          {/* Partners List */}
          <div className="space-y-12">
            {partners.map((partner, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 rounded-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                  <div className="flex items-center justify-center bg-white rounded-lg p-8">
                    <img
                      src={partner.img}
                      alt={partner.name}
                      className="max-w-full max-h-32 object-contain"
                    />
                  </div>

                  <div className="md:col-span-2 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-slate-900">{partner.name}</h3>
                      <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm font-semibold rounded-full">
                        Since {partner.since}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {partner.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Partnership Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 bg-slate-900 p-10 rounded-lg text-white"
          >
            <h3 className="text-3xl font-bold mb-6 text-center">Why Partner With UMG?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div>
                <h4 className="text-xl font-bold mb-3">Expert Network</h4>
                <p className="text-slate-300">Access to specialized expertise and resources across West Africa</p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-3">Growth Opportunities</h4>
                <p className="text-slate-300">Expand your reach and capabilities in the mining sector</p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-3">Quality Standards</h4>
                <p className="text-slate-300">Commitment to excellence and innovation in all operations</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
