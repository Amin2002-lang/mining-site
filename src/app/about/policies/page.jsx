"use client";

import { motion } from 'framer-motion';
import PageHero from '../../../components/PageHero';

export default function PoliciesPage() {
  const policies = [
    {
      title: "Health & Safety Policy",
      content: "The health and safety of our employees, contractors, and communities is our top priority. We maintain rigorous safety protocols, provide comprehensive training, and ensure all operations comply with international safety standards including ISO 45001. Zero harm is our goal, and we continuously work to identify and mitigate risks across all our operations."
    },
    {
      title: "Environmental Policy",
      content: "We are committed to minimizing our environmental footprint through responsible mining practices. Our operations adhere to ISO 14001 standards and local environmental regulations. We conduct thorough environmental impact assessments, implement rehabilitation programs, and work to protect biodiversity in our areas of operation."
    },
    {
      title: "Quality Assurance Policy",
      content: "We deliver services that meet or exceed industry standards and client expectations. Our quality management system ensures consistent performance, continuous improvement, and adherence to technical specifications. We maintain ISO 9001 certification and regularly audit our processes to ensure excellence."
    },
    {
      title: "Ethics & Integrity Policy",
      content: "We conduct business with the highest ethical standards, maintaining transparency in all our dealings. We have zero tolerance for corruption, bribery, or unethical practices. Our employees and partners are expected to uphold these values and report any concerns through our confidential reporting channels."
    },
    {
      title: "Community Engagement Policy",
      content: "We recognize our responsibility to the communities where we operate. We engage in meaningful consultation, support local development initiatives, prioritize local employment and procurement, and work to create lasting positive impacts beyond our mining operations."
    },
    {
      title: "Human Rights Policy",
      content: "We respect and uphold human rights in all our operations, ensuring fair treatment, non-discrimination, and safe working conditions for all. We prohibit child labor, forced labor, and any form of harassment or discrimination. We support diversity and inclusion across our workforce."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Our Policies"
        subtitle="Standards & Commitments"
        image="/img/jk.png"
      />

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Our policies reflect our commitment to responsible mining practices, ethical business conduct,
              and sustainable development. These guidelines govern all our operations and partnerships.
            </p>
          </motion.div>

          <div className="space-y-12">
            {policies.map((policy, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-lg"
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-4">{policy.title}</h2>
                <p className="text-slate-700 leading-relaxed text-lg">{policy.content}</p>
              </motion.div>
            ))}
          </div>

          {/* Compliance Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-slate-900 p-10 rounded-lg text-white"
          >
            <h3 className="text-2xl font-bold mb-4">Policy Compliance</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              All employees, contractors, and partners are required to understand and comply with these policies.
              We provide regular training and maintain open channels for reporting concerns. Non-compliance is
              taken seriously and may result in disciplinary action. We review and update our policies regularly
              to ensure they remain relevant and effective.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}