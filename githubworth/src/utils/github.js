const BASE = "https://api.github.com";

// Worth multipliers
export const RATES = {
  stars:     { label: "Stars Received",  emoji: "⭐", rate: 2.50 },
  forks:     { label: "Forks Received",  emoji: "🍴", rate: 5.00 },
  followers: { label: "Followers",        emoji: "👥", rate: 3.00 },
  repos:     { label: "Public Repos",     emoji: "📦", rate: 1.50 },
  watching:  { label: "Watchers",         emoji: "👁️",  rate: 1.00 },
  gists:     { label: "Public Gists",     emoji: "📝", rate: 0.75 },
};

export async function fetchGitHubData(username) {
  const headers = { Accept: "application/vnd.github+json" };

  // Fetch user profile
  const userRes = await fetch(`${BASE}/users/${username}`, { headers });
  if (!userRes.ok) {
    if (userRes.status === 404) throw new Error("User not found. Check the username and try again.");
    if (userRes.status === 403) throw new Error("GitHub API rate limit hit. Wait a minute and try again.");
    throw new Error("Failed to fetch GitHub data.");
  }
  const user = await userRes.json();

  // Fetch all repos (up to 100)
  const reposRes = await fetch(
    `${BASE}/users/${username}/repos?per_page=100&sort=updated`,
    { headers }
  );
  const repos = reposRes.ok ? await reposRes.json() : [];

  // Aggregate repo stats
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

  // Top repos for display
  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);

  // Calculate account age in years
  const createdAt = new Date(user.created_at);
  const ageYears = ((Date.now() - createdAt) / (1000 * 60 * 60 * 24 * 365)).toFixed(1);

  const stats = {
    stars:     totalStars,
    forks:     totalForks,
    followers: user.followers || 0,
    repos:     user.public_repos || 0,
    watching:  user.public_gists || 0,
    gists:     user.public_gists || 0,
  };

  const breakdown = Object.entries(RATES).map(([key, meta]) => ({
    key,
    ...meta,
    count: stats[key],
    value: +(stats[key] * meta.rate).toFixed(2),
  }));

  const totalWorth = breakdown.reduce((sum, b) => sum + b.value, 0);

  return {
    user: {
      login:      user.login,
      name:       user.name || user.login,
      avatar:     user.avatar_url,
      bio:        user.bio,
      location:   user.location,
      company:    user.company,
      blog:       user.blog,
      hireable:   user.hireable,
      createdAt,
      ageYears,
      following:  user.following,
      twitterUsername: user.twitter_username,
    },
    stats,
    breakdown,
    totalWorth,
    topRepos,
  };
}
