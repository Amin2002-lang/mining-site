"use client";

import { motion } from 'framer-motion';
import PageHero from '../../../components/PageHero';

function OurTeamPage() {
  const team = [
    {
      name: "SAMUEL PAWENDTAORE KABRE",
      position: "Operations Manager",
      image: "/img/1.png",
      bio: "He is the founder of the company and Operations Manager with a demonstrated history of working in the mining and construction industry. He is a seasoned mining engineer with over 7 years extensive training and working experience in drill and blast, logistics and haulage projects.",
      details: "He led, direct, and control the activities of multiple business units and all their ongoing operations within a variety of entities in Burkina Faso and Africa at large so that the organisations achieve their short and long term financial and operating objectives as set by the overall corporate business plan."
    },
    {
      name: "Maxwell Benon-ib Kuuzume",
      position: "Technical Services Manager",
      image: "/img/2.png",
      bio: "Maxwell Benon-ib Kuuzume brings extensive local and expatriate experience in mining operations most especially drill and blast in west Africa and Africa at large, including managing diverse teams, expert technology and logistics, implementing effective strategies and building relationships with stakeholders.",
      details: "He has demonstrated exceptional leadership in overseeing mining operations in multiple African countries. Maxwell's technical expertise and strategic thinking have been widely recognized in the mining industry, and he continues to inspire and mentor young professionals in the field. He is also a certified Project Management Professional (PMP) with sound experience in executing projects across West Africa."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Our Management Team"
        subtitle="Leadership"
        image="/img/equip.jpg"
      />

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Our leadership team brings decades of combined experience in mining operations, technical services, and project management across West Africa.
            </p>
          </motion.div>

          <div className="space-y-20">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-slate-50 rounded-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                  <div className="flex justify-center md:justify-start">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-64 h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">
                      {member.name}
                    </h2>
                    <p className="text-amber-600 font-semibold text-lg mb-6">
                      {member.position}
                    </p>
                    <div className="space-y-4 text-slate-700 leading-relaxed">
                      <p>{member.bio}</p>
                      <p>{member.details}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default OurTeamPage;