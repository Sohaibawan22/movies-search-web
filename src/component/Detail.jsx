import React from 'react';
import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Detail.css';
import Spinner from './Spinner';

export default function Detail() {
  console.log("detail page rendered");

  const { id } = useParams();
  const navigate = useNavigate();
  console.log("id", id);
  
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=f4bc096e`);
        setMovie(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setError("Failed to fetch movie details");
        setLoading(false);
      }
    };

    if (id) {
      fetchMovie();
    }
  }, [id]);

  if (loading) {
    return <div className="container mx-auto text-white"><Spinner/></div>;
  }

  if (error) {
    return <div className="container mx-auto text-white">Error: {error}</div>;
  }

  if (!movie) {
    return <div className="container mx-auto text-white">Movie not found</div>;
  }

  return (
    <>
      <div className='container flex mx-auto p-6 bg-gray-900 min-h-screen'>
  <div className='flex flex-col md:flex-row'>
      <div className="md:w-2/5 p-6 flex justify-center items-start">
                    <img 
                        className="w-full h-[650px] object-cover rounded-xl shadow-2xl transition-transform duration-300 hover:scale-105" 
                        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"} 
                        alt="The Dark Knight"
                    />
                </div>
    
    <div className='md:ml-8 md:mt-0 md:w-2/3 lg:w-3/4'>
      <h2 className='text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight'>
        {movie.Title}
      </h2>
      
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
        <div className='bg-gray-800 p-4 rounded-lg'>
          <p className='text-lg font-semibold text-gray-300 mb-1'>Year</p>
          <p className='text-xl text-white'>{movie.Year}</p>
        </div>
        
        <div className='bg-gray-800 p-4 rounded-lg'>
          <p className='text-lg font-semibold text-gray-300 mb-1'>Director</p>
          <p className='text-xl text-white'>{movie.Director}</p>
        </div>
        
        <div className='bg-gray-800 p-4 rounded-lg'>
          <p className='text-lg font-semibold text-gray-300 mb-1'>IMDB Rating</p>
          <p className='text-xl text-yellow-400 font-bold'>{movie.imdbRating}</p>
        </div>
        
        <div className='bg-gray-800 p-4 rounded-lg'>
          <p className='text-lg font-semibold text-gray-300 mb-1'>IMDB Votes</p>
          <p className='text-xl text-white'>{movie.imdbVotes}</p>
        </div>
      </div>

      <div className='mb-6'>
        <h3 className='text-xl font-semibold text-gray-300 mb-2'>Plot</h3>
        <p className='text-lg text-gray-200 leading-relaxed bg-gray-800 p-4 rounded-lg'>
          {movie.Plot}
        </p>
      </div>

      <div className='mb-6'>
        <h3 className='text-xl font-semibold text-gray-300 mb-2'>Cast</h3>
        <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
          {movie.Actors && movie.Actors.split(', ').map((actor, index) => (
            <li key={index} className='bg-gray-800 px-4 py-2 rounded-lg text-white hover:bg-gray-700 transition-colors'>
              {actor}
            </li>
          ))}
        </ul>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6'>
        <div className='bg-gray-800 p-4 rounded-lg'>
          <h3 className='text-lg font-semibold text-gray-300 mb-1'>Language</h3>
          <p className='text-xl text-white'>{movie.Language}</p>
        </div>
        
        <div className='bg-gray-800 p-4 rounded-lg'>
          <h3 className='text-lg font-semibold text-gray-300 mb-1'>Country</h3>
          <p className='text-xl text-white'>{movie.Country}</p>
        </div>
      </div>

      <button 
        className='text-white px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1'
        onClick={() => navigate(-1)}
      >
        ← Go Back
      </button>
    </div>
  </div>
</div>
    </>
  );
}