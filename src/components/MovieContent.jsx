import React, { useEffect, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { GrLike } from "react-icons/gr";
import { IoMdAdd } from "react-icons/io";
import { API_KEY, BASE_URL } from "../utils/api";
import useUserListStore from "../context/FavoriteMoviesContext";

export default function MovieContent({ movie }) {
  const [movieDetails, setMovieDetails] = useState(null);

  const { list, addList, removeList } = useUserListStore();

  const handleAddList = () => {
    const id = movieDetails.id;
    const existe = list.find((m) => m.id == id);
    if (existe) {
      removeList(id);
      return;
    }
    addList(movieDetails);
  };

  useEffect(() => {
    if (!movie?.id) return;

    fetch(`${BASE_URL}/movie/${movie.id}?language=en&api_key=${API_KEY}`)
      .then((res) => res.json())
      .then(setMovieDetails)
      .catch(console.error);
  }, [movie.id]);

  if (!movieDetails) return null;

  return (
    <div className="group bg-neutral-900 rounded-2xl overflow-hidden w-80 h-[360px] flex flex-col border border-neutral-700 text-white shadow-lg hover:scale-[1.02] transition duration-300">
      {/* Imagen */}
      <div className="relative h-5/12">
        <img
          className="w-full h-full object-cover"
          src={`https://image.tmdb.org/t/p/w780/${movie.backdrop_path}`}
          alt={movie.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      {/* Contenido */}
      <div className="flex flex-col px-5 py-4 gap-3">
        {/* Acciones */}
        <div className="flex items-center gap-2">
          <button className="bg-white rounded-full p-2 text-black hover:scale-110 transition">
            <FaPlay size={14} />
          </button>

          <button
            onClick={() => handleAddList()}
            className="rounded-full p-2 border border-gray-500 hover:border-white hover:scale-110 transition"
          >
            <IoMdAdd size={16} />
          </button>

          <button className="rounded-full p-2 border border-gray-500 hover:border-white hover:scale-110 transition">
            <GrLike size={14} />
          </button>
        </div>

        {/* Info */}
        <div className="flex items-center gap-3 text-xs text-gray-300">
          <span className="border border-gray-400 px-1 rounded">13+</span>
          <span>{movieDetails.runtime} min</span>
          <span className="border border-gray-400 px-1 rounded">HD</span>
        </div>

        {/* Géneros */}
        <div className="flex flex-wrap gap-3 text-sm opacity-70">
          {movieDetails.genres.map((genre) => (
            <span
              key={genre.id}
              className="px-3 py-1 rounded-full border border-white/20"
            >
              {genre.name}
            </span>
          ))}
        </div>

        {/* Ranking */}
        <div className="text-sm text-red-500 font-semibold">
          {Number(movie.vote_average) >= 8 ? "❤️ Mejores calificados" : ""}
        </div>
      </div>
    </div>
  );
}
