import React, { useRef } from "react";
// import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500"; // Ajusta según tu API

const ListCarrusel = ({ title, movies }) => {
  const rowRef = useRef(null);

  const slide = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="group relative mb-8 px-4 md:px-12">
      {/* Título de la fila */}
      <h2 className="mb-4 text-lg font-semibold text-white transition duration-200 hover:text-[#e5e5e5] md:text-2xl">
        {title}
      </h2>

      <div className="relative">
        {/* Flecha Izquierda */}
        <button
          className="absolute bottom-0 left-0 top-0 z-40 m-auto h-full w-12 cursor-pointer items-center justify-center bg-black/50 opacity-0 transition hover:scale-125 group-hover:opacity-100 hidden md:flex"
          onClick={() => slide("left")}
        >
          {/* <ChevronLeftIcon className="h-8 w-8 text-white" /> */}
        </button>

        {/* Contenedor de Películas */}
        <div
          ref={rowRef}
          className="flex items-center space-x-2 overflow-x-scroll scrollbar-hide md:space-x-4"
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="relative min-w-[160px] cursor-pointer transition duration-200 ease-out md:min-w-[240px] md:hover:scale-105"
            >
              <img
                src={`${IMAGE_BASE}${movie.backdrop_path || movie.poster_path}`}
                alt={movie.title}
                className="rounded-sm object-cover md:rounded"
              />

              {/* Overlay elegante */}
              <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-300 hover:opacity-100 flex items-end p-2">
                <p className="text-white text-xs font-bold truncate">
                  {movie.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Flecha Derecha */}
        <button
          className="absolute bottom-0 right-0 top-0 z-40 m-auto h-full w-12 cursor-pointer items-center justify-center bg-black/50 opacity-0 transition hover:scale-125 group-hover:opacity-100 hidden md:flex"
          onClick={() => slide("right")}
        >
          {/* <ChevronRightIcon className="h-8 w-8 text-white" /> */}
        </button>
      </div>
    </div>
  );
};

export default ListCarrusel;
