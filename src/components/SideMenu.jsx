import React from "react";
import Link from "next/link";

const menuItems = [
  { id: 'our-company', label: 'Our Company', href: '/about' },
  { id: 'our-people', label: 'Our People', href: '/about/team' },
  { id: 'our-polices', label: 'Our Policies', href: '/about/policies' },
  { id: 'our-goal', label: 'Our Goal', href: '/about/goal' }
];

export default function SideMenu({ activeMenuItem }) {
  return (
    <nav>
      <ul className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className={`w-full block text-left text-xs font-medium transition-colors duration-200 ${
                activeMenuItem === item.id
                  ? 'text-yellow-400 font-bold'
                  : 'text-gray-700 hover:text-yellow-400'
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
