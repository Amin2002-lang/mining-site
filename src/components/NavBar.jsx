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
        { name: 'Our company', href: '/about', images: ['/img/log.png'] },
        { name: 'Our team', href: '/about/team', images: ['/img/sites.jpg'] },
        { name: 'Our policy', href: '/about/policies' },
        { name: 'Our goal', href: '/about/goal' },
      ],
    },
    {
      name: 'What We Do',
      dropdown: [
        { name: 'Our Service', href: '/whatwedo/service' }, // fix typo
        {
          name: 'Drilling Service',
          href: '', 
          subDropdown: [
            { name: 'Drilling and Blast', href: '/whatwedo/drilling/drilling-and-blast' },
            { name: 'Equipment', href: '/whatwedo/drilling/equipment' },
            { name: 'Others', href: '/whatwedo/drilling/others' },
          ],
        },
        { name: 'GRADE CONTROL', href: '/whatwedo/fleetrental', images: ['/img/sites.jpg'] },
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
  ]

  const handleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index)
  }
 return (
    <>
      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center ml-0">
              <Link href="/">
                <img
                  src="/img/log.png"
                  alt="UMG Logo"
                  className=" px-auto h-15 w-auto mr-2 lg:ml-0 ml-[-12px]"
                />
              </Link>
            </div>

            {/* Desktop Navigation aligné à gauche */}
            <div className="hidden lg:block flex-1">
              <div className="ml-8 flex items-baseline space-x-4">
                {navigationItems.map((item, index) => {
                  // Un menu est actif si la route correspond exactement à un sous-menu OU à l'item principal
                  // Un menu est actif si la route correspond exactement à un sous-menu de CE menu OU à l'item principal
                  let isActive = false;
                  if (item.dropdown) {
                    isActive = item.dropdown.some((sub) => pathname === sub.href && item.dropdown.includes(sub));
                  }
                  if (!isActive) {
                    isActive = pathname === item.href;
                  }
                  // Correction supplémentaire :
                  // Si plusieurs menus ont des sous-menus avec le même href, seul le parent du sous-menu courant doit être actif
                  // On cherche le parent du sous-menu courant
                  if (!isActive && item.dropdown) {
                    isActive = item.dropdown.some((sub) => pathname === sub.href);
                    // Vérifie que ce menu est le seul parent du sous-menu courant
                    if (isActive) {
                      const parentCount = navigationItems.filter(nav => nav.dropdown && nav.dropdown.some(sub2 => sub2.href === pathname)).length;
                      if (parentCount > 1) {
                        // Si plusieurs parents, seul le premier parent doit être actif
                        isActive = navigationItems.findIndex(nav => nav.dropdown && nav.dropdown.some(sub2 => sub2.href === pathname)) === index;
                      }
                    }
                  }
                  return (
                    <div key={item.name} className="relative">
                        {item.dropdown ? (
                          <div className="relative">
                            <button
                              onClick={() => handleDropdown(index)}
                              className={`flex items-center px-3 py-2 text-lg font-nav font-bold transition-colors duration-200 ${isActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'}`}
                            >
                              {item.name}
                            </button>
                            {activeDropdown === index && (
                          <div className="fixed left-0 mt-0 top-[96px] w-screen bg-white shadow-lg ring-black ring-opacity-5 border-none z-50">
                            <div className="border-t-4 border-blue-900"></div>
                            <div className="flex py-4 px-4 gap-6 max-w-7xl mx-auto">
                              {item.dropdown.map((dropdownItem, idx) => {
                                const subActive = pathname.startsWith(dropdownItem.href);
                                return (
                                  <div key={dropdownItem.name} className="flex-1">
                                    <Link
                                      href={dropdownItem.href}
                                      className={`block text-sm font-nav font-bold mb-2 text-center transition-colors duration-200 ${subActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'}`}
                                      onClick={() => setActiveDropdown(null)}
                                    >
                                      {dropdownItem.name}
                                    </Link>
                                    <div className="flex flex-col items-center gap-2">
                                      {dropdownItem.name === 'Our company' ? (
                                        <div className="text-xs font-body-secondary text-gray-600 p-2 text-center">
                                          Unified Mining Group is a trusted contractor for surface mining and exploration drilling in Burkina Faso and West Africa. We deliver safe, efficient, and innovative solutions for grade control and drilling, ensuring project success from exploration to extraction.
                                        </div>
                                      ) : (
                                        dropdownItem.images && dropdownItem.images.map((imgSrc, i) => (
                                          <img
                                            key={i}
                                            src={imgSrc}
                                            alt={`${dropdownItem.name} image ${i + 1}`}
                                            className="w-44 h-22 object-cover rounded"
                                          />
                                        ))
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className={`px-3 py-2 text-lg font-nav font-bold transition-colors duration-200 ${isActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'}`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                    )
                  })}
              </div>
            </div>

            {/* Infos contact et recherche à droite - SEULEMENT SUR DESKTOP */}
            <div className="hidden lg:flex absolute top-2 right-0 flex-col items-end space-y-1 z-10 font-body-secondary">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4" />
                <span>+226 55 99 00 00</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4" />
                <span>info@umg.bf</span>
              </div>
              {/* Icône de recherche et champ sur la même ligne */}
              <div className="flex items-center space-x-2 mt-2">
                <button
                  className="bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 font-button"
                  onClick={() => setShowSearch(!showSearch)}
                >
                  <Search className="w-3 h-3" />
                </button>
                {showSearch && (
                  <input
                    type="text"
                    placeholder="Search..."
                    className="border border-gray-300 rounded px-3 py-2 font-body-primary focus:outline-none focus:ring-2 focus:ring-gray-300 w-32 h-6"
                    autoFocus
                  />
                )}
              </div>
            </div>

            {/* Mobile menu button - VISIBLE SUR MOBILE ET TABLETTE */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-yellow-400 focus:outline-none focus:text-yellow-400"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigationItems.map((item, index) => {
                const isActive = item.dropdown
                  ? item.dropdown.some((sub) => pathname.startsWith(sub.href))
                  : pathname === item.href;
                return (
                  <div key={item.name}>
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() => handleDropdown(index)}
                          className={`flex items-center justify-between w-full px-3 py-2 text-base font-nav font-medium transition-colors duration-200 ${isActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'}`}
                        >
                          {item.name}
                        </button>
                        {activeDropdown === index && (
                          <div className="pl-6">
                            {item.dropdown.map((dropdownItem) => {
                              const subActive = pathname.startsWith(dropdownItem.href);
                              return (
                                <Link
                                  key={dropdownItem.name}
                                  href={dropdownItem.href}
                                  className={`block px-3 py-2 text-sm font-nav transition-colors duration-200 ${subActive ? 'text-yellow-400' : 'text-gray-600 hover:text-yellow-400'}`}
                                  onClick={() => {
                                    setIsOpen(false)
                                    setActiveDropdown(null)
                                  }}
                                >
                                  {dropdownItem.name}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className={`block px-3 py-2 text-base font-nav font-medium transition-colors duration-200 ${isActive ? 'text-yellow-400' : 'text-gray-700 hover:text-yellow-400'}`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                );
              })}
              
              {/* Informations de contact dans le menu mobile */}
              <div className="px-3 py-4 border-t border-gray-200 mt-4 font-body-secondary">
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                  <Phone className="w-4 h-4" />
                  <span>+226 55 99 00 00</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                  <Mail className="w-4 h-4" />
                  <span>info@umg.bf</span>
                </div>
                {/* Barre de recherche dans le menu mobile */}
                <div className="mt-3">
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="w-full border border-gray-300 rounded px-3 py-2 font-body-primary focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}

export default Navbar
