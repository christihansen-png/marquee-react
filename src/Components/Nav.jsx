import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

const Nav = ({ setMovies, setLoading }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();

  async function fetchMovies(term) {
    setLoading(true);
    const { data } = await axios.get(
      `https://www.omdbapi.com/?s=${term}&apikey=3448809e`,
    );
    setMovies(data.Search || []);
    setLoading(false);
  }

  function onSearch(e) {
    e.preventDefault();
    fetchMovies(searchTerm);

    if (searchTerm.trim() === "") {
      return;
    }
  }

  useEffect(() => {
    fetchMovies("avengers");
  }, []);

  return (
    <>
      <header className="banner">
        <section className="nav__container">
          <h1 className="main__title">
            <Link
              to="/"
              onClick={() => {
                setSearchTerm("");
                fetchMovies("conjuring");
              }}
            >
              MARQUEE
            </Link>
          </h1>
          {location.pathname === "/" && (
            <div className="nav__tools">
              <a
                href="#movie__cards"
                className="nav__tool"
                onClick={(e) => {
                  e.preventDefault();
                  fetchMovies("family");
                }}
              >
                Family
              </a>
              <a
                href="#movie__cards"
                className="nav__tool"
                onClick={(e) => {
                  e.preventDefault();
                  fetchMovies("action");
                }}
              >
                Action
              </a>
              <a
                href="#movie__cards"
                className="nav__tool"
                onClick={(e) => {
                  e.preventDefault();
                  fetchMovies("horror");
                }}
              >
                Horror
              </a>
              <a
                href="#movie__cards"
                className="nav__tool"
                onClick={(e) => {
                  e.preventDefault();
                  fetchMovies("romance");
                }}
              >
                Romance
              </a>
              <a
                href="#movie__cards"
                className="nav__tool"
                onClick={(e) => {
                  e.preventDefault();
                  fetchMovies("comedy");
                }}
              >
                Comedy
              </a>
            </div>
          )}
        </section>
        {location.pathname === "/" && (
          <form className="search__form" id="search__form" onSubmit={onSearch}>
            <label htmlFor="search__input" className="search__title">
              Search Movies
            </label>
            <input
              type="text"
              required
              id="search__input"
              placeholder="Search by movie titles"
              className="search__input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search__btn" type="submit">
              Search
            </button>
          </form>
        )}
      </header>
    </>
  );
};

export default Nav;
