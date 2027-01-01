import type {Movie} from './movie';
import { Link } from 'react-router';
import { isRating } from './movieValidation';

interface MovieItemProps 
{
    movie: Movie;
    updateIsWatched: (id: number) => void
}

export default function MovieItem({movie, updateIsWatched}: MovieItemProps)
{
    return <li>
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link> ({movie.year})
            <br />
            <p>Rating: {isRating(movie.rating) ? movie.rating : "Not yet rated!  Open the details page to rate."}</p>
            <label>
                Watched?
            <input type="checkbox" checked={movie.isWatched} onChange={() => updateIsWatched(movie.id)}/>
            </label>
            <br/>
        </li>;
}