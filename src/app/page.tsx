import { ArrowUpRight, Award, Code2, Mail } from "lucide-react";
import { portfolio } from "@/config/portfolio";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/motion";
import { ContactForm } from "@/components/contact-form";

async function getGithub() {
  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/Brahmanshx", { next: { revalidate: 3600 } }),
      fetch("https://api.github.com/users/Brahmanshx/repos?sort=updated&per_page=6", { next: { revalidate: 3600 } }),
    ]);
    if (!profileRes.ok || !reposRes.ok) return null;
    return { profile: await profileRes.json(), repos: await reposRes.json() };
  } catch {
    return null;
  }
}

export default async function Home() {
  const github = await getGithub();
  const featured = portfolio.projects.filter((project) => project.featured);
  const secondary = portfolio.projects.filter((project) => !project.featured);

  return (
    <main>
      <Hero />

      <section id="about" className="section-shell">
        <div className="container-shell">
          <Reveal><p className="eyebrow">01 / About</p><h2 className="section-title">Engineering with intention.</h2></Reveal>
          <div className="mt-10 grid gap-12 md:grid-cols-[1.05fr_.95fr]">
            <Reveal>
              <div className="editorial-copy">
                <p>I&apos;m a Computer Science undergraduate focused on turning practical ideas into reliable software.</p>
                <p>{portfolio.summary}</p>
                <p>My current focus is strengthening backend engineering, cloud computing and system design through hands-on projects and continuous learning.</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="stats-grid">
                {portfolio.stats.map((stat) => (
                  <div className="stat-card" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="skills" className="section-shell border-t border-border">
        <div className="container-shell">
          <Reveal><p className="eyebrow">02 / Skills</p><h2 className="section-title">Tools & foundations.</h2></Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.skills.map((group, index) => (
              <Reveal key={group.category} delay={index * 0.04}>
                <article className="skill-card">
                  <div className="skill-number">0{index + 1}</div>
                  <h3>{group.category}</h3>
                  <p>{group.description}</p>
                  <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section-shell border-t border-border">
        <div className="container-shell">
          <Reveal><p className="eyebrow">03 / Projects</p><div className="flex items-end justify-between gap-6"><h2 className="section-title">Selected engineering work.</h2><span className="hidden text-sm text-muted sm:block">Built for real-world use</span></div></Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05}>
                <article className={`project-card ${index === 0 ? "lg:col-span-2" : ""}`}>
                  <div className="project-preview">
                    <div className="preview-browser"><i /><i /><i /></div>
                    <div className="preview-mark">{project.name.slice(0, 2).toUpperCase()}</div>
                    <div className="preview-lines"><span /><span /><span /></div>
                  </div>
                  <div className="project-content">
                    <div className="flex items-center justify-between"><p className="project-index">0{index + 1} / Featured</p>{"role" in project && <p className="project-role">{project.role}</p>}</div>
                    <h3>{project.name}</h3>
                    <p className="project-category">{project.category}</p>
                    <p className="project-description">{project.description}</p>
                    <div className="tech-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    <div className="mt-6 flex items-center gap-4">
                      <a className="case-link" href={`/projects/${project.slug}`}>View case study <ArrowUpRight size={16} /></a>
                      <a className="social-link" href={project.github} target="_blank" rel="noreferrer"><Code2 size={16} /> Code</a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {secondary.map((project) => (
              <Reveal key={project.slug}>
                <article className="mini-project">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tech-list">{project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
                  <a className="case-link" href={`/projects/${project.slug}`}>Explore <ArrowUpRight size={15} /></a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section-shell border-t border-border">
        <div className="container-shell grid gap-12 md:grid-cols-[.72fr_1.28fr]">
          <Reveal><p className="eyebrow">04 / Experience</p><h2 className="section-title">Growth through<br />building.</h2></Reveal>
          <div className="timeline">
            {portfolio.experience.map((item) => (
              <Reveal key={item.title}>
                <article className="timeline-item">
                  <div className="timeline-dot" />
                  <p className="timeline-date">{item.date}</p>
                  <h3>{item.title}</h3>
                  <p className="timeline-org">{item.organization}</p>
                  <p className="timeline-description">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-border">
        <div className="container-shell">
          <Reveal><p className="eyebrow">05 / Credentials</p><h2 className="section-title">Certifications.</h2></Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.certifications.map((cert) => (
              <Reveal key={cert.name}>
                <article className="cert-card"><Award size={20} /><h3>{cert.name}</h3><p>{cert.issuer}</p>{cert.url && <a href={cert.url}>View credential <ArrowUpRight size={14} /></a>}</article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-border">
        <div className="container-shell">
          <Reveal><p className="eyebrow">06 / GitHub</p><h2 className="section-title">Recent code activity.</h2></Reveal>
          {github ? (
            <div className="mt-10 grid gap-5 lg:grid-cols-[280px_1fr]">
              <aside className="github-profile"><Code2 size={24} /><strong>{github.profile.public_repos}</strong><span>Public repositories</span><strong>{github.profile.followers}</strong><span>Followers</span><a href={portfolio.github} target="_blank" rel="noreferrer">Open GitHub <ArrowUpRight size={15} /></a></aside>
              <div className="repo-grid">{github.repos.map((repo: { id: number; name: string; description: string | null; html_url: string; language: string | null }) => (
                <a className="repo-card" href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer"><div><h3>{repo.name}</h3><ArrowUpRight size={15} /></div><p>{repo.description || "Public repository"}</p>{repo.language && <span>{repo.language}</span>}</a>
              ))}</div>
            </div>
          ) : <div className="github-fallback mt-10"><Code2 size={22} /><p>Live GitHub data is temporarily unavailable.</p><a href={portfolio.github}>View profile <ArrowUpRight size={15} /></a></div>}
        </div>
      </section>

      <section id="contact" className="section-shell border-t border-border">
        <div className="container-shell grid gap-12 md:grid-cols-[.9fr_1.1fr]">
          <Reveal><p className="eyebrow">07 / Contact</p><h2 className="contact-title">Let&apos;s build something meaningful.</h2><p className="mt-6 max-w-md text-lg text-muted">I&apos;m open to software development internships, full-time opportunities, technical collaborations and conversations about technology.</p><div className="mt-8 flex flex-col gap-3 text-sm"><a className="social-link" href={`mailto:${portfolio.email}`}><Mail size={17} /> {portfolio.email}</a><a className="social-link" href={portfolio.github} target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub</a></div></Reveal>
          <Reveal delay={0.08}><ContactForm /></Reveal>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="container-shell flex flex-col gap-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div><strong className="text-foreground">{portfolio.footerName}</strong><span className="ml-2">Software Developer</span></div>
          <p>© 2026 · Built with Next.js, TypeScript & Tailwind CSS.</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
