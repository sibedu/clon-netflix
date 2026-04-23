import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SimilarMovies from "./similar";
import { API_KEY, BASE_URL } from "../utils/api";
import MovieTrailer from "./Trailer";
import WatchProvider from "./WatchProvider";

function MovieInfo() {
  const { movieId } = useParams();
  const [movieDetails, setMovieDetails] = useState(null);
  const [genre, setGenre] = useState({});

  useEffect(() => {
    fetch(`${BASE_URL}/search/multi?query=${movieId}&api_key=${API_KEY}`)
      .then((res) => res.json())
      .then(setMovieDetails);
  }, [movieId]);

  useEffect(() => {
    fetch(`${BASE_URL}/genre/movie/list?language=en&api_key=${API_KEY}`)
      .then((res) => res.json())
      .then(setGenre);
  }, []);

  if (!movieDetails) return null;

  const vote = Math.floor(movieDetails.results[0].vote_average * 10);
  const borderColor =
    vote < 50
      ? "border-red-500"
      : vote <= 75
        ? "border-yellow-400"
        : "border-green-500";

  const movie = movieDetails.results[0];

  return (
    <main className=" bg-blue-600 text-white">
      {/* INFO */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8">
        {/* POSTER */}
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          className="w-full max-w-[300px] rounded-2xl mx-auto md:mx-0"
          alt={movie.title || movie.name}
        />

        {/* DETAILS */}
        <div className="flex flex-col gap-6">
          {/* TITLE */}
          <h1 className="text-4xl font-greek text-movieRed">
            {movie.title || movie.name}
            <span className="text-lg opacity-50 ml-2">
              (
              {movie.first_air_date?.split("-")[0] ||
                movie.release_date?.split("-")[0]}
              )
            </span>
          </h1>

          {/* GENRES */}
          <div className="flex flex-wrap gap-3 text-sm opacity-70">
            {movie.genre_ids?.map((id) => {
              const genero = genre.genres?.find((g) => g.id === id);
              return (
                genero && (
                  <span
                    key={id}
                    className="px-3 py-1 rounded-full border border-white/20"
                  >
                    {genero.name}
                  </span>
                )
              );
            })}
          </div>

          {/* OVERVIEW */}
          <p className="max-w-3xl leading-relaxed text-white/90">
            {movie.overview}
          </p>

          {/* RATE + ACTIONS */}
          <div className="flex flex-wrap items-center gap-6">
            <div
              className={`w-16 h-16 rounded-full border-4 ${borderColor}
          flex items-center justify-center text-xl font-bold`}
            >
              {vote}%
            </div>

            <MovieTrailer movieId={movie.id} />
            <WatchProvider movieId={movie.id} />
          </div>
        </div>
      </section>

      {/* SIMILAR */}
      <section className="mt-20">
        <h2 className="max-w-7xl mx-auto px-4 text-xl font-greek text-movieRed mb-4">
          Similar titles
        </h2>
        <SimilarMovies movieId={movie} />
      </section>
    </main>
  );
}

export default MovieInfo;
