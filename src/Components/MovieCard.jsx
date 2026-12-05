import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <li className="movie__card">
      <Link to={`/movie/${movie.imdbID}`}>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-poster.svg"}
          alt={`Poster for ${movie.Title}`}
          className="card__poster"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/no-poster.svg";
          }}
        />
      </Link>
      <h3 className="card__title">{movie.Title}</h3>
      <p className="card__year">{movie.Year}</p>
      <Link to={`/movie/${movie.imdbID}`} className="card__link">
        View Details
      </Link>
    </li>
  );
};

export default MovieCard;
