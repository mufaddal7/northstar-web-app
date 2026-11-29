import { Card, Shell } from "@/components/ui";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import {
  BACK_OFFICE_ROLES,
  PERMISSION_DESCRIPTIONS,
  PERMISSIONS,
} from "@/lib/back-office/rbac";

export default async function BackOfficePermissionsPage() {
  await requireBackOfficePermission(PERMISSIONS.rolesManage);
  return (
    <Shell width="medium" className="px-5 py-12 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">Administration</p>
      <h1 className="mt-3 font-display text-5xl tracking-[-0.04em]">Permission registry</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        Roles are named bundles of explicit permissions. Keep this registry small, reviewable and
        independent from route names.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {BACK_OFFICE_ROLES.map((role) => (
          <Card key={role.name}>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">{role.label}</p>
            <h2 className="mt-2 font-display text-2xl">{role.description}</h2>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Role key: {role.name}
            </p>
          </Card>
        ))}
      </div>
      <Card className="mt-5">
        <h2 className="font-display text-2xl">Registered permissions</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {Object.entries(PERMISSION_DESCRIPTIONS).map(([key, description]) => (
            <div key={key} className="rounded-sm border border-border p-4">
              <p className="break-all text-xs font-bold text-brand-gold">{key}</p>
              <p className="mt-1 text-sm text-muted">{description}</p>
            </div>
          ))}
        </div>
      </Card>
    </Shell>
  );
}
