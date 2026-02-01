import { useState } from "react";
import { movies } from "./data/movies";

import Header from "./components/Header.js";
import Explore from "./components/Explore.js";
import NewRelease from "./components/NewRelease.js";

import "./App.css";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const handleSelect = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="container">
      <Header />
      <Explore movie={selectedMovie} />
      <NewRelease movies={movies} onSelect={handleSelect} />
    </div>
  );
}
export default App;
