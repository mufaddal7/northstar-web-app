export type ErpDocLink = {
  label: string;
  href: string;
};

export type ErpDocGroup = {
  label: string;
  links: ErpDocLink[];
};

export const erpDocGroups: ErpDocGroup[] = [
  {
    label: "Start here",
    links: [
      { label: "Getting Started with ERP", href: "/erp" },
      { label: "What is ERP?", href: "/erp/fundamentals/what-is-erp" },
      { label: "ERP vs CRM", href: "/erp/fundamentals/erp-vs-crm" },
    ],
  },
  {
    label: "Implementation",
    links: [
      { label: "ERP implementation", href: "/erp/implementation" },
      { label: "ERPNext implementation", href: "/erp/implementation/erpnext" },
    ],
  },
  {
    label: "Modules and capabilities",
    links: [
      { label: "ERP modules", href: "/erp/modules" },
      { label: "ERP periodic table", href: "/erp/modules/periodic-table" },
      { label: "ERP glossary", href: "/erp/glossary" },
    ],
  },
  {
    label: "Architecture and security",
    links: [
      {
        label: "Reference architecture",
        href: "/erp/architecture/reference",
      },
      {
        label: "Data security",
        href: "/erp/architecture/data-security",
      },
    ],
  },
  {
    label: "Comparisons",
    links: [
      { label: "All ERP comparisons", href: "/erp/comparisons" },
      {
        label: "NetSuite vs Oracle Fusion",
        href: "/erp/comparisons/netsuite-vs-oracle-fusion-erp",
      },
      {
        label: "Odoo vs NetSuite",
        href: "/erp/comparisons/odoo-vs-netsuite",
      },
    ],
  },
];
