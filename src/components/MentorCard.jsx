
function MentorCard({ mentor, isFavorite, onFavorite, onBook }) {
  return (
    <article className="mentor-card">
      <button
        className="favorite-button"
        onClick={() => onFavorite(mentor.id)}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <div className="mentor-emoji">{mentor.emoji}</div>

      <h3>{mentor.name}</h3>
      <p className="mentor-profession">{mentor.profession}</p>

      <p>{mentor.description}</p>

      <div className="mentor-info">
        <span>⭐ {mentor.rating}</span>
        <span>🕒 {mentor.experience}</span>
      </div>

      <div className="mentor-bottom">
        <strong>${mentor.price}/hour</strong>

        <button onClick={() => onBook(mentor)}>
          Book session
        </button>
      </div>
    </article>
  );
}

export default MentorCard;
