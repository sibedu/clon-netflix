import React, { useEffect, useState } from "react";
import Movies from "./movies";
import { API_KEY, BASE_URL } from "../utils/api";

function MoviesContainer() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, []);

  return <div className="flex">{movie && <Movies movie={movie} />}</div>;
}

export default MoviesContainer;
