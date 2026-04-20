import Link from "next/link";
import { cn } from "@/lib/utils";
import type { BreadcrumbItem } from "@/lib/seo";
import { ChevronDownIcon, HomeIcon } from "@/src/components/ui/site-icons";

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
};

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const trail = items.slice(1);

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex flex-wrap items-center gap-2 text-sm text-slate-600",
        className,
      )}
    >
      <ol className="flex flex-wrap items-center gap-2" role="list">
        <li>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-medium transition-colors hover:bg-brand-soft hover:text-brand-blue-deep"
          >
            <HomeIcon className="h-4 w-4" />
            Home
          </Link>
        </li>

        {trail.map((item, index) => {
          const isCurrent = index === trail.length - 1;

          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              <ChevronDownIcon className="h-4 w-4 rotate-[-90deg]" />
              {isCurrent ? (
                <span
                  aria-current="page"
                  className="font-medium text-brand-blue-deep"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="rounded-full px-3 py-1.5 transition-colors hover:bg-brand-soft hover:text-brand-blue-deep"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
