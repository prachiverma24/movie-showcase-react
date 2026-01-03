export default function Header({ title = "Movie Showcase" }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <h1 className="site-title">{title}</h1>
        <nav className="site-nav">
          <a href="#" aria-label="Home navigation">Home</a>
          <a href="#" aria-label="Movies navigation">Movies</a>
        </nav>
      </div>
    </header>
  );
}

