"use client";

import {
  BarChart3,
  Bell,
  Boxes,
  Building2,
  CircleDollarSign,
  ClipboardCheck,
  ContactRound,
  Factory,
  Gauge,
  HelpCircle,
  PackageSearch,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navigation = [
  {
    label: "Workspace",
    items: [
      { href: "/", label: "Executive dashboard", icon: Gauge },
      { href: "/modules", label: "Module portfolio", icon: Boxes },
      { href: "/modules#analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/modules#crm", label: "CRM", icon: ContactRound },
      { href: "/modules#sales", label: "Sales", icon: ShoppingCart },
      { href: "/modules#procurement", label: "Procurement", icon: PackageSearch },
      { href: "/modules#inventory", label: "Inventory", icon: Boxes },
      { href: "/modules#finance", label: "Finance", icon: CircleDollarSign },
      { href: "/modules#hcm", label: "People", icon: UsersRound },
      { href: "/modules#manufacturing", label: "Manufacturing", icon: Factory },
    ],
  },
  {
    label: "Administration",
    items: [
      { href: "/modules#platform-core", label: "Organizations", icon: Building2 },
      { href: "/modules#platform-core", label: "Approvals", icon: ClipboardCheck },
      { href: "/modules#grc", label: "Security", icon: ShieldCheck },
      { href: "/modules#platform-core", label: "Settings", icon: Settings },
    ],
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="nx-shell">
      <aside className="nx-sidebar">
        <Link className="nx-brand" href="/" aria-label="Nexora ERP home">
          <span className="nx-brand-mark">N</span>
          <span className="nx-brand-copy">
            <span className="nx-brand-name">Nexora ERP</span>
            <span className="nx-brand-label">Enterprise workspace</span>
          </span>
        </Link>

        <nav className="nx-sidebar-nav" aria-label="Primary navigation">
          {navigation.map((section) => (
            <div className="nx-nav-section" key={section.label}>
              <div className="nx-nav-label">{section.label}</div>
              {section.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/modules" && pathname === "/modules";

                return (
                  <Link
                    className={`nx-nav-link${active ? " nx-nav-link--active" : ""}`}
                    href={item.href}
                    key={`${section.label}-${item.label}`}
                  >
                    <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="nx-sidebar-footer">
          <div className="nx-tenant-card">
            <div className="nx-tenant-name">Nexora Demo Group</div>
            <div className="nx-tenant-plan">Foundation workspace · v0.1.0</div>
          </div>
        </div>
      </aside>

      <div className="nx-main">
        <header className="nx-topbar">
          <label className="nx-search">
            <Search aria-hidden="true" size={16} />
            <input
              aria-label="Search Nexora ERP"
              placeholder="Search records, reports, and actions"
            />
          </label>
          <div className="nx-topbar-actions">
            <button className="nx-icon-button" type="button" aria-label="Help">
              <HelpCircle size={17} />
            </button>
            <button className="nx-icon-button" type="button" aria-label="Notifications">
              <Bell size={17} />
            </button>
            <span className="nx-avatar" title="Signed in user: Demo administrator">
              DA
            </span>
          </div>
        </header>
        <main className="nx-content">{children}</main>
      </div>
    </div>
  );
}
