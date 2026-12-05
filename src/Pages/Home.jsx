import { useOutletContext } from "react-router-dom";
import MovieCard from "../Components/MovieCard";
import { useState } from "react";
import NoResults from "../Components/NoResults";

const Home = () => {
  const { movies, loading } = useOutletContext();

  const [sortBy, setSortBy] = useState("");
  const sortedMovies = [...movies];

  if (sortBy === "az") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortBy === "za") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortBy === "newest") {
    sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  } else if (sortBy === "oldest") {
    sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
  }
  

  return (
    <>
      <h2 className="card__section--title">
        Find the movies to fit your mood.
      </h2>
      <select
        id="sort__select"
        className="sort__select"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="">Sort by</option>
        <option value="az">A to Z</option>
        <option value="za">Z to A</option>
        <option value="newest">Newest to oldest</option>
        <option value="oldest">Oldest to newest</option>
      </select>
      <section className="card__section--container">
        <ul className="movie__cards">
          {loading ? (
            new Array(8).fill(0).map((_, index) => (
              <li className="movie__card skeleton__card" key={index}>
                <div className="skeleton skeleton__poster"></div>
                <div className="skeleton skeleton__title"></div>
                <div className="skeleton skeleton__year"></div>
              </li>
            ))
          ) : sortedMovies.length === 0 ? (
            <NoResults />
          ) : (
            sortedMovies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))
          )}
        </ul>
      </section>
    </>
  );
};

export default Home;
