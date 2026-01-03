/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { clearSelectedMovie } from "../reducers/selectedMovieReducer";

const API_KEY = "e366d974f73ae203397850eadc7bce1f";

export default function MovieDetails({ movieId }) {
  const dispatch = useDispatch();
  const [details, setDetails] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
  let mounted = true;
  // start a fresh load for this movieId
  setDetails(null);
  setError(null);

    Promise.all([
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`),
    ])
      .then(([detailsRes, creditsRes, videosRes]) => {
        if (!mounted) return;
        setDetails(detailsRes.data);
        setCast((creditsRes.data.cast || []).slice(0, 6));
        const trailerVideo = (videosRes.data.results || []).find(
          (v) => v.type === "Trailer" && (v.site === "YouTube" || !v.site)
        );
        setTrailer(trailerVideo || null);
      })
      .catch((err) => {
        console.error("Details fetch error:", err);
        if (mounted) setError("Failed to load movie details.");
      });

    return () => {
      mounted = false;
    };
  }, [movieId]);

  if (!details && !error) return <div className="modal"><div className="modal__loading">Loading...</div></div>;
  if (error) return <div className="modal"><div className="modal__error">{error}</div><button onClick={() => dispatch(clearSelectedMovie())}>Close</button></div>;

  const releaseYear = details.release_date ? details.release_date.slice(0, 4) : "N/A";

  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal__backdrop" style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${details.backdrop_path})` }} />

      <div className="modal__content">
        <button className="modal__close" onClick={() => dispatch(clearSelectedMovie())} aria-label="Close details">✕</button>

        <div className="modal__body">
          <div className="modal__left">
            <img
              className="modal__poster"
              src={
                details.poster_path
                  ? `https://image.tmdb.org/t/p/w342${details.poster_path}`
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={details.title}
            />
          </div>

          <div className="modal__right">
            <h2 className="modal__title">{details.title} <span className="modal__year">({releaseYear})</span></h2>
            <div className="modal__meta">
              <span className="modal__rating">⭐ {details.vote_average}</span>
              <span className="modal__runtime">{details.runtime ? `${details.runtime}m` : ""}</span>
              <span className="modal__genres">{details.genres?.map((g) => g.name).join(", ")}</span>
            </div>

            <div className="modal__overview">
              <h3>Overview</h3>
              <p>{details.overview}</p>
            </div>

            {trailer && (
              <div className="modal__trailer">
                <h4>Trailer</h4>
                <div className="modal__video">
                  <iframe
                    title="Trailer"
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            <div className="modal__cast">
              <h4>Cast</h4>
              <ul>
                {cast.map((c) => (
                  <li key={c.id} className="cast-item">
                    <img
                      src={
                        c.profile_path
                          ? `https://image.tmdb.org/t/p/w185${c.profile_path}`
                          : "https://via.placeholder.com/92x138?text=No+Image"
                      }
                      alt={c.name}
                    />
                    <div>
                      <strong>{c.name}</strong>
                      <div className="cast-role">{c.character}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
