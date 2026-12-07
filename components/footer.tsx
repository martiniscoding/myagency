import { nav, siteConfig } from "@/lib/site";

const contact = [
  { label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Book a call", href: siteConfig.booking },
  { label: siteConfig.location, href: null },
] as const;

const social = [
  { label: "X / Twitter", href: siteConfig.socials.twitter },
  { label: "LinkedIn", href: siteConfig.socials.linkedin },
  { label: "GitHub", href: siteConfig.socials.github },
] as const;

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="eyebrow font-mono">{title}</h3>
      <ul className="mt-5 flex list-none flex-col gap-3 p-0">{children}</ul>
    </div>
  );
}

const linkClass =
  "text-[12.5px] text-ink-60 transition-colors hover:text-blue";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white pt-14 lg:pt-16">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[1.95fr_0.44fr_0.58fr_0.4fr] lg:gap-x-9">
          <div className="col-span-2 md:col-span-1">
            <p className="eyebrow font-mono">
              {siteConfig.name} — EST. {siteConfig.founded}
            </p>
            <p className="mt-5 max-w-[21rem] text-[12.5px] leading-[1.6] text-ink-60">
              {siteConfig.shortDescription}
            </p>
          </div>

          <nav aria-label="Footer">
            <Column title="Navigate">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#start" className={linkClass}>
                  Start a project
                </a>
              </li>
            </Column>
          </nav>

          <Column title="Contact">
            {contact.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                ) : (
                  <span className="text-[12.5px] leading-[1.5] text-muted-soft">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </Column>

          <Column title="Social">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={linkClass}
                  rel="me noopener noreferrer"
                  target="_blank"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </Column>
        </div>

        {/* oversized wordmark */}
        <div className="@container mt-16 lg:mt-24">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap font-display text-[15.5cqw] leading-[0.82] tracking-[-0.02em] text-ink"
          >
            {siteConfig.name}
            <span className="text-blue">.</span>
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line py-6 font-mono text-[9.5px] tracking-[0.14em] text-muted-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.founded} {siteConfig.name.toUpperCase()}. ALL RIGHTS
            RESERVED.
          </p>
          <p>BUILT ON EARTH · 0°00′ N, 0°00′ E</p>
        </div>
      </div>
    </footer>
  );
}
