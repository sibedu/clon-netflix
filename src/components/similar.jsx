import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_KEY, BASE_URL } from "../utils/api";

export default function SimilarMovies({ movieId }) {
  const [similarMovie, setSimilarMovie] = useState(null);
  const [similarSerie, setSimilarSerie] = useState(null);

  const navigate = useNavigate();

  const handleImageClick = (id) => {
    navigate(`/details/${id}`);
  };

  useEffect(() => {
    fetch(`${BASE_URL}/movie/${movieId.id}/recommendations?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then(setSimilarMovie);
  }, []);

  useEffect(() => {
    fetch(`${BASE_URL}/tv/${movieId.id}/recommendations?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then(setSimilarSerie);
  }, []);

  return (
    <div
      className="
        w-[600px]
        h-[140px]
        flex
        items-center
        gap-[5px]
        overflow-x-auto
        p-[5px]
        mb-[10px]
        scrollbar-movie
      "
    >
      {movieId.media_type === "movie" &&
        similarMovie?.results
          ?.slice(0, 10)
          .map((item) => (
            <img
              key={item.id}
              src={`https://image.tmdb.org/t/p/w185${item.poster_path}`}
              onClick={() => handleImageClick(item.title)}
              className="w-[92px] h-[120px] rounded-[20px] cursor-pointer hover:scale-105 transition"
              alt={item.title}
            />
          ))}

      {movieId.media_type === "tv" &&
        similarSerie?.results
          ?.slice(0, 10)
          .map((item) => (
            <img
              key={item.id}
              src={`https://image.tmdb.org/t/p/w185${item.poster_path}`}
              onClick={() => handleImageClick(item.name)}
              className="w-[92px] h-[120px] rounded-[20px] cursor-pointer hover:scale-105 transition"
              alt={item.name}
            />
          ))}
    </div>
  );
}
