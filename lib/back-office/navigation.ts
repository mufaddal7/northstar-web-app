import type { Permission } from "@/lib/back-office/rbac";
import { PERMISSIONS } from "@/lib/back-office/rbac";

export type BackOfficeNavItem = {
  label: string;
  href: string;
  permission?: Permission;
  external?: boolean;
};

export const backOfficeNav: Array<{
  label: string;
  items: BackOfficeNavItem[];
}> = [
  {
    label: "Monitor",
    items: [
      { label: "Overview", href: "/back-office", permission: PERMISSIONS.dashboardView },
      { label: "Lead inbox", href: "/back-office/leads", permission: PERMISSIONS.leadsView },
      { label: "Maturity scans", href: "/back-office/maturity-scans", permission: PERMISSIONS.scansView },
      { label: "Inquiries", href: "/back-office/inquiries", permission: PERMISSIONS.inquiriesView },
      { label: "Newsletter", href: "/back-office/newsletter", permission: PERMISSIONS.newsletterView },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "Users", href: "/back-office/users", permission: PERMISSIONS.usersView },
      { label: "Permissions", href: "/back-office/permissions", permission: PERMISSIONS.rolesManage },
    ],
  },
];
