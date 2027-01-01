import './App.css'
import { useState, useEffect } from 'react';
import axios from 'axios';
import type { MovieState } from './movie';
import { Routes, Route } from 'react-router';
import isMovieArray from './movieValidation';
import WatchlistPage from './WatchlistPage';
import MovieDetailsPage from './MovieDetailsPage';
import NotFoundPage from './NotFoundPage';
import type { Rating } from './rating';

function handleRequestError(error : unknown) : MovieState
{
  if (axios.isAxiosError(error))
  {
    // server error
    let message = ''
    if (error.response)
      message = "Server returned error code: " + error.response.status
    else if (error.request)
      message = "No response from server, Connection failed"
    else message = "Request setup failure"
    return ({status : 'error', message : message})
  } else if (error instanceof Error)
  {
    // js runtime error
    return ({status : 'error', message : "Application encountered an error: " + error.message})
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

  function toggleWatchedStatus(id : number)
  {
      setMovieState(prev => 
      {
        if (prev.status === 'success')
        {
          return {...prev,
            movies : prev.movies.map(movie => 
              movie.id === id ? {...movie, isWatched : !movie.isWatched, rating : undefined} : movie
          )
        }
        } else
        {
          return prev
        }
      }) 
  }

function updateRating(id: number, rating?: Rating) {
    setMovieState(prev => {
      if (prev.status !== 'success') {
        return prev
      }

      return {
        ...prev,
        movies: prev.movies.map(movie =>
          movie.id === id && movie.isWatched
            ? { ...movie, rating }
            : movie
        )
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

  return (
    <>
      <Routes>
        <Route path='/' 
              element={<WatchlistPage 
                          movies={movieState.movies} 
                          searchString={searchString} 
                          setSearchString={setSearchString}
                          isOnlyWatched={isOnlyWatched}
                          setIsOnlyWatched={setIsOnlyWatched}
                          addMovie={addMovie}
                          toggleWatchedStatus={toggleWatchedStatus}
                          isMovieUnique={checkInputUniqueByYearAndTitle}/>}/>
        <Route path='/movies/:id' element={<MovieDetailsPage movies={movieState.movies} toggleWatchedStatus={toggleWatchedStatus} updateRating={updateRating}/>}/>
        <Route path='*' element={<NotFoundPage/>}/>
      </Routes>
    </>
  );
}

export default App
