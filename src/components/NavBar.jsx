'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X, Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigationItems = [
    {
      name: 'Who We Are',
      href: '/who-we-are',
      dropdown: [
        { name: 'Our company', href: '/about' },
        { name: 'Our team', href: '/about/team' },
        { name: 'Our policy', href: '/about/policies' },
        { name: 'Our goal', href: '/about/goal' },
      ],
    },
    {
      name: 'What We Do',
      dropdown: [
        { name: 'Our Service', href: '/whatwedo/service' },
        {
          name: 'Drilling Service',
          href: '/whatwedo/drilling',
          subMenu: [
            { name: 'Drilling and Blast', href: '/whatwedo/drilling/drilling-and-blast' },
            { name: 'Equipment', href: '/whatwedo/drilling/equipment' },
            { name: 'Others', href: '/whatwedo/drilling/others' },
          ],
        },
        { name: 'Grade Control', href: '/whatwedo/fleetrental' },
      ],
    },
    {
      name: 'Our Projects',
      href: '/our-projects',
      dropdown: [
        { name: 'Our Projects', href: '/projects' },
        { name: 'Our Location', href: '/projects/location' },
      ]
    },
    {
      name: 'Our Partners',
      href: '/partners',
    },
    {
      name: 'Contact',
      href: '/contact',
    },
  ]

  return (
    <>
      <div className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className={`relative transition-all duration-500 rounded-2xl border ${scrolled
              ? 'glass-nav bg-slate-900/90 shadow-2xl border-white/10'
              : 'bg-transparent border-transparent'
            }`}>
            <div className="flex justify-between items-center h-16 sm:h-20 px-4 sm:px-6">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="relative overflow-hidden rounded-xl p-1 bg-white/5 group-hover:bg-white/10 transition-colors">
                  <img
                    src="/img/log.png"
                    alt="UMG Logo"
                    className="h-10 sm:h-12 w-auto transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="hidden sm:block">
                  <span className="text-xl font-bold text-white tracking-tight">UMG</span>
                  <p className="text-[10px] text-amber-500 font-semibold tracking-widest uppercase">Mining Excellence</p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-1">
                {navigationItems.map((item, index) => (
                  <div
                    key={item.name}
                    className="relative px-1"
                    onMouseEnter={() => setActiveDropdown(index)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={item.href || '#'}
                      className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 flex items-center gap-1 ${pathname === item.href || (item.dropdown && item.dropdown.some(d => pathname === d.href))
                          ? 'text-amber-500 bg-amber-500/10'
                          : 'text-slate-200 hover:text-white hover:bg-white/5'
                        }`}
                    >
                      {item.name}
                      {item.dropdown && (
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === index ? 'rotate-180 text-amber-500' : 'text-slate-500'}`} />
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {item.dropdown && activeDropdown === index && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute left-0 top-full pt-2 w-64 z-50"
                        >
                          <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-2">
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className={`flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${pathname === subItem.href
                                    ? 'text-amber-500 bg-amber-500/10'
                                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                                  }`}
                              >
                                {subItem.name}
                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* CTA Button - Desktop */}
              <div className="hidden lg:flex items-center space-x-4">
                <Link
                  href="/contact"
                  className="btn-primary py-2.5"
                >
                  <span className="text-sm">Get Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Mobile menu button */}
              <div className="lg:hidden flex items-center gap-4">
                <Link
                  href="/contact"
                  className="p-2.5 bg-amber-500 text-slate-900 rounded-xl shadow-lg shadow-amber-500/20"
                >
                  <Phone className="w-5 h-5" />
                </Link>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="p-2.5 rounded-xl text-slate-200 bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                >
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-slate-900 border-l border-white/10 shadow-2xl p-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <img src="/img/log.png" alt="Logo" className="h-10 w-auto" />
                  <p className="mt-2 text-amber-500 font-bold tracking-widest text-[10px] uppercase">Unified Mining Group</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white bg-white/5 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <Link
                      href={item.href || '#'}
                      onClick={() => !item.dropdown && setIsOpen(false)}
                      className={`flex items-center justify-between w-full px-4 py-4 text-base font-bold rounded-2xl transition-all ${pathname === item.href
                          ? 'text-amber-500 bg-amber-500/10'
                          : 'text-slate-200 hover:bg-white/5'
                        }`}
                    >
                      {item.name}
                      {item.dropdown && <ChevronDown className="w-5 h-5 text-slate-500" />}
                    </Link>

                    {item.dropdown && (
                      <div className="pl-4 space-y-1">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setIsOpen(false)}
                            className={`block px-4 py-3 text-sm font-medium rounded-xl transition-all ${pathname === sub.href
                                ? 'text-amber-500 bg-amber-500/20'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                              }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/10 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-400 group cursor-pointer hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-amber-500/10 group-hover:text-amber-500 transition-all">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Contact Us</p>
                      <p className="font-semibold">+226 55 99 00 00</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-400 group cursor-pointer hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-amber-500/10 group-hover:text-amber-500 transition-all">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Email Address</p>
                      <p className="font-semibold">info@umg.bf</p>
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full py-4 text-base"
                >
                  Request a Quote
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
