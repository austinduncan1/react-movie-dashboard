import type {Movie} from './movie';

interface MovieItemProps 
{
    movie: Movie;
}

export default function MovieItem({movie}: MovieItemProps)
{
    return <li>{movie.title} ({movie.year})</li>;
}