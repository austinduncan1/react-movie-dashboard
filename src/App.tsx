import './App.css'
import { useState, useEffect } from 'react';
import axios from 'axios';
import type { Movie, MovieState } from './movie';
import MovieList from './MovieList';
import SearchBar from './SearchBar';
import ClearSearchButton from './ClearSearchButton';
import { AddMovieForm } from './AddMovieForm';
import isMovieArray from './movieValidation';

function applyFilters(movies : Movie[], searchString : string, applyWatchedFilter : boolean) : Movie[]
{
  return movies.filter(movie => {
    return movie.title.toLowerCase().includes(searchString.toLowerCase()) && (applyWatchedFilter ? movie.isWatched : true);
  }
)}

function handleRequestError(error : unknown) : MovieState
{
  if (axios.isAxiosError(error))
  {
    // server error
    let message = ''
    if (error.response)
      message = "Server returned error code: " + error.response.status
    else if (error.request)
      message = "No response from server: " + error.request.status
    else message = "Request setup failure"
    return ({status : 'error', message : message})
  } else if (error instanceof Error)
  {
    // js runtime error
    return ({status : 'error', message : "Application encountered an error: " + errorResp.message})
  } else
  {
    // build of request failed
    return ({status : 'error', message : "An unexpected error has occurred"})
  }
}

function App() 
{
  const [searchString, setSearchString] = useState('')
  const [isOnlyWatched, setIsOnlyWatched] = useState(false)
  const [movieState, setMovieState] = useState<MovieState>({status : 'loading'})

  useEffect(() => 
    {
      axios.get<unknown>("/movies.json")
          .then(response => {
            if (isMovieArray(response.data))
              setMovieState({status : 'success', movies : response.data})
            else  setMovieState({status : 'error', message : "Server returned invalid results"})
          })
          .catch((errorResp : unknown) => {
            setMovieState(handleRequestError(errorResp))
          })
    }, [])

  function clearSearchString()
  {
    setSearchString('')
  }

  function toggleWatchedStatus(id : number)
  {
      setMovieState(prev => 
      {
        if (prev.status === 'success')
        {
          
          return {...prev,
            movies : prev.movies.map(movie => 
              movie.id === id ? {...movie, isWatched : !movie.isWatched} : movie
          )
        }
        } else
        {
          return prev
        }
      }) 
  }
  
  function addMovie(titleInput : string, yearInput : number)
  {
    setMovieState(prevMovieState => 
      {
        if (prevMovieState.status === 'success')
        {
          const nextId = Math.max(0, ...prevMovieState.movies.map(movie => movie.id)) + 1
          return {...prevMovieState, movies : prevMovieState.movies.concat(
            {title : titleInput, year : yearInput, isWatched : false, id : nextId}
          )}
        } else
        {
          return prevMovieState;
        }
        
      })
  }

  function checkInputUniqueByYearAndTitle(title : string, year : number) : boolean
  {
    if (movieState.status === 'success')
    {
      return !movieState.movies.some(movie => movie.title.toLowerCase() === title.toLowerCase() 
                                && movie.year === year)
    } else
    {
      return false;
    }
  }

  if (movieState.status === 'loading')
  {
    return <p>Loading movies...</p>
  }

  if (movieState.status === 'error')
  {
    return <p>The movies failed to load: {movieState.message}</p>
  }

  if (movieState.movies.length === 0)
  {
    return (<>
      <p>There are currently no movies available.  Add one?</p>
      <AddMovieForm onAddMovie={addMovie} isMovieUnique={checkInputUniqueByYearAndTitle}/>
    </>);
  }

  const matchingMovies = applyFilters(movieState.movies, searchString, isOnlyWatched)
  const moviesAfter2020 = matchingMovies.filter(movie => movie.year > 2020).sort((a,b) => b.year - a.year)
  const moviesBefore2000 = matchingMovies.filter(movie => movie.year < 2000)
  const totalWatchedCount = movieState.movies.filter(movie => movie.isWatched).length

  return (
    <>
      {matchingMovies.length === 0 && <p>There are currently no movies that match your search.</p>}
      <AddMovieForm onAddMovie={addMovie} isMovieUnique={checkInputUniqueByYearAndTitle}/>
      <br/>
      <SearchBar searchText={searchString} onSearchChange={setSearchString}/>
      {searchString !== '' && <ClearSearchButton onClick={clearSearchString}/>}
      <label htmlFor="isWatchFilter">
        Show watched movies only: <input type="checkbox" id="isWatchFilter" checked={isOnlyWatched} onChange={(e) => setIsOnlyWatched(e.target.checked)}/>
      </label>
      <h2>Watched {totalWatchedCount} of {movieState.movies.length} movies (
        {Math.round((totalWatchedCount / movieState.movies.length) * 100)}%)</h2>
      <MovieList movies={matchingMovies} heading="All Movies" updateIsWatched={toggleWatchedStatus} />
      <MovieList movies={moviesAfter2020} heading="Movies Released After 2020" updateIsWatched={toggleWatchedStatus} />
      <MovieList movies={moviesBefore2000} heading="Movies Released Before 2000" updateIsWatched={toggleWatchedStatus} />
    </>
  );
}

export default App
