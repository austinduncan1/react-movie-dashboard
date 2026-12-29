import './App.css'
import { useState } from 'react';
import type { Movie } from './movie';
import MovieList from './MovieList';
import SearchBar from './SearchBar';
import ClearSearchButton from './ClearSearchButton';
import { AddMovieForm } from './AddMovieForm';

const initialMovies: Movie[] = [
  {
    id: 1,
    title: 'The Notebook',
    year: 2004,
    isWatched: false,
  },
  {
    id: 2,
    title: 'The Choice',
    year: 2016,
    isWatched: false,
  },
  {
    id: 3,
    title: 'Happy Gilmore',
    year: 1996,
    isWatched: false,
  },
  {
    id: 4,
    title: 'Avengers: Endgame',
    year: 2019,
    isWatched: false,
  },
  {
    id: 5,
    title: 'The Batman',
    year: 2022,
    isWatched: false,
  },
  {
    id: 6,
    title: 'Project Hail Mary',
    year: 2026,
    isWatched: false,
  },
    {
    id: 7,
    title: 'Dune',
    year: 2021,
    isWatched: false,
  }
]

function applyFilters(movies : Movie[], searchString : string, applyWatchedFilter : boolean) : Movie[]
{
  return movies.filter(movie => {
    return movie.title.toLowerCase().includes(searchString.toLowerCase()) && (applyWatchedFilter ? movie.isWatched : true);
  }
)}

function App() 
{
  const [searchString, setSearchString] = useState('')
  const [movies, setMovies] = useState<Movie[]>(initialMovies)
  const [isOnlyWatched, setIsOnlyWatched] = useState(false)

  const matchingMovies = applyFilters(movies, searchString, isOnlyWatched)
  const moviesAfter2020 = matchingMovies.filter(movie => movie.year > 2020).sort((a,b) => b.year - a.year)
  const moviesBefore2000 = matchingMovies.filter(movie => movie.year < 2000)

  function clearSearchString()
  {
    setSearchString('')
  }

  function toggleWatchedStatus(id : number)
  {
      setMovies(prev => 
        prev.map(movie => 
          movie.id === id ? {...movie, isWatched : !movie.isWatched} : movie
        )
      ) 
  }
  const totalWatchedCount = movies.filter(movie => movie.isWatched).length
  
  function addMovie(titleInput : string, yearInput : number)
  {
    setMovies(prevMovies => 
      {
        const nextId = Math.max(0, ...prevMovies.map(movie => movie.id)) + 1
        return prevMovies.concat(
          {title : titleInput, year : yearInput, isWatched : false, id : nextId}
        )
      })
  }

  function checkInputUniqueByYearAndTitle(title : string, year : number)
  {
    return !movies.some(movie => movie.title.toLowerCase() === title.toLowerCase() 
                          && movie.year === year)
  }

  return (
    <>
      <AddMovieForm onAddMovie={addMovie} isMovieUnique={checkInputUniqueByYearAndTitle}/>
      <br/>
      <SearchBar searchText={searchString} onSearchChange={setSearchString}/>
      {searchString !== '' && <ClearSearchButton onClick={clearSearchString}/>}
      <label htmlFor="isWatchFilter">
        Show watched movies only: <input type="checkbox" id="isWatchFilter" checked={isOnlyWatched} onChange={(e) => setIsOnlyWatched(e.target.checked)}/>
      </label>
      <h2>Watched {totalWatchedCount} of {movies.length} movies (
        {movies.length !== 0 ? Math.round((totalWatchedCount / movies.length) * 100) : 0}%)</h2>
      <MovieList movies={matchingMovies} heading="All Movies" updateIsWatched={toggleWatchedStatus} />
      <MovieList movies={moviesAfter2020} heading="Movies Released After 2020" updateIsWatched={toggleWatchedStatus} />
      <MovieList movies={moviesBefore2000} heading="Movies Released Before 2000" updateIsWatched={toggleWatchedStatus} />
    </>
  );
}

export default App
