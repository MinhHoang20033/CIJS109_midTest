import MovieCard from "./MovieCard";

const NewRelease = ({ movies, onSelect }) => {
  return (
    <div className="new">
      <h2>New Release</h2>

      <div className="list">
        {movies.map((m) => (
          <MovieCard
            key={m.id}
            movie={m}
            onClick={() => onSelect(m)}
          />
        ))}
      </div>
    </div>
  );
};

export default NewRelease;
