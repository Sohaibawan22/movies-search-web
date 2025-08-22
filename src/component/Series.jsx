import React from 'react'
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
export default function Series() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('office');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?s=${search}&type=series&apikey=f4bc096e`
        );
        setMovies(response.data.Search || []); // ✅ Correct: "Search" (capital S)
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, [search]);

 return (
                <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-8 px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h1 className="text-4xl font-bold text-white mb-2">Series Search</h1>
                            <p className="text-gray-400">Discover your next favorite movie</p>
                        </div>
                        
                        <div className="flex justify-center mb-10">
                            <div className="relative w-full max-w-md">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search for movies..."
                                    className="block w-full pl-10 pr-3 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-900 focus:ring-opacity-50 transition-all duration-200"
                                />
                            </div>
                        </div>

                        {movies.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                                {movies.map((movie) => (
                                    <div key={movie.imdbID} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                        <div className="relative">
                                            <img
                                                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450/1f2937/9ca3af?text=No+Image"}
                                                alt={movie.Title}
                                                className="w-full h-72 object-cover"
                                            />
                                            <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-md">
                                                {movie.Year}
                                            </div>
                                        </div>
                                        <div className="p-4">
                                            <h2 className="text-lg font-bold text-white mb-2 line-clamp-2" title={movie.Title}>
                                                {movie.Title.slice(0,17)}
                                            </h2>
                                            <div className="flex justify-between items-center mt-4">
                                                <span className="text-sm text-gray-400">IMDb: {movie.imdbID.slice(2, 9)}</span>
                                                <button className="bg-blue-600 h-9 font-bold hover:bg-blue-700 text-white   px-4 rounded-lg transition-colors duration-200">
                                                   <Link to={`/detail/${movie.imdbID}`}> Explore</Link>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <svg className="h-16 w-16 mx-auto text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="text-xl font-semibold text-white mt-4">No movies found</h3>
                                <p className="text-gray-400 mt-2">Try searching for something else</p>
                            </div>
                        )}
                    </div>
                </div>
 );
}
