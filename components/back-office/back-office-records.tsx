import { Children, type ReactNode } from "react";

export function BackOfficeTable({
  headers,
  children,
  empty,
}: {
  headers: string[];
  children: ReactNode;
  empty: string;
}) {
  const hasRows = Children.count(children) > 0;
  return (
    <div className="overflow-hidden rounded-sm border border-border bg-surface">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-border bg-surface-muted text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              {headers.map((header) => (
                <th key={header} scope="col" className="whitespace-nowrap px-4 py-3 font-bold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">{children}</tbody>
        </table>
      </div>
      {!hasRows ? <p className="px-4 py-8 text-sm text-muted">{empty}</p> : null}
    </div>
  );
}

export function BackOfficeTableRow({ children }: { children: ReactNode }) {
  return <tr className="align-top transition-colors hover:bg-surface-muted">{children}</tr>;
}

export function BackOfficeCell({
  children,
  muted = false,
}: {
  children: ReactNode;
  muted?: boolean;
}) {
  return <td className={`px-4 py-4 ${muted ? "text-muted" : ""}`}>{children}</td>;
}

export function parseContactRecord(record: string) {
  return Object.fromEntries(
    record
      .split("\n")
      .filter((line) => line.includes(": "))
      .map((line) => {
        const separator = line.indexOf(": ");
        return [line.slice(0, separator), line.slice(separator + 2)];
      }),
  );
}
