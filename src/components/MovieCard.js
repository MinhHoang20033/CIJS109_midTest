const MovieCard = ({ movie, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <img src={movie.image} alt="" />

      <div className="card-info">
        <p>Episode {movie.episode}</p>
        <h4>{movie.movieName}</h4>
      </div>
    </div>
  );
};

export default MovieCard;
