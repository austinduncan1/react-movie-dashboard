import './App.css'
import { useState } from 'react';
import type { Movie } from './movie';
import MovieList from './MovieList';
import SearchBar from './SearchBar';
import ClearSearchButton from './ClearSearchButton';

const movies: Movie[] = [
  {
    id: 1,
    title: 'The Notebook',
    year: 2004,
  },
  {
    id: 2,
    title: 'The Choice',
    year: 2016,
  },
  {
    id: 3,
    title: 'Happy Gilmore',
    year: 1996,
  },
  {
    id: 4,
    title: 'Avengers: Endgame',
    year: 2019,
  },
  {
    id: 5,
    title: 'The Batman',
    year: 2022,
  },
  {
    id: 6,
    title: 'Project Hail Mary',
    year: 2026,
  },
    {
    id: 7,
    title: 'Dune',
    year: 2021,
  }
]

function lowercaseFilter(movies : Movie[], searchString : string) : Movie[]
{
  return movies.filter(movie => movie.title.toLowerCase().includes(searchString.toLowerCase()));
}

function App() 
{
  const [searchString, setSearchString] = useState('')

  const matchingMovies = lowercaseFilter(movies, searchString)
  const moviesAfter2020 = matchingMovies.filter(movie => movie.year > 2020).sort((a,b) => b.year - a.year)
  const moviesBefore2000 = matchingMovies.filter(movie => movie.year < 2000)

function clearSearchString()
{
  setSearchString('')
}

  return (
    <>
      <SearchBar searchText={searchString} onSearchChange={setSearchString}/>
      {searchString !== '' && <ClearSearchButton onClick={clearSearchString}/>}
      <MovieList movies={matchingMovies} heading="All Movies" />
      <MovieList movies={moviesAfter2020} heading="Movies Released After 2020" />
      <MovieList movies={moviesBefore2000} heading="Movies Released Before 2000" />
    </>
  );
}

export default App
