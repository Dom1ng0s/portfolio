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

type Shot = { src: string; alt: string; width: number; height: number };

const ART = {
  "rastria": { bg: "#011c38", width: 1346, height: 802 },
  "vitrineic": { bg: "#001c3c", width: 1484, height: 586 },
  "radar": { bg: "#011a36", width: 1530, height: 681 },
  "agro": { bg: "#031e3e", width: 1488, height: 681 },
  "polymorph": { bg: "#011c3a", width: 1264, height: 555 },
  "claude-skills": { bg: "#011c3a", width: 1682, height: 456 },
};

/* Capa do card: a ilustração conta a história e, quando o projeto tem tela, o
   print real aparece logo abaixo numa moldura. O fundo repete o azul do próprio
   desenho para a emenda não aparecer. */
export function Cover({ art, alt, shot, inset }: { art: keyof typeof ART; alt: string; shot?: Shot; inset?: Shot }) {
  const { bg, width, height } = ART[art];
  return (
    <div className="cover" style={{ background: bg }}>
      <img
        className="cover-art"
        src={`/assets/img/capas/${art}.webp`}
        srcSet={`/assets/img/capas/${art}-768.webp 768w, /assets/img/capas/${art}.webp ${width}w`}
        sizes="(min-width: 860px) 560px, calc(100vw - 32px)"
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
      />
      {shot && (
        <div className="screen">
          <div className="screen-bar" aria-hidden="true"><i /><i /><i /></div>
          <img className="screen-shot" {...shot} alt={shot.alt} loading="lazy" />
          {inset && <img className="screen-inset" {...inset} alt={inset.alt} loading="lazy" />}
        </div>
      )}
    </div>
  );
}
