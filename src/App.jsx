import Reveal from "./components/Reveal";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MentorCard from "./components/MentorCard";
import mentors from "./data/mentors";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("skillmatch-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "skillmatch-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const categories = [
    "All",
    "Programming",
    "Design",
    "Languages",
    "Mathematics"
  ];

  const filteredMentors = mentors.filter((mentor) => {
    const matchesSearch =
      mentor.name.toLowerCase().includes(search.toLowerCase()) ||
      mentor.profession.toLowerCase().includes(search.toLowerCase()) ||
      mentor.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || mentor.category === category;

    const matchesFavorites =
      !showFavorites || favorites.includes(mentor.id);

    return matchesSearch && matchesCategory && matchesFavorites;
  });

  function handleFavorite(id) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />

      <main>
        <Hero search={search} setSearch={setSearch} />
        {/* WHY SKILLMATCH */}

<Reveal>
  <section className="why-section">
  <div className="section-heading">
    <p className="section-label">OUR ADVANTAGES</p>
    <h2>Why Choose SkillMatch?</h2>
    <p>Everything you need to grow and succeed.</p>
  </div>

  <div className="why-grid">
    <div className="why-card">
      <div className="why-icon">🎯</div>
      <h3>Personalized Mentors</h3>
      <p>Find the perfect mentor for your personal goals.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">⚡</div>
      <h3>Fast Learning</h3>
      <p>Learn new skills faster with expert guidance.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">💻</div>
      <h3>Online Learning</h3>
      <p>Study from anywhere at your own convenience.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">🌟</div>
      <h3>Skill Development</h3>
      <p>Improve your abilities and reach new goals.</p>
    </div>
  </div>
</section>
  </Reveal>{/* STATISTICS */}

<Reveal>
  <section className="stats-section">
  <div className="stat-card">
    <h2>500+</h2>
    <p>Довольных учеников</p>
  </div>

  <div className="stat-card">
    <h2>30+</h2>
    <p>Профессиональных менторов</p>
  </div>

  <div className="stat-card">
    <h2>1000+</h2>
    <p>Проведённых занятий</p>
  </div>
</section>
</Reveal>

        <Reveal>
  <section className="mentors-section" id="mentors">
          <div className="section-heading">
            <p className="section-label">MEET OUR EXPERTS</p>
            <h2>Find Your Mentor</h2>
            <p>Choose the right expert for your learning journey.</p>
          </div>

          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mentor-grid">
            {filteredMentors.length > 0 ? (
              filteredMentors.map((mentor) => (
                <MentorCard
                  key={mentor.id}
                  mentor={mentor}
                  isFavorite={favorites.includes(mentor.id)}
                  onFavorite={handleFavorite}
                  onBook={setSelectedMentor}
                />
              ))
            ) : (
              <p className="no-results">
                No mentors found. Try another search.
              </p>
            )}
          </div>
        </section>
        </Reveal>

        
          {/* TESTIMONIALS */}

<Reveal>
  <section className="testimonials-section">
  <div className="section-heading">
    <p className="section-label">STUDENT REVIEWS</p>
    <h2>What Our Students Say</h2>
    <p>Real feedback from our learning community.</p>
  </div>

  <div className="testimonials-grid">
    <div className="testimonial-card">
      <div className="stars">★★★★★</div>
      <p>
        "SkillMatch helped me find an amazing programming mentor.
        Now I understand coding much better!"
      </p>
      <h3>Alex Johnson</h3>
      <span>Programming student</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>
      <p>
        "I improved my design skills and learned how to create
        beautiful interfaces. Highly recommended!"
      </p>
      <h3>Emma Wilson</h3>
      <span>Design student</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>
      <p>
        "The mentors are friendly and professional.
        Learning has become much more interesting!"
      </p>
      <h3>Daniel Smith</h3>
      <span>Language student</span>
    </div>
  </div>
</section>
</Reveal>
          <section className="about-section" id="about"><h2>About SkillMatch</h2>
          <p>
            SkillMatch connects students with experienced mentors.
            Learn new skills, get guidance and build your future.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 SkillMatch. Learn. Grow. Succeed.</p>
      </footer>

      {selectedMentor && (
        <div className="modal-overlay">
          <div className="booking-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedMentor(null)}
            >
              ✕
            </button>

            <h2>Book a session</h2>
            <p>
              You are booking a session with {selectedMentor.name}.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Your booking request has been submitted!");
                setSelectedMentor(null);
              }}
            >
              <input type="text" placeholder="Your name" required />
              <input type="email" placeholder="Your email" required />
              <textarea placeholder="What would you like to learn?" required />

              <button type="submit">Confirm booking</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
