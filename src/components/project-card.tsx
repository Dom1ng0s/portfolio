import Link from "next/link";

export type Text = { pt: string; en: string };

export function T({ pt, en }: Text) {
  return (
    <>
      <span lang="pt">{pt}</span>
      <span lang="en">{en}</span>
    </>
  );
}

type ProjectLink = { href: string; label: Text; context: string };

type ProjectCardProps = {
  title: Text;
  tag: Text;
  kind: Text;
  problem: Text;
  built: Text;
  result: Text;
  stack: string[];
  links: ProjectLink[];
  visual: React.ReactNode;
  note?: Text;
  variant?: "featured" | "wide" | "compact";
};

/* Todo projeto se lê na mesma ordem: problema, o que foi construído, resultado,
   e só então a stack. */
export function ProjectCard({ title, tag, kind, problem, built, result, stack, links, visual, note, variant }: ProjectCardProps) {
  const Heading = variant === "compact" ? "h4" : "h3";

  return (
    <article className={variant ? `card card-${variant}` : "card"}>
      <div className="card-visual">{visual}</div>
      <div className="card-body">
        <p className="kind">
          <b className="kind-tag"><T {...tag} /></b> · <T {...kind} />
        </p>
        <Heading><T {...title} /></Heading>
        <dl className="story">
          <div><dt><T pt="Problema" en="Problem" /></dt><dd><T {...problem} /></dd></div>
          <div><dt><T pt="O que construí" en="What I built" /></dt><dd><T {...built} /></dd></div>
          <div><dt><T pt="Resultado" en="Outcome" /></dt><dd><T {...result} /></dd></div>
        </dl>
        <ul className="tags" aria-label="Stack">
          {stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="card-links">
          {links.map((link) => {
            const content = (
              <>
                <T {...link.label} />
                <span className="sr-only">: {link.context}</span>
              </>
            );
            return link.href.startsWith("/") ? (
              <Link key={link.href} href={link.href}>{content} →</Link>
            ) : (
              <a key={link.href} href={link.href} rel="noopener">{content}</a>
            );
          })}
          {note && <span className="card-note"><T {...note} /></span>}
        </div>
      </div>
    </article>
  );
}

/* Espaço reservado para print ou demo. Para preencher, coloque o arquivo em
   public/assets/img/<projeto>/ e troque o <ShotSlot /> na page.tsx por
   <img className="card-img" src="..." alt="..." width={...} height={...} />. */
export function ShotSlot({ flow }: { flow: Text }) {
  return (
    <div className="shot-slot">
      <strong><T {...flow} /></strong>
      <span><T pt="Demo em breve" en="Demo coming soon" /></span>
    </div>
  );
}
