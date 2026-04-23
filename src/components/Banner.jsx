import { useState, useEffect } from "react";
import "../styles/header.css";
import { API_KEY, BASE_URL } from "../utils/api";

export default function Banner() {
  const [movieImage, setMovieImage] = useState(null);

  useEffect(() => {
    fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovieImage(data));
  }, []);

  return (
    <div className="header-container">
      {movieImage && (
        <>
          <img
            className="header-image"
            src={`https://image.tmdb.org/t/p/w1280${movieImage.results[3].backdrop_path}`}
          />
          <h1 className="header-title font-greek">
            {" "}
            {movieImage.results[0].title}
          </h1>
        </>
      )}
    </div>
  );
}
