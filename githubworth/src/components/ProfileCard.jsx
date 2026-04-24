import "./ProfileCard.css";

export default function ProfileCard({ user }) {
  return (
    <div className="profile">
      <div className="profile__avatar-wrap">
        <img className="profile__avatar" src={user.avatar} alt={user.name} />
        {user.hireable && <span className="profile__hire-badge">Open to Hire</span>}
      </div>
      <div className="profile__info">
        <h2 className="profile__name">{user.name}</h2>
        <a
          className="profile__login"
          href={`https://github.com/${user.login}`}
          target="_blank"
          rel="noreferrer"
        >
          @{user.login}
        </a>
        {user.bio && <p className="profile__bio">{user.bio}</p>}
        <div className="profile__meta">
          {user.location && (
            <span className="profile__meta-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              {user.location}
            </span>
          )}
          {user.company && (
            <span className="profile__meta-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>
              {user.company}
            </span>
          )}
          <span className="profile__meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/></svg>
            {user.ageYears} yrs on GitHub
          </span>
        </div>
      </div>
    </div>
  );
}
