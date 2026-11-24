/* Componente de servidor: o ano é resolvido no build, então o rodapé não
   precisa de JavaScript no cliente para isso (no HTML original era um
   #year preenchido por script). */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <span>© {year} Davi Domingos de Oliveira</span>
        <a href="https://github.com/Dom1ng0s" rel="noopener">
          GitHub
        </a>
      </div>
    </footer>
  );
}
