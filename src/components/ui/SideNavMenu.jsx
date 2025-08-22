"use client";
import React from "react";
import Link from "next/link";

export default function SideMenu({
  title = "",
  items,
  className = "",
  collapsible = true,
  openIds,
  onToggle,
}) {
  return (
    <nav
      aria-label={title || "Side menu"}
      className={[
        "w-full max-w-xs select-none",
        "text-slate-800 dark:text-slate-100",
        className,
      ].join(" ")}
    >
      {title ? (
        <h2 className="mb-6 text-xl font-medium tracking-tight text-slate-700 dark:text-slate-200">
          {title}
        </h2>
      ) : null}

      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id}>
            {item.children && item.children.length > 0 && collapsible ? (
              <CollapsibleRow
                item={item}
                defaultOpen={item.defaultOpen}
                controlledOpen={openIds?.includes(item.id)}
                onToggle={onToggle}
              />
            ) : (
              <SimpleRow item={item} />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SimpleRow({ item }) {
  const content = <span className="flex-1 text-lg leading-tight">{item.label}</span>;
  return (
    <div className="group flex items-start gap-2 pr-1">
      {item.href ? (
        <Link
          href={item.href}
          className="flex flex-1 items-start gap-2 no-underline hover:opacity-80 focus:opacity-80 outline-none"
        >
          {content}
        </Link>
      ) : (
        content
      )}
      <PlusIcon className="mt-1 h-5 w-5 shrink-0 opacity-90 transition group-hover:scale-110" />
    </div>
  );
}

function CollapsibleRow({ item, defaultOpen, controlledOpen, onToggle }) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(!!defaultOpen);
  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? !!controlledOpen : uncontrolledOpen;

  const toggle = () => {
    const next = !open;
    if (!isControlled) setUncontrolledOpen(next);
    onToggle?.(item.id, next);
  };

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`panel-${item.id}`}
        onClick={toggle}
        className="group flex w-full items-start gap-2 pr-1 text-left focus:outline-none"
      >
        <span className="flex-1 text-lg leading-tight">{item.label}</span>
        <PlusIcon
          className={[
            "mt-1 h-5 w-5 shrink-0 opacity-90 transition-transform duration-200",
            open ? "rotate-45" : "rotate-0",
          ].join(" ")}
        />
      </button>

      <div
        id={`panel-${item.id}`}
        role="region"
        className={[
          "overflow-hidden pl-4",
          open ? "max-h-96 py-2" : "max-h-0",
          "transition-all duration-200 ease-out",
        ].join(" ")}
      >
        {open ? (
          <ul className="space-y-2">
            {item.children.map((child) => (
              <li key={child.id}>
                {child.href ? (
                  <Link
                    href={child.href}
                    className="flex items-center justify-between gap-2 text-base leading-tight no-underline hover:opacity-80 focus:opacity-80"
                  >
                    <span className="flex-1">{child.label}</span>
                  </Link>
                ) : (
                  <span className="text-base leading-tight">{child.label}</span>
                )}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function PlusIcon({ className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
