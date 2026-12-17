
function Hero({ search, setSearch }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">YOUR LEARNING JOURNEY STARTS HERE</p>

        <h1>
          Find Your Perfect
          <span> Mentor</span>
        </h1>

        <p className="hero-description">
          Learn new skills, develop your talent and reach your goals
          with experienced mentors.
        </p>

        <input
          type="text"
          placeholder="Search for a mentor or skill..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <a href="#mentors" className="hero-button">
          Explore Mentors →
        </a>
      </div>

      <div className="hero-emoji">🚀</div>
    </section>
  );
}

export default Hero;
