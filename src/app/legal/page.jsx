"use client";

import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero';
import { Shield, FileText, Lock, Eye } from 'lucide-react';

export default function LegalPage() {
  const sections = [
    {
      id: 'privacy',
      icon: Lock,
      title: 'Privacy Policy',
      content: [
        {
          subtitle: 'Information Collection',
          text: 'Unified Mining Group collects information necessary to provide our services effectively. This includes contact details, project specifications, and business information provided voluntarily through our website forms and communications.'
        },
        {
          subtitle: 'Data Usage',
          text: 'We use collected information solely for business purposes: responding to inquiries, providing quotes, managing projects, and improving our services. Your data is never sold or shared with third parties without explicit consent.'
        },
        {
          subtitle: 'Data Protection',
          text: 'We implement industry-standard security measures to protect your information from unauthorized access, alteration, or disclosure. All sensitive data is encrypted and stored securely.'
        }
      ]
    },
    {
      id: 'terms',
      icon: FileText,
      title: 'Terms of Service',
      content: [
        {
          subtitle: 'Service Agreement',
          text: 'By engaging Unified Mining Group services, clients agree to our professional standards, project timelines, and payment terms as outlined in individual service contracts.'
        },
        {
          subtitle: 'Professional Standards',
          text: 'UMG commits to delivering services according to international mining industry standards, maintaining safety protocols, and ensuring environmental compliance in all operations.'
        },
        {
          subtitle: 'Liability',
          text: 'Our liability is limited to the scope defined in individual service agreements. We maintain comprehensive insurance coverage for all operations and adhere to West African mining regulations.'
        }
      ]
    },
    {
      id: 'compliance',
      icon: Shield,
      title: 'Regulatory Compliance',
      content: [
        {
          subtitle: 'Mining Regulations',
          text: 'Unified Mining Group operates in full compliance with Burkina Faso mining codes and West African regional mining regulations. We maintain all necessary permits and licenses for our operations.'
        },
        {
          subtitle: 'Environmental Standards',
          text: 'We adhere to international environmental standards including ISO 14001 and local environmental protection requirements. All projects undergo environmental impact assessments.'
        },
        {
          subtitle: 'Safety Compliance',
          text: 'Our operations meet or exceed international safety standards including ISO 45001. We maintain rigorous safety protocols and provide comprehensive training to all personnel.'
        }
      ]
    },
    {
      id: 'cookies',
      icon: Eye,
      title: 'Cookie Policy',
      content: [
        {
          subtitle: 'Cookie Usage',
          text: 'Our website uses essential cookies to ensure proper functionality and improve user experience. We do not use tracking cookies for advertising purposes.'
        },
        {
          subtitle: 'Your Control',
          text: 'You can control cookie preferences through your browser settings. Disabling cookies may affect website functionality but will not prevent access to our services.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      <PageHero
        title="Legal & Privacy"
        subtitle="Transparency"
        image="/img/dep.png"
        icon={Shield}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-slate-400 text-lg leading-relaxed max-w-3xl mx-auto">
            At Unified Mining Group, we are committed to transparency, data protection, and regulatory compliance.
            Please review our policies below to understand how we protect your information and conduct our business.
          </p>
          <p className="text-slate-500 text-sm mt-6">
            Last updated: January 2026
          </p>
        </motion.div>

        {/* Legal Sections */}
        <div className="space-y-16">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                id={section.id}
                className="glass-card rounded-3xl p-10 hover:border-amber-500/20 transition-all"
              >
                {/* Section Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-amber-500" />
                  </div>
                  <h2 className="text-3xl font-black text-white">{section.title}</h2>
                </div>

                {/* Section Content */}
                <div className="space-y-8">
                  {section.content.map((item, i) => (
                    <div key={i} className="border-l-2 border-amber-500/20 pl-6">
                      <h3 className="text-xl font-bold text-white mb-3">{item.subtitle}</h3>
                      <p className="text-slate-400 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass-card rounded-3xl p-10 text-center border-amber-500/20"
        >
          <h3 className="text-2xl font-black text-white mb-4">Questions About Our Policies?</h3>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            If you have any questions about our legal policies, data protection practices, or regulatory compliance,
            please don't hesitate to contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary">
              Contact Us
            </a>
            <a
              href="mailto:legal@umg.bf"
              className="px-6 py-3 rounded-xl border-2 border-white/10 text-white font-bold hover:border-amber-500/50 transition-all"
            >
              legal@umg.bf
            </a>
          </div>
        </motion.div>

        {/* Quick Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-slate-500 hover:text-amber-500 transition-colors"
            >
              {section.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}