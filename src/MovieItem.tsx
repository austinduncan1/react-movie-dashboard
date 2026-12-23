import type {Movie} from './movie';

interface MovieItemProps 
{
    movie: Movie;
    updateIsWatched: (id: number) => void
}

export default function MovieItem({movie, updateIsWatched}: MovieItemProps)
{
    return <>
        <li>
            {movie.title} ({movie.year})
            <br />
            <label>
                Watched?
            <input type="checkbox" checked={movie.isWatched} onChange={() => updateIsWatched(movie.id)}/>
            </label>
        </li>
    </>;
}