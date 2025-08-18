'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Clock } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Our Company', href: '/about' },
    { name: 'Our Team', href: '/about/team' },
    { name: 'Our Policies', href: '/about/policies' },
    { name: 'Our Goals', href: '/about/goal' },
    { name: 'Projects', href: '/projects' },
    { name: 'Location', href: '/projects/location' },
    { name: 'Partners', href: '/partners' },
    { name: 'Contact', href: '/contact' },
  ]

  const services = [
    { name: 'Fleet Rental', href: '/services/surface-mining' },
    { name: 'Exploration Drilling', href: '/services/exploration-drilling' },
    
  ]

  return (
    <footer className="bg-slate-900 text-white">
      {/* Section principale du footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Section Logo et Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <img
                src="/img/log.png"
                alt="UMG Logo"
                className="h-16 w-auto"
              />
            </div>
            <h3 className="text-xl font-heading-primary text-yellow-400 mb-3">Unified Mining Group</h3>
            <p className="text-gray-300 text-sm font-body-primary leading-relaxed mb-4">
              Your trusted partner for surface mining and exploration drilling in Burkina Faso and West Africa. Safe, efficient, and innovative solutions.
            </p>
            {/* Réseaux sociaux */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 font-nav">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 font-nav">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 font-nav">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 font-nav">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Liens Rapides */}
          <div>
            <h3 className="text-lg font-heading-secondary text-yellow-400 mb-4">Quick links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 text-sm font-nav"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-heading-secondary text-yellow-400 mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 text-sm font-nav"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact et Localisation */}
          <div>
            <h3 className="text-lg font-heading-secondary text-yellow-400 mb-4">Contact and Location</h3>
            {/* Informations de contact */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm font-body-primary">+226 55 99 00 00</p>
                  <p className="text-gray-400 text-xs font-body-secondary">Mon - Fri: 8h00 - 17h00</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm font-body-primary">info@umg.bf</p>
                  <p className="text-gray-400 text-xs font-body-secondary">Response within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm font-body-primary">Ouagadougou, Burkina Faso</p>
                  <p className="text-gray-400 text-xs font-body-secondary">Pissy</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm font-body-primary">Opening hours</p>
                  <p className="text-gray-400 text-xs font-body-secondary">Mon - Fri: 8h00 - 17h00</p>
                  <p className="text-gray-400 text-xs font-body-secondary">Sat: 8h00 - 12h00</p>
                </div>
              </div>
            </div>
            {/* Bouton de contact */}
            <Link
              href="/contact"
              className="inline-block bg-yellow-400 text-slate-900 px-4 py-2 rounded-md text-sm font-button font-medium hover:bg-yellow-500 transition-colors duration-300"
            >
             Request a Quote
            </Link>
          </div>
        </div>

        {/* Section carte (optionnelle) */}
       
      </div>

      {/* Barre de copyright */}
      <div className="border-t border-gray-700 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-2 md:mb-0 font-body-secondary">
              © {currentYear} Unified Mining Group. All rights reserved.
            </div>
            <div className="flex space-x-4 text-sm font-nav">
              <Link href="/privacy" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
               Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
               Terms of Use
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer