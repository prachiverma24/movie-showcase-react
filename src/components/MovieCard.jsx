import { useDispatch } from "react-redux";
import { setSelectedMovie } from "../reducers/selectedMovieReducer";

export default function MovieCard({ movie }) {
  const dispatch = useDispatch();

  return (
    <article
      className="movie-card"
      onClick={() => dispatch(setSelectedMovie(movie.id))}
    >
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie.title}
      />

      {/* ADD THIS PART */}
      <h3>{movie.title}</h3>
      <p>
        {movie.overview
          ? movie.overview.slice(0, 120) + "..."
          : "No description available"}
      </p>
    </article>
  );
}
