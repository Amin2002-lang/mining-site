"use client";

import { motion } from 'framer-motion';
import PageHero from '../../../components/PageHero';

export default function GoalsPage() {
  const goals = [
    {
      title: "Operational Excellence",
      description: "Achieve the highest standards of operational efficiency and safety across all mining projects, setting industry benchmarks for West Africa."
    },
    {
      title: "Sustainable Growth",
      description: "Expand our operations responsibly while maintaining environmental stewardship and contributing to local community development."
    },
    {
      title: "Technical Innovation",
      description: "Continuously invest in cutting-edge mining technology and training to enhance productivity and reduce environmental impact."
    },
    {
      title: "Regional Leadership",
      description: "Establish UMG as the premier mining contractor in West Africa through consistent delivery of exceptional results."
    },
    {
      title: "Workforce Development",
      description: "Build and maintain a highly skilled, diverse workforce through comprehensive training programs and career development opportunities."
    },
    {
      title: "Client Partnership",
      description: "Foster long-term relationships with clients through transparency, reliability, and consistent value delivery."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Our Strategic Goals"
        subtitle="Vision & Mission"
        image="/img/umg.jpg"
      />

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 p-10 rounded-lg text-white"
            >
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                To deliver safe, efficient, and innovative mining solutions that exceed client expectations while contributing to the sustainable development of West African communities and protecting the environment for future generations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-amber-500 p-10 rounded-lg text-slate-900"
            >
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-slate-800 text-lg leading-relaxed">
                To be recognized as the leading mining contractor in West Africa, known for operational excellence, technical innovation, and unwavering commitment to safety and sustainability.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategic Goals */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Strategic Objectives</h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Our roadmap for achieving sustained excellence and growth in the mining industry
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {goals.map((goal, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md border-l-4 border-amber-500"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-4">{goal.title}</h3>
                <p className="text-slate-600 leading-relaxed">{goal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Commitment</h2>
            <p className="text-slate-700 text-lg leading-relaxed mb-8">
              At Unified Mining Group, we are dedicated to achieving these goals through continuous improvement,
              innovation, and unwavering commitment to our core values. We measure our success not only by
              operational metrics but by the positive impact we create for our clients, employees, and communities.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}