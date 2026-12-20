// Server-only: imported by server components so the token never ships to the browser.
const USER = 'Contzokas';
const REVALIDATE_SECONDS = 3600;

function headers() {
  // NEXT_PUBLIC_ fallback is safe here only because this module never runs in the client.
  const token = process.env.GITHUB_TOKEN || process.env.NEXT_PUBLIC_GITHUB_TOKEN;
  return {
    Accept: 'application/vnd.github.v3+json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: headers(),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

/** @returns {Promise<{public_repos: number, followers: number, following: number} | null>} */
export async function getProfile() {
  try {
    return await gh(`/users/${USER}`);
  } catch (err) {
    console.error('getProfile failed:', err);
    return null;
  }
}

function extractDescriptionFromReadme(base64Content) {
  if (!base64Content) return null;
  const decoded = Buffer.from(base64Content, 'base64').toString('utf8');
  let content = decoded.replace(/^#\s+.+$/m, '').trim();
  content = content.replace(/<[^>]*>/g, '');
  content = content
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&[a-z]+;/g, '');
  const lines = content.split('\n').filter(line => {
    const trimmed = line.trim();
    return trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('!')
      && !trimmed.startsWith('[') && trimmed.length > 10;
  });
  let description = lines.slice(0, 3).join(' ').trim()
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`~]/g, '')
    .replace(/#{1,6}\s/g, '').replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\s+/g, ' ').trim();
  if (description.length > 250) {
    description = description.substring(0, 250);
    const lastSpace = description.lastIndexOf(' ');
    if (lastSpace > 200) description = description.substring(0, lastSpace);
    description += '...';
  }
  return description || null;
}

async function getReadmeDescription(repoName) {
  try {
    const data = await gh(`/repos/${USER}/${repoName}/readme`);
    return extractDescriptionFromReadme(data.content);
  } catch {
    return null; // repo has no README: fall back to the GitHub description
  }
}

/** @returns {Promise<{repos: object[], error: string | null}>} */
export async function getRepos() {
  try {
    const data = await gh(`/users/${USER}/repos?sort=updated&per_page=100`);
    if (!Array.isArray(data)) throw new Error('Unexpected response from GitHub API');
    const own = data
      .filter(repo => !repo.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at));
    const repos = await Promise.all(
      own.map(async repo => ({ ...repo, readmeDescription: await getReadmeDescription(repo.name) }))
    );
    return { repos, error: null };
  } catch (err) {
    console.error('getRepos failed:', err);
    return { repos: [], error: err.message || 'Failed to fetch repositories' };
  }
}
