
function Navbar({ darkMode, setDarkMode, showFavorites, setShowFavorites }) {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        Skill<span>Match</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#mentors">Mentors</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <button onClick={() => setShowFavorites(!showFavorites)}>
          {showFavorites ? "All mentors" : "❤️ Favorites"}
        </button>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
