import { useState, useRef } from "react";
import useFetch from "../hooks/fetch";
import { useNavigate } from "react-router-dom";
import MovieContent from "./MovieContent";

function Carrusel({ apiUrl, title }) {
  const { data: carrusel } = useFetch(apiUrl);
  const navigate = useNavigate();

  const [hoveredMovie, setHoveredMovie] = useState(null);
  const [position, setPosition] = useState(null);

  const hoverTimeout = useRef(null);

  const handleMouseEnter = (movie, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    console.log(movie);

    // Cancela cualquier hover pendiente
    clearTimeout(hoverTimeout.current);

    hoverTimeout.current = setTimeout(() => {
      setHoveredMovie(movie);
      setPosition({
        top: rect.top - 80,
        left: rect.left + rect.width / 2,
      });
    }, 800); // ⏱️ 2 segundos
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout.current);
  };

  const handleClose = () => {
    clearTimeout(hoverTimeout.current);
    setHoveredMovie(null);
    setPosition(null);
  };

  return (
    <>
      {/* Título */}
      <h2 className="px-2 pl-7.5 text-white text-lg font-semibold mb-2">
        {title}
      </h2>

      {/* Carrusel */}
      <div className="w-full flex justify-center">
        <div
          className="
            w-[95%] mx-auto
            flex gap-4
            overflow-x-scroll overflow-y-hidden
            py-6
            carrusel-box
           relative
          "
        >
          {carrusel?.results?.slice(0, 25).map((movie) => (
            <div
              key={movie.id}
              className="flex-shrink-0"
              onMouseEnter={(e) => handleMouseEnter(movie, e)}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt={movie.title || movie.name}
                onClick={() => navigate(`/details/${movie.id}`)}
                className="
                  w-[150px] h-[225px]
                  object-cover rounded-md
                  cursor-pointer
                  transition-transform duration-300
                  hover:scale-105
                "
              />
            </div>
          ))}
        </div>
      </div>

      {/* Overlay flotante */}
      {hoveredMovie && position && (
        <div
          className="fixed z-[9999]"
          style={{
            top: position.top,
            left: position.left,
            transform: "translateX(-50%)",
          }}
          onMouseLeave={handleClose}
          // onClick={() => navigate(`/details/${hoveredMovie.id}`)}
        >
          <MovieContent movie={hoveredMovie} />
        </div>
      )}
    </>
  );
}

export default Carrusel;
