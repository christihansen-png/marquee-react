import React, { useState, useEffect } from "react";
import axios from "axios";

const Nav = ({ setMovies, setLoading }) => {
  const [searchTerm, setSearchTerm] = useState("");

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
  }

  useEffect(() => {
    fetchMovies("avengers");
  }, []);

  return (
    <>
      <header className="banner">
        <section className="nav__container">
          <h1 className="main__title">MARQUEE</h1>
          <div className="nav__tools">
            <a href="#movie__cards" className="nav__tool">
              Family
            </a>
            <a href="#movie__cards" className="nav__tool">
              Action
            </a>
            <a href="#movie__cards" className="nav__tool">
              Horror
            </a>
            <a href="#movie__cards" className="nav__tool">
              Romance
            </a>
            <a href="#movie__cards" className="nav__tool">
              Comedy
            </a>
          </div>
        </section>
        <form className="search__form" id="search__form" onSubmit={onSearch}>
          <label htmlFor="search__input" className="search__title">
            Search Movies
          </label>
          <input
            type="text"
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
      </header>
    </>
  );
};

export default Nav;
