import type {Movie} from './movie';
import { Link } from 'react-router';

interface MovieItemProps 
{
    movie: Movie;
    updateIsWatched: (id: number) => void
}

export default function MovieItem({movie, updateIsWatched}: MovieItemProps)
{
    return <li>
            <Link to={`/movies/${movie.id}`}>
                {movie.title}
            </Link> ({movie.year})

            <p>
                Rating: {movie.rating !== undefined
                    ? `${movie.rating}/5`
                    : "Not yet rated"}
            </p>
            <label>
                Watched?
            <input type="checkbox" checked={movie.isWatched} onChange={() => updateIsWatched(movie.id)}/>
            </label>
            <br/>
        </li>;
}