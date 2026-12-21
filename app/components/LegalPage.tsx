import Header from "./Header";
import Footer from "./Footer";
import { stil } from "./stil";

type LegalPageProps = {
  title: string;
  updated?: string;
  children: React.ReactNode;
};

/*
 * Juridiske sider (privatlivspolitik, databehandleraftale, vilkår): smal
 * læsekolonne som på /trappen, med sitets fælles Header og Footer. Teksten
 * skrives som almindelige h2/p/ul i siderne; typografien sættes her, så
 * siderne ikke skal kende klasserne. Afløser .legal-prose i globals.css.
 */
const prosa = [
  "font-sans text-[16.5px] leading-[1.65] text-ink-soft",
  "[&_h2]:font-display [&_h2]:font-semibold [&_h2]:tracking-[-0.01em] [&_h2]:text-ink [&_h2]:text-[1.5rem] [&_h2]:leading-[1.2] [&_h2]:mt-12",
  "[&_h3]:font-display [&_h3]:font-semibold [&_h3]:text-ink [&_h3]:text-[1.2rem] [&_h3]:leading-[1.3] [&_h3]:mt-8",
  "[&_p]:mt-4",
  "[&_ul]:mt-4 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:mt-2",
  "[&_a]:text-ink [&_a]:underline [&_a]:decoration-ink/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-ink",
  "[&_strong]:font-semibold [&_strong]:text-ink",
  "[&_.meta]:mt-0 [&_.meta]:text-[14.5px] [&_.meta]:leading-[1.5] [&_.meta]:text-muted",
].join(" ");

export default function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <>
      <Header />
      <main className={`${stil.kant} pt-12 md:pt-16 pb-20 md:pb-24`}>
        <article className={`${stil.laes} mx-auto w-full`}>
          <h1 className="font-display font-semibold tracking-[-0.025em] text-ink text-[2.25rem] leading-[1.05] md:text-[3rem]">
            {title}
          </h1>
          {updated ? <p className={`${stil.lille} mt-4`}>Senest opdateret {updated}</p> : null}
          <div className={`mt-10 ${prosa}`}>{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}
