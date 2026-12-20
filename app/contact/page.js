import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";

const contactMethods = [
  { name: 'email', value: 'contzokas@proton.me', href: 'mailto:contzokas@proton.me', note: 'best way to reach me' },
  { name: 'linkedin', value: 'in/constantinos-tzokas', href: 'https://www.linkedin.com/in/constantinos-tzokas/' },
  { name: 'github', value: 'github.com/Contzokas', href: 'https://github.com/Contzokas' },
  { name: 'instagram', value: '@con.tzokas', href: 'https://www.instagram.com/con.tzokas/' },
  { name: 'facebook', value: 'konnos.tzokas', href: 'https://www.facebook.com/konnos.tzokas/' },
];

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="max-w-6xl mx-auto px-5 pt-32">
        <PageHeader command="cat ~/.contacts" title="Contact" comment="reach out through any of these" />

        <div className="grid md:grid-cols-12 gap-10">
          <ul className="md:col-span-7 min-w-0 border-t border-line">
            {contactMethods.map(({ name, value, href, note }, i) => {
              const external = !href.startsWith('mailto:');
              return (
                <li key={name} className="boot" style={{ animationDelay: `${i * 60}ms` }}>
                  <a
                    href={href}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group flex items-baseline gap-4 py-5 border-b border-line transition-colors hover:bg-accent/5"
                  >
                    <span className="w-24 shrink-0 text-sm text-muted group-hover:text-accent transition-colors">{name}</span>
                    <span className="flex-1 min-w-0 truncate text-lg md:text-xl">{value}</span>
                    {note && <span className="hidden sm:inline text-xs text-amber">{note}</span>}
                    <span className="text-muted group-hover:text-accent group-hover:translate-x-1 transition" aria-hidden="true">
                      {external ? '↗' : '→'}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <aside className="md:col-span-5 term self-start">
            <div className="term-bar">
              <span className="term-dot" /><span className="term-dot" /><span className="term-dot" />
              <span className="ml-auto">README.md</span>
            </div>
            <div className="p-6 text-sm leading-relaxed">
              <p className="font-display text-4xl uppercase mb-4 text-accent">Let&apos;s collaborate</p>
              <p className="text-muted">
                Always interested in new projects and opportunities. Whether you have a question
                or just want to say hi, I&apos;ll get back to you.
              </p>
              <a href="mailto:contzokas@proton.me" className="cmd-btn cmd-btn-primary mt-6">mail -s &quot;hello&quot; →</a>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
