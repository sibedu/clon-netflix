import { useEffect, useState } from "react";
import { Routes, BrowserRouter, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Search from "./components/Search";
import Inicio from "./components/Inicio";
import MovieInfo from "./components/MovieInfo";
import Loader from "./components/Loader";
import MovieContent from "./components/MovieContent";

function App() {
  const [loading, setLoading] = useState(true); // Estado para manejar la carga

  useEffect(() => {
    // Simulamos la carga de datos
    const timer = setTimeout(() => {
      setLoading(false); // Cambia a false después de 2 segundos
    }, 2000); // Cambia el tiempo según lo que necesites

    return () => clearTimeout(timer); // Limpiar el timer al desmontar el componente
  }, []);

  if (loading) {
    return <Loader />; // Muestra el loader mientras se carga
  }

  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="search" element={<Search />} />
          <Route path="/details/:movieId" element={<MovieInfo />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
