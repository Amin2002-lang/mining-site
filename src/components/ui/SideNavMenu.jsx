"use client";
import React, { useState } from "react";
import Link from "next/link";

const menuItems = [
  { id: 'our-service', label: 'Our Service', href: '/whatwedo/service' },
  {
    id: 'drilling-service',
    label: 'Drilling Service',
    children: [
      { id: 'drilling-and-blast', label: 'Drilling and Blast', href: '/whatwedo/drilling/drilling-and-blast' },
      { id: 'equipment', label: 'Equipment', href: '/whatwedo/drilling/equipment' },
      { id: 'others', label: 'Others', href: '/whatwedo/drilling/others' },
    ],
  },
  { id: 'grade-control', label: 'GRADE CONTROL', href: '/whatwedo/fleetrental' },
];

function MenuItem({ item, activeMenuItem, openIds, toggle }) {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li>
      {hasChildren ? (
        <div>
          <button
            onClick={() => toggle(item.id)}
            className={`w-full text-left text-xs font-medium transition-colors duration-200 py-2 px-1 flex items-center justify-between ${
              openIds[item.id] ? 'text-yellow-400 font-bold' : 'text-gray-700 hover:text-yellow-400'
            }`}
          >
            <span>{item.label}</span>
            <span className="ml-2">{openIds[item.id] ? '−' : '+'}</span>
          </button>
          {openIds[item.id] && (
            <ul className="mt-2 ml-3 flex flex-col gap-1">
              {item.children.map((c) => (
                <MenuItem key={c.id} item={c} activeMenuItem={activeMenuItem} openIds={openIds} toggle={toggle} />
              ))}
            </ul>
          )}
        </div>
      ) : (
        <Link
          href={item.href || '#'}
          className={`w-full block text-left text-xs font-medium transition-colors duration-200 ${
            activeMenuItem === item.id ? 'text-yellow-400 font-bold' : 'text-gray-700 hover:text-yellow-400'
          }`}
        >
          {item.label}
        </Link>
      )}
    </li>
  );
}

export default function SideMenu({ activeMenuItem = null }) {
  const [openIds, setOpenIds] = useState({});

  const toggle = (id) => setOpenIds((s) => ({ ...s, [id]: !s[id] }));

  return (
    <nav>
      <ul className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <MenuItem key={item.id} item={item} activeMenuItem={activeMenuItem} openIds={openIds} toggle={toggle} />
        ))}
      </ul>
    </nav>
  );
}
