import Link from "next/link";

export type ArticleTocItem = {
  id: string;
  label: string;
};

export function ArticleToc({
  items,
  title = "In this article",
}: {
  items: ArticleTocItem[];
  title?: string;
}) {
  return (
    <nav
      aria-label={title}
      className="h-fit self-start border-l-2 border-brand-gold pl-4 text-sm lg:sticky lg:top-28"
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-foreground">
        {title}
      </p>
      <ol className="grid gap-2">
        {items.map((item, index) => (
          <li key={item.id}>
            <Link
              className="block leading-5 text-muted underline-offset-4 hover:text-brand-gold hover:underline"
              href={`#${item.id}`}
            >
              <span className="mr-2 text-xs font-bold text-brand-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
