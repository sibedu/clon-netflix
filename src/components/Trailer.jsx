import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_KEY, BASE_URL } from '../utils/api';

const MovieTrailer = ({ movieId }) => {
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // const movieId = '150540'

  useEffect(() => {
    const fetchTrailer = async () => {
      try {
        // Hacer la solicitud para obtener los videos (tráiler) de la película
        const response = await axios.get(
          `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`
        );

        const trailerData = response.data.results.find((video) => video.type === 'Trailer');

        if (trailerData) {
          setTrailer(trailerData.key);
        } else {
          setError('Tráiler no disponible');
        }
      } catch (error) {
        setError('Hubo un error al obtener el tráiler');
      } finally {
        setLoading(false);
      }
    };

    fetchTrailer();
  }, [movieId]);

  if (loading) return <p>Cargando tráiler...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      {trailer ? (
        <div>
          <h2>Tráiler</h2>
          <iframe
            width="360"
            height="225"
            src={`https://www.youtube.com/embed/${trailer}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <p>No hay tráiler disponible.</p>
      )}
    </div>
  );
};

export default MovieTrailer;
