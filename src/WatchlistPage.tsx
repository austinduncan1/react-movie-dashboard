import { AddMovieForm } from "./AddMovieForm"
import SearchBar from "./SearchBar"
import ClearSearchButton from "./ClearSearchButton"
import MovieList from "./MovieList"
import type { Movie } from "./movie"
import {isRating} from "./movieValidation"
import type { Rating } from "./rating"

interface WatchlistPageProps
{
    movies : Movie[],
    searchString : string,
    setSearchString : (value : string) => void,
    isOnlyWatched : boolean,
    setIsOnlyWatched : (value : boolean) => void,
    addMovie : (title : string, year : number) => void,
    toggleWatchedStatus : (id : number) => void,
    isMovieUnique : (title : string, year : number) => boolean
}

function applyFilters(movies : Movie[], searchString : string, applyWatchedFilter : boolean) : Movie[]
{
  return movies.filter(movie => {
    return movie.title.toLowerCase().includes(searchString.toLowerCase()) && (applyWatchedFilter ? movie.isWatched : true);
  }
)}

function isRatedMovie(
  movie: Movie
): movie is Movie & { rating: Rating } {
  return isRating(movie.rating)
}

export default function WatchlistPage({ movies, 
    searchString, 
    setSearchString, 
    isOnlyWatched, 
    setIsOnlyWatched, 
    addMovie,
    toggleWatchedStatus,
    isMovieUnique} : WatchlistPageProps)
{
    if (movies.length === 0)
    {
        return (<>
        <p>There are currently no movies available.  Add one?</p>
        <AddMovieForm onAddMovie={addMovie} isMovieUnique={isMovieUnique}/>
        </>);
    }

    const matchingMovies = applyFilters(movies, searchString, isOnlyWatched)
    const moviesAfter2020 = matchingMovies.filter(movie => movie.year > 2020).sort((a,b) => b.year - a.year)
    const moviesBefore2000 = matchingMovies.filter(movie => movie.year < 2000)
    const totalWatchedCount = movies.filter(movie => movie.isWatched).length
    const topRatedMovies = matchingMovies
    .filter(isRatedMovie)
    .filter(movie => movie.rating >= 4)
    .sort((a, b) => b.rating - a.rating)

    const ratedMovies = movies.filter(isRatedMovie)

    const totalRatedCount = ratedMovies.length

    const averageRating = totalRatedCount > 0
    ? (ratedMovies.reduce((sum, movie) => sum + movie.rating, 0)
        / totalRatedCount).toFixed(1)
    : null

    return <>
        {matchingMovies.length === 0 && <p>There are currently no movies that match your search.</p>}
        <AddMovieForm onAddMovie={addMovie} isMovieUnique={isMovieUnique}/>
        <br/>
        <SearchBar searchText={searchString} onSearchChange={setSearchString}/>
        {searchString !== '' && <ClearSearchButton onClick={() => setSearchString("")}/>}
        <label htmlFor="isWatchFilter">
        Show watched movies only: <input type="checkbox" id="isWatchFilter" checked={isOnlyWatched} onChange={(e) => setIsOnlyWatched(e.target.checked)}/>
        </label>
        <h2>Watched {totalWatchedCount} of {movies.length} movies (
            {movies.length !== 0 ? Math.round((totalWatchedCount / movies.length) * 100) : 0}%)</h2>
        <h2>Rated {totalRatedCount} of {movies.length} movies ({movies.length !== 0 ? Math.round((totalRatedCount / movies.length) * 100) : 0}%)</h2>
        <h2>
        {averageRating !== null
            ? `Average rating: ${averageRating}/5`
            : "No movies have been rated yet."}
        </h2>
        <MovieList movies={matchingMovies} heading="All Movies" updateIsWatched={toggleWatchedStatus} />
        <MovieList movies={moviesAfter2020} heading="Movies Released After 2020" updateIsWatched={toggleWatchedStatus} />
        <MovieList movies={moviesBefore2000} heading="Movies Released Before 2000" updateIsWatched={toggleWatchedStatus} />
        <MovieList movies={topRatedMovies} heading="Top Rated Movies (4-stars and above)" updateIsWatched={toggleWatchedStatus} />
    </>
}