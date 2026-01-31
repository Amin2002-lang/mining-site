"use client";

import { motion } from 'framer-motion';
import PageHero from '../../../components/PageHero';
import ServicesNav from '../../../components/ServicesNav';


export default function FleetRentalPage() {
  const fleetCategories = [
    {
      category: "Drilling Equipment",
      description: "Modern drilling rigs and support equipment available for short or long-term rental.",
      equipment: [
        { name: "Surface Drill Rigs", details: "Blast hole drilling, 89-165mm diameter" },
        { name: "Core Drilling Rigs", details: "Diamond drilling for exploration" },
        { name: "RC Drilling Rigs", details: "Reverse circulation drilling units" },
        { name: "Air Compressors", details: "High-capacity portable compressors" },
        { name: "Auxiliary Equipment", details: "Rods, bits, hammers, and accessories" }
      ]
    },
    {
      category: "Earthmoving Equipment",
      description: "Heavy machinery for mining, construction, and material handling operations.",
      equipment: [
        { name: "Excavators", details: "20-50 ton capacity, various configurations" },
        { name: "Wheel Loaders", details: "Front-end loaders, 3-8 cubic yard buckets" },
        { name: "Articulated Dump Trucks", details: "30-40 ton payload capacity" },
        { name: "Bulldozers", details: "Track-type tractors for grading and pushing" },
        { name: "Motor Graders", details: "Road construction and maintenance" }
      ]
    },
    {
      category: "Support Vehicles",
      description: "Essential support equipment to keep your operations running smoothly.",
      equipment: [
        { name: "Water Trucks", details: "Dust suppression and site watering" },
        { name: "Fuel Trucks", details: "Mobile refueling services" },
        { name: "Service Trucks", details: "Mobile workshops and maintenance" },
        { name: "Light Vehicles", details: "Pickup trucks and crew transport" },
        { name: "Generators", details: "Portable power generation units" }
      ]
    }
  ];

  const rentalBenefits = [
    {
      title: "Flexible Terms",
      description: "Daily, weekly, monthly, or long-term rental options to suit your project needs"
    },
    {
      title: "Well-Maintained Fleet",
      description: "All equipment regularly serviced and maintained to manufacturer standards"
    },
    {
      title: "Operator Services",
      description: "Experienced operators available with equipment rental if required"
    },
    {
      title: "Technical Support",
      description: "24/7 maintenance and technical support throughout rental period"
    },
    {
      title: "Competitive Rates",
      description: "Transparent pricing with no hidden costs, volume discounts available"
    },
    {
      title: "Quick Mobilization",
      description: "Fast equipment deployment to minimize project delays"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Fleet Rental"
        subtitle="Equipment Solutions"
        image="/img/fdf.jpg"
      />

      {/* Introduction */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Comprehensive Equipment Rental Services
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Access our modern fleet of mining and construction equipment without the capital investment.
              We offer flexible rental terms, well-maintained equipment, and comprehensive support services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fleet Categories */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {fleetCategories.map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-lg shadow-lg"
              >
                <h3 className="text-3xl font-bold text-slate-900 mb-4">{category.category}</h3>
                <p className="text-lg text-slate-600 mb-8">{category.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.equipment.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                      <div className="w-3 h-3 bg-amber-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">{item.name}</h4>
                        <p className="text-slate-600 text-sm">{item.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rental Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Rent From UMG?
            </h2>
            <p className="text-lg text-slate-600">
              Advantages of choosing our equipment rental services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentalBenefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-6 rounded-lg"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Need Equipment for Your Project?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Contact us today to discuss your equipment rental requirements and get a customized quote
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition-colors"
            >
              Request a Quote
            </a>
            <a
              href="tel:+22600000000"
              className="inline-block px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white font-bold rounded-lg transition-all"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      <ServicesNav
        prev={{ label: "Other Services", link: "/whatwedo/drilling/others" }}
        next={{ label: "All Services", link: "/whatwedo/service" }}
        parent={{ label: "Home", link: "/" }}
      />
    </div>
  );
}
