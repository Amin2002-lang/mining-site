'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X, Phone, Mail, Search } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [showSearch, setShowSearch] = useState(false)
  const pathname = usePathname()

  const navigationItems = [
    {
      name: 'Who We Are',
      href: '/who-we-are',
      dropdown: [
        {
          name: 'Our company',
          href: '/about',
          description: 'Unified Mining Group is a trusted contractor for surface mining and exploration drilling in Burkina Faso and West Africa.'
        },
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
          subDropdown: [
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
        { name: 'Our location', href: '/projects/location' },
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

  const handleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index)
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <img
                src="/img/log.png"
                alt="UMG Logo"
                className="h-16 w-auto mr-2 lg:ml-0 ml-[-12px]"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:block flex-1">
            <div className="ml-8 flex items-baseline space-x-4">
              {navigationItems.map((item, index) => {
                const isActive = item.dropdown
                  ? item.dropdown.some((sub) => pathname === sub.href)
                  : pathname === item.href;

                return (
                  <div key={item.name} className="relative">
                    {item.dropdown ? (
                      <div className="relative">
                        <button
                          onClick={() => handleDropdown(index)}
                          className={`flex items-center px-3 py-2 text-lg font-nav font-bold transition-colors duration-200 ${isActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'
                            }`}
                        >
                          {item.name}
                          <ChevronDown
                            className={`ml-1 w-4 h-4 transition-transform duration-200 ${activeDropdown === index ? 'rotate-180' : ''
                              }`}
                          />
                        </button>

                        {activeDropdown === index && (
                          <div className="fixed left-0 top-[96px] w-screen bg-white shadow-lg z-50 border-t-4 border-blue-900 ring-1 ring-black ring-opacity-5">
                            <div className="flex py-6 px-4 gap-8 max-w-7xl mx-auto">
                              {item.dropdown.map((dropdownItem) => {
                                const subActive = pathname === dropdownItem.href;
                                return (
                                  <div key={dropdownItem.name} className="flex-1">
                                    <Link
                                      href={dropdownItem.href || '#'}
                                      className={`block text-sm font-nav font-bold mb-2 text-center transition-colors duration-200 ${subActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'
                                        }`}
                                      onClick={() => setActiveDropdown(null)}
                                    >
                                      {dropdownItem.name}
                                    </Link>

                                    {dropdownItem.description ? (
                                      <p className="text-xs text-gray-500 text-center px-2">
                                        {dropdownItem.description}
                                      </p>
                                    ) : dropdownItem.subDropdown ? (
                                      <div className="mt-2 space-y-1 text-center">
                                        {dropdownItem.subDropdown.map((sub, i) => (
                                          <Link
                                            key={i}
                                            href={sub.href}
                                            className="block text-xs text-gray-600 hover:text-yellow-400 transition-colors"
                                            onClick={() => setActiveDropdown(null)}
                                          >
                                            {sub.name}
                                          </Link>
                                        ))}
                                      </div>
                                    ) : null}
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className={`px-3 py-2 text-lg font-nav font-bold transition-colors duration-200 ${isActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'
                          }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Section (Contact + Search) */}
          <div className="hidden lg:flex absolute top-2 right-0 flex-col items-end space-y-1 px-4 z-10">
            <div className="flex items-center space-x-4 text-xs font-semibold text-gray-600">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-yellow-400" />
                <span>+226 55 99 00 00</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-yellow-400" />
                <span>info@umg.bf</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 transition-colors shadow-md"
              >
                <Search className="w-4 h-4" />
              </button>
              {showSearch && (
                <input
                  type="text"
                  placeholder="Search..."
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 w-48 h-8 transition-all"
                  autoFocus
                />
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-yellow-400 transition-colors p-2"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 overflow-y-auto max-h-[calc(100vh-96px)] shadow-xl animate-in slide-in-from-top duration-300">
          <div className="px-4 py-6 space-y-2">
            {navigationItems.map((item, index) => {
              const isActive = item.dropdown
                ? item.dropdown.some((sub) => pathname === sub.href)
                : pathname === item.href;

              return (
                <div key={item.name} className="border-b border-gray-50 last:border-0 pb-1">
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={() => handleDropdown(index)}
                        className={`flex items-center justify-between w-full px-4 py-3 text-lg font-nav font-bold transition-colors ${isActive ? 'text-yellow-400' : 'text-gray-700'
                          }`}
                      >
                        {item.name}
                        <ChevronDown className={`w-5 h-5 transition-all duration-300 ${activeDropdown === index ? 'rotate-180' : ''}`} />
                      </button>

                      {activeDropdown === index && (
                        <div className="pl-6 bg-gray-50 rounded-xl mb-2 py-2">
                          {item.dropdown.map((dropdownItem) => {
                            const subActive = pathname === dropdownItem.href;
                            return (
                              <div key={dropdownItem.name}>
                                <Link
                                  href={dropdownItem.href || '#'}
                                  className={`block px-4 py-2.5 text-base font-medium transition-colors ${subActive ? 'text-yellow-400' : 'text-gray-600'
                                    }`}
                                  onClick={() => setIsOpen(false)}
                                >
                                  {dropdownItem.name}
                                </Link>

                                {dropdownItem.subDropdown && (
                                  <div className="pl-6 border-l-2 border-yellow-100 ml-4 mb-2">
                                    {dropdownItem.subDropdown.map((sub, i) => (
                                      <Link
                                        key={i}
                                        href={sub.href}
                                        className="block py-1.5 text-sm text-gray-500 hover:text-yellow-400"
                                        onClick={() => setIsOpen(false)}
                                      >
                                        {sub.name}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block px-4 py-3 text-lg font-nav font-bold transition-colors ${isActive ? 'text-yellow-400' : 'text-gray-700'
                        }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              )
            })}

            {/* Mobile Contact Info */}
            <div className="px-4 py-6 mt-4 bg-gray-50 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span className="font-semibold">+226 55 99 00 00</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="w-5 h-5 text-yellow-400" />
                <span className="font-semibold">info@umg.bf</span>
              </div>
              <div className="relative pt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-inner"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
