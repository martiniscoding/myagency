import Image from "next/image";

import { projects, type Project } from "@/lib/site";

function Card({
  name,
  kind,
  image,
  alt,
  decorative = false,
}: {
  name: string;
  kind: string;
  image: Project["image"];
  alt: string;
  /** Duplicated marquee copies carry no heading, so the page keeps one
      h3 per project for crawlers and screen readers. */
  decorative?: boolean;
}) {
  const Title = decorative ? "p" : "h3";

  return (
    <article className="group w-[320px] shrink-0 rounded-[14px] border border-line bg-white p-3 shadow-card transition-shadow duration-300 hover:shadow-pop sm:w-[420px] lg:w-[500px]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[11px] border border-line-soft bg-haze">
        <Image
          src={image}
          alt={decorative ? "" : alt}
          aria-hidden={decorative ? true : undefined}
          fill
          sizes="(min-width: 1024px) 500px, (min-width: 640px) 420px, 320px"
          placeholder="blur"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-baseline justify-between gap-4 px-2 pb-2 pt-5">
        <Title className="font-display text-[21px] leading-none sm:text-[23px]">
          {name}
        </Title>
        <p className="font-mono text-[10px] tracking-[0.16em] text-muted-soft">
          {kind.toUpperCase()}
        </p>
      </div>
    </article>
  );
}

/* Four identical groups: the track slides by 50% (two groups) and loops
   seamlessly. Only the first group is exposed to assistive tech and
   crawlers so the copy is never duplicated in the accessibility tree. */
const groups = [0, 1, 2, 3];

function Row({
  items,
  reverse = false,
}: {
  items: Project[];
  /** Bottom row runs the same animation backwards, so the two rows
      travel in opposite directions. */
  reverse?: boolean;
}) {
  return (
    <div className="marquee-viewport marquee-mask w-full overflow-hidden">
      <ul
        className={`marquee-track m-0 list-none gap-6 p-0 lg:gap-7 ${
          reverse ? "marquee-reverse" : ""
        }`}
      >
        {groups.map((group) => (
          <li
            key={group}
            className="flex shrink-0 gap-6 pr-6 lg:gap-7 lg:pr-7"
            aria-hidden={group > 0 ? true : undefined}
          >
            {items.map((project) => (
              <Card
                key={`${group}-${project.slug}`}
                name={project.name}
                kind={project.kind}
                image={project.image}
                alt={project.alt}
                decorative={group > 0}
              />
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Work() {
  /* Alternate rather than halve, so neither row is all one client. */
  const topRow = projects.filter((_, index) => index % 2 === 0);
  const bottomRow = projects.filter((_, index) => index % 2 === 1);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white to-haze py-20 lg:py-28"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <h2
            id="work-heading"
            className="text-[2rem] leading-none lg:text-[2.75rem] xl:text-[3.25rem]"
          >
            Our work
          </h2>
          <p className="max-w-[21rem] text-[13px] leading-[1.6] text-muted">
            Products we&apos;ve taken from a blank repo to real users. Hover to
            pause.
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-6 lg:mt-16 lg:gap-7">
        <Row items={topRow} />
        <Row items={bottomRow} reverse />
      </div>
    </section>
  );
}
