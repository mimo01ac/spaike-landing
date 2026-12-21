import { stil } from "@/app/components/stil";

/*
 * Lokal undermenu for de tre sider om AI-innovationsdagen. Ligger lige under
 * den fælles Header, så siderne hænger sammen med resten af sitet og med
 * hinanden. Skjules ved print (guiden og case-briefen kan udskrives).
 */
const PUNKTER = [
  { id: "oversigt", href: "/ai-innovationsdag", tekst: "AI-innovationsdag" },
  { id: "ideer", href: "/ai-innovationsdag/ideer", tekst: "Idékatalog" },
  { id: "guide", href: "/ai-innovationsdag/guide", tekst: "Guide til dagen" },
] as const;

export default function UnderMenu({ aktiv }: { aktiv: "oversigt" | "ideer" | "guide" }) {
  return (
    <nav aria-label="AI-innovationsdag" className={`no-print ${stil.kant} border-b border-ink/15`}>
      <ul className="list-none m-0 p-0 py-2 flex flex-wrap gap-x-4 sm:gap-x-7 font-sans text-[14.5px] sm:text-[15.5px] text-ink">
        {PUNKTER.map((p) => (
          <li key={p.id}>
            <a
              href={p.href}
              aria-current={p.id === aktiv ? "page" : undefined}
              className={
                p.id === aktiv
                  ? "inline-block py-1.5 underline decoration-ink decoration-2 underline-offset-[6px]"
                  : "inline-block py-1.5 underline decoration-transparent underline-offset-[6px] hover:decoration-ink transition-colors"
              }
            >
              {p.tekst}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
