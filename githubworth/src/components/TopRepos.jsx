import "./TopRepos.css";

export default function TopRepos({ repos, username }) {
  if (!repos?.length) return null;

  return (
    <div className="toprepos">
      <h3 className="toprepos__title">Top Repositories</h3>
      <div className="toprepos__list">
        {repos.map((repo) => (
          <a
            key={repo.id}
            className="toprepos__card"
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
          >
            <div className="toprepos__card-top">
              <span className="toprepos__name">{repo.name}</span>
              {repo.language && (
                <span className="toprepos__lang">{repo.language}</span>
              )}
            </div>
            {repo.description && (
              <p className="toprepos__desc">{repo.description}</p>
            )}
            <div className="toprepos__stats">
              <span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                {repo.stargazers_count}
              </span>
              <span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 2v6l2 2-2 2v6l6-3 6 3v-6l-2-2 2-2V2l-6 3-6-3zm6 12.5l-4 2v-4l4-2 4 2v4l-4-2zm-4-7l4-2 4 2-4 2-4-2z"/>
                </svg>
                {repo.forks_count}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
