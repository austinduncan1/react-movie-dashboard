import type {Movie} from './movie';
import { Link } from 'react-router';

interface MovieItemProps 
{
    movie: Movie;
    updateIsWatched: (id: number) => void
}

export default function MovieItem({movie, updateIsWatched}: MovieItemProps)
{
    //todo verify this below for Link
    return <>
        <li>
            {<Link to={`/movies/${movie.id}`}>{movie.title}</Link>} ({movie.year})
            <br />
            <label>
                Watched?
            <input type="checkbox" checked={movie.isWatched} onChange={() => updateIsWatched(movie.id)}/>
            </label>
        </li>
    </>;
}