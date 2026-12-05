const NoResults = () => {
  return (
    <div className="no__results">
      <div className="reel__stage">
        <div className="reel__strip"></div>
        <div className="reel__roller">
          <div className="reel__shadow"></div>
          <img src="/film-reel.svg" alt="Film reel rolling" className="reel__img" />
        </div>
      </div>
      <p className="no__results--text">
        Sorry, we can't find what you're looking for. Please try another title!
      </p>
    </div>
  );
};

export default NoResults;