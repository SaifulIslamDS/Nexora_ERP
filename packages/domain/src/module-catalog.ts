export const moduleStages = [
  "foundation",
  "core",
  "growth",
  "advanced",
  "enterprise",
  "industry",
] as const;

export type ModuleStage = (typeof moduleStages)[number];

export type NexoraModule = {
  key: string;
  name: string;
  group: string;
  stage: ModuleStage;
  description: string;
  status: "foundation" | "planned";
};

export const moduleCatalog = [
  {
    key: "platform-core",
    name: "Platform Core",
    group: "Platform",
    stage: "foundation",
    description:
      "Tenancy, organizations, IAM, RBAC, approvals, documents, notifications, audit, search, and integrations.",
    status: "foundation",
  },
  {
    key: "analytics",
    name: "Analytics & Reporting",
    group: "Platform",
    stage: "core",
    description:
      "Role-based dashboards, KPI definitions, report builder, exports, schedules, and operational intelligence.",
    status: "planned",
  },
  {
    key: "crm",
    name: "CRM",
    group: "Revenue",
    stage: "core",
    description:
      "Leads, opportunities, pipeline, contacts, activities, forecasting, and customer history.",
    status: "planned",
  },
  {
    key: "sales",
    name: "Sales & Order Management",
    group: "Revenue",
    stage: "core",
    description:
      "Quotations, orders, pricing, delivery, returns, commissions, and customer credit controls.",
    status: "planned",
  },
  {
    key: "procurement",
    name: "Procurement",
    group: "Operations",
    stage: "core",
    description:
      "Requisitions, RFQs, supplier comparison, purchase orders, receipts, returns, and supplier performance.",
    status: "planned",
  },
  {
    key: "inventory",
    name: "Inventory & Warehouse",
    group: "Operations",
    stage: "core",
    description:
      "Products, warehouses, stock movements, reservations, batches, serials, valuation, picking, and replenishment.",
    status: "planned",
  },
  {
    key: "finance",
    name: "Finance & Accounting",
    group: "Finance",
    stage: "core",
    description:
      "Accounts lite through full double-entry accounting, receivables, payables, bank, tax, assets, budgets, and consolidation.",
    status: "planned",
  },
  {
    key: "expenses",
    name: "Expense & Travel",
    group: "Finance",
    stage: "growth",
    description:
      "Claims, travel requests, advances, policies, approvals, reimbursements, and accounting integration.",
    status: "planned",
  },
  {
    key: "hcm",
    name: "Human Capital Management",
    group: "People",
    stage: "growth",
    description:
      "Core HR, recruitment, onboarding, attendance, leave, payroll, performance, learning, and succession.",
    status: "planned",
  },
  {
    key: "projects",
    name: "Projects & Professional Services",
    group: "Services",
    stage: "growth",
    description:
      "Projects, tasks, resources, timesheets, budgets, billing, margins, risks, and service delivery.",
    status: "planned",
  },
  {
    key: "customer-service",
    name: "Customer Service",
    group: "Services",
    stage: "growth",
    description:
      "Helpdesk, SLAs, knowledge base, customer portal, contact center, and field service.",
    status: "planned",
  },
  {
    key: "manufacturing",
    name: "Manufacturing & MRP",
    group: "Manufacturing",
    stage: "advanced",
    description:
      "BOMs, routings, work centers, production orders, material planning, WIP, scrap, scheduling, and costing.",
    status: "planned",
  },
  {
    key: "quality",
    name: "Quality Management",
    group: "Manufacturing",
    stage: "advanced",
    description:
      "Inspection plans, nonconformance, CAPA, supplier quality, certificates, and root-cause analysis.",
    status: "planned",
  },
  {
    key: "supply-chain",
    name: "Advanced Supply Chain",
    group: "Manufacturing",
    stage: "advanced",
    description:
      "Demand, supply, distribution, transport, freight, collaboration, risk, and planning optimization.",
    status: "planned",
  },
  {
    key: "assets",
    name: "Assets, Fleet & Facilities",
    group: "Operations",
    stage: "growth",
    description:
      "Fixed assets, assignment, maintenance, vehicles, trips, fuel, facilities, leases, and utilities.",
    status: "planned",
  },
  {
    key: "commerce",
    name: "Commerce",
    group: "Commerce",
    stage: "advanced",
    description:
      "POS, e-commerce, promotions, loyalty, payment, recurring contracts, and usage-based billing.",
    status: "planned",
  },
  {
    key: "grc",
    name: "Governance, Risk & Compliance",
    group: "Governance",
    stage: "enterprise",
    description:
      "Policies, risks, controls, incidents, audit, retention, segregation of duties, and compliance evidence.",
    status: "planned",
  },
  {
    key: "ai-automation",
    name: "AI & Automation",
    group: "Intelligence",
    stage: "advanced",
    description:
      "Assistant, extraction, classification, forecasting, recommendations, anomaly detection, and workflow automation.",
    status: "planned",
  },
  {
    key: "industry-editions",
    name: "Industry Editions",
    group: "Ecosystem",
    stage: "industry",
    description:
      "Trading, manufacturing, garments, retail, services, construction, distribution, healthcare, education, and property packs.",
    status: "planned",
  },
] as const satisfies readonly NexoraModule[];

export const moduleKeys = moduleCatalog.map((module) => module.key);
