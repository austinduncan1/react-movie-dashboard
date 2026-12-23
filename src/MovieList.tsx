import type { Movie } from "./movie";
import MovieItem from "./MovieItem"

interface MovieListProps
{
    movies: Movie[],
    heading: string,
    updateIsWatched: (id : number) => void
}

export default function MovieList({movies, heading, updateIsWatched} : MovieListProps)
{
    return <section>
    <h2>{heading} ({movies.length})</h2>
        <ul>
          {movies.map(
            movie => <MovieItem key={movie.id} movie={movie} updateIsWatched={updateIsWatched}/>
          )}
        </ul>
    </section>;
}