import Link from "next/link";

export function ProjectCard ({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link href={href} className="project">
      <span>
        <span className="project-title">{title}</span>
        <span className="project-description">
          {description}
        </span>
      </span>
      <span className="project-meta">
        Next.js · TypeScript <span aria-hidden="true">↗</span>
      </span>
    </Link>
  );
}
