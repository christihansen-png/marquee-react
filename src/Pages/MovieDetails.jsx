import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);
      const { data } = await axios.get(
        `https://www.omdbapi.com/?i=${id}&plot=full&apikey=3448809e`,
      );
      setMovie(data);
      setLoading(false);
    }
    fetchMovie();
  }, [id]);

  useEffect(() => {
  if (!loading) {
    document.querySelector(".details").scrollIntoView({ behavior: "smooth" });
  }
}, [loading]);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <section className="details">
        <button className="details__back" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="details__container">
          <img
            className="details__poster"
            src={movie.Poster !== "N/A" ? movie.Poster : "/no-poster.svg"}
            alt={`Poster for ${movie.Title}`}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/no-poster.svg";
            }}
          />
          <div className="details__info">
            <h2 className="details__title">{movie.Title}</h2>
            <p className="details__meta">
              {movie.Year} • {movie.Rated} • {movie.Runtime}
            </p>
            <p className="details__genre">{movie.Genre}</p>
            <p className="details__rating">⭐ {movie.imdbRating}/10</p>
            <p className="details__plot">{movie.Plot}</p>
            <p>
              <strong>Director:</strong> {movie.Director}
            </p>
            <p>
              <strong>Starring:</strong> {movie.Actors}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default MovieDetails;
