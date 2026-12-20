import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import { getRepos } from "../lib/github";

const langColors = {
  Python: '#3572A5',
  JavaScript: '#F7DF1E',
  Java: '#B07219',
  'C++': '#F34B7D',
  C: '#8A8A8A',
  PHP: '#4F5D95',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Shell: '#89E051',
  Dart: '#00B4AB',
  Rust: '#DEA584',
  Go: '#00ADD8',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Lua: '#5050C0',
  Ruby: '#B0302E',
  Jupyter: '#DA5B0B',
};

const formatDate = (iso) => new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });

export default async function ProjectsPage() {
  const { repos, error } = await getRepos();

  return (
    <>
      <Navigation />
      <main className="max-w-6xl mx-auto px-5 pt-32">
        <PageHeader command="ls ~/projects --sort=stars" title="Projects" comment="open-source work & side projects, live from github">
          {!error && <span className="text-xs text-muted">{repos.length} {repos.length === 1 ? 'repo' : 'repos'}</span>}
        </PageHeader>

        {error ? (
          <div className="term max-w-2xl p-6">
            <p className="text-danger text-sm mb-2">error: failed to load projects</p>
            <p className="text-sm text-muted mb-6">{error}</p>
            <a
              href="https://github.com/Contzokas?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="cmd-btn cmd-btn-primary"
            >
              view on github ↗
            </a>
          </div>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, index) => (
              <li key={repo.id} className="boot" style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel group flex flex-col h-full p-5"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h2 className="font-bold truncate">
                      <span className="text-muted">./</span>
                      <span className="group-hover:text-accent transition-colors">{repo.name}</span>
                    </h2>
                    <span className="text-muted group-hover:text-accent transition-colors" aria-hidden="true">↗</span>
                  </div>

                  <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-6">
                    {repo.readmeDescription || repo.description || 'No description available'}
                  </p>

                  <div className="mt-auto pt-4 border-t border-line border-dashed flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ background: langColors[repo.language] || 'var(--accent)' }} />
                        {repo.language.toLowerCase()}
                      </span>
                    )}
                    {repo.stargazers_count > 0 && <span className="text-amber">★ {repo.stargazers_count}</span>}
                    {repo.forks_count > 0 && <span>⑂ {repo.forks_count}</span>}
                    <span className="ml-auto">{formatDate(repo.updated_at)}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
