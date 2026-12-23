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

function lowercaseFilter(movies : Movie[], normalizedSearch : string) : Movie[]
{
  return movies.filter(movie => movie.title.toLowerCase().includes(normalizedSearch));
}

function App() 
{
  const [searchString, setSearchString] = useState('')

  let normalizedSearch = searchString.toLowerCase()
  const moviesAfter2020 = movies.filter(movie => movie.year > 2020).sort((a,b) => b.year - a.year)
  const moviesBefore2000 = movies.filter(movie => movie.year < 2000)

  return (
    <>
      <SearchBar searchText={searchString} onSearchChange={setSearchString}/>
      {searchString != '' && <ClearSearchButton onClick={setSearchString}/>}
      <MovieList movies={lowercaseFilter(movies, normalizedSearch)} heading="All Movies" />
      <MovieList movies={lowercaseFilter(moviesAfter2020, normalizedSearch)} heading="Movies Released After 2020" />
      <MovieList movies={lowercaseFilter(moviesBefore2000, normalizedSearch)} heading="Movies Released Before 2000" />
    </>
  );
}

export default App
