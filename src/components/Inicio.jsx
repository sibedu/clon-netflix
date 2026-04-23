import Carrusel from "./carrusel";
import MoviesContainer from "./MoviesContainer";
import Banner from "./Banner";
import { API_KEY, BASE_URL } from "../utils/api";
import Footer from "./Footer";
import ListCarrusel from "./ListCarrusel";
import useUserListStore from "../context/FavoriteMoviesContext";

export default function Inicio() {
  const { list } = useUserListStore();
  return (
    <div className="flex flex-col space-y-10 bg-">
      <Banner />
      <MoviesContainer />

      <Carrusel
        title="upcoming"
        apiUrl={`${BASE_URL}/movie/upcoming?api_key=${API_KEY}`}
      />
      <Carrusel
        title="top rated series"
        apiUrl={`${BASE_URL}/tv/top_rated?page=1&api_key=${API_KEY}`}
      />
      <Carrusel
        title="popular movies"
        apiUrl={`${BASE_URL}/movie/popular?page=1&api_key=${API_KEY}`}
      />
      <Carrusel
        title="top rated movies"
        apiUrl={`${BASE_URL}/movie/top_rated?language=en-US&api_key=${API_KEY}`}
      />
      <ListCarrusel title="Mi lista" movies={list} />
      <Footer />
    </div>
  );
}
