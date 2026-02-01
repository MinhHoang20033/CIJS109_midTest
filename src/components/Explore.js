const Explore = ({ movie }) => {
  return (
    <div className="explore">
      <h2>Explore</h2>
      <p className="sub">What are you gonna watch today?</p>

      <div className="banner">
        <img src={movie.image} alt="" />

        <div className="info">
          <h3>{movie.movieName}</h3>
          <p>{movie.description}</p>
        </div>
      </div>
    </div>
  );
};

export default Explore;
