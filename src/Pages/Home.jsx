import { useOutletContext } from "react-router-dom";
import MovieCard from "../Components/MovieCard";

const Home = () => {
  const { movies, loading } = useOutletContext();

  return (
    <>
      <section className="card__section--container">
        <ul className="movie__cards">
          {loading ? (
            <p>Loading...</p>
          ) : (
            movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))
          )}
        </ul>
      </section>
    </>
  );
};

export default Home;
