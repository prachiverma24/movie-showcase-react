import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import Header from "./components/Header";
import Carousel from "./components/Carousel";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import { initializeMovies } from "./reducers/movieReducer";

const API_KEY = "e366d974f73ae203397850eadc7bce1f";

export default function App() {
  const dispatch = useDispatch();
  const movies = useSelector((state) => state.movies);
  const selectedMovie = useSelector((state) => state.selectedMovie);

 useEffect(() => {
  axios
    .get(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
    .then((res) => {
      console.log("API RESPONSE:", res.data);
      console.log("MOVIES ARRAY:", res.data.results);
      dispatch(initializeMovies(res.data.results));
    })
    .catch((err) => console.error("API ERROR:", err));
}, [dispatch]);

  if (selectedMovie) {
    return (
      <div>
        <Header />
        <MovieDetails movieId={selectedMovie} />
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="app-container">
        <Carousel items={movies.slice(0, 8)} />

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </main>
    </div>
  );
}
