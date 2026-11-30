import { ErpDocsLayout } from "@/components/erp";

export default function ErpLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <ErpDocsLayout>{children}</ErpDocsLayout>;
}
