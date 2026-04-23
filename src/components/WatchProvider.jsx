import { useEffect, useState } from "react";
import axios from "axios";
import { API_KEY, BASE_URL } from "../utils/api";

export default function WatchProvider({ movieId }) {
  const [providers, setProviders] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProvider = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/movie/${movieId}/watch/providers?api_key=${API_KEY}&language=en-US`,
        );

        setProviders(response.data);
      } catch (error) {
        setError("Hubo un error al obtener el tráiler");
      } finally {
        setLoading(false);
      }
    };

    fetchProvider();
  }, [movieId]);

  if (loading) return <p>Cargando tráiler...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      {providers && (
        <div>
          <h1>providers</h1>
          <ul>
            {providers?.results?.US?.flatrate?.map((provider) => (
              <li key={provider.provider_id}>
                <img
                  src={`https://www.themoviedb.org/t/p/original${provider.logo_path}`}
                  alt={provider.provider_name}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
