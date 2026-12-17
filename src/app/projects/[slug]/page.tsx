import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolio } from "@/config/portfolio";

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolio.projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return { title: `${project.name} — Project Case Study`, description: project.description };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = portfolio.projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="pt-16">
      <section className="border-b border-border py-16 md:py-24">
        <div className="container-shell">
          <Link className="case-link text-muted" href="/#projects"><ArrowLeft size={15} /> Back to projects</Link>
          <p className="eyebrow mt-10">{project.category}</p>
          <h1 className="section-title">{project.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-muted">{project.description}</p>
          <div className="tech-list mt-7">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <div className="mt-8 flex gap-4"><a className="secondary-button" href={project.github} target="_blank" rel="noreferrer"><Code2 size={16} /> Repository</a>{project.demo && <a className="primary-button" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} /></a>}</div>
        </div>
      </section>
      <section className="section-shell">
        <div className="container-shell grid gap-12 md:grid-cols-[.35fr_.65fr]">
          <aside><p className="eyebrow">Overview</p></aside>
          <article className="grid gap-10">
            <div><h2 className="case-heading">Problem</h2><p className="case-copy">{project.problem}</p></div>
            <div><h2 className="case-heading">Solution</h2><p className="case-copy">{project.solution}</p></div>
            <div><h2 className="case-heading">Role & responsibilities</h2><p className="case-copy">{"role" in project ? `${project.role}${"team" in project ? ` on ${project.team}` : ""}.` : "Development responsibilities across the application."} Work included application implementation, architecture decisions and technical integration.</p></div>
          </article>
        </div>
      </section>
      <section className="section-shell border-t border-border">
        <div className="container-shell">
          <p className="eyebrow">Architecture</p><h2 className="case-heading">System overview</h2>
          <div className="architecture mt-8">{project.architecture.map((layer, index) => <div key={layer} className="architecture-node"><span>0{index + 1}</span><strong>{layer}</strong></div>)}</div>
        </div>
      </section>
      <section className="section-shell border-t border-border">
        <div className="container-shell grid gap-10 md:grid-cols-2">
          <div><p className="eyebrow">Key features</p><ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
          <div><p className="eyebrow">Engineering considerations</p><p className="case-copy">The implementation emphasizes maintainable module boundaries, clear API contracts and appropriate separation between interface, application logic and data. Security-sensitive behavior should be validated in deployment and not inferred from client-side checks alone.</p></div>
        </div>
      </section>
      <footer className="border-t border-border"><div className="container-shell py-8"><Link className="case-link" href="/#projects"><ArrowLeft size={15} /> All projects</Link></div></footer>
    </main>
  );
}
