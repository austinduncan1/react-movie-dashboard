import type { Movie } from "./movie";

function isMovie(obj : unknown) : obj is Movie
{
    return (typeof obj === 'object'
        && obj !== null
        && 'id' in obj && typeof obj.id === 'number'
        && 'title' in obj && typeof obj.title === 'string'
        && 'year' in obj && typeof obj.year === 'number'
        && 'isWatched' in obj && typeof obj.isWatched === 'boolean')
}

export default function isMovieArray(obj : unknown) : obj is Movie[]
{
    return Array.isArray(obj) && obj.every(isMovie)
}