import type { Movie } from "./movie";
import type { Rating } from "./rating";

function isMovie(obj : unknown) : obj is Movie
{
    return (typeof obj === 'object'
        && obj !== null
        && 'id' in obj && typeof obj.id === 'number'
        && 'title' in obj && typeof obj.title === 'string'
        && 'year' in obj && typeof obj.year === 'number'
        && 'isWatched' in obj && typeof obj.isWatched === 'boolean')
        && (
            !('rating' in obj)
            || ('rating' in obj && obj.isWatched && isRating(obj.rating)))
}

export function isRating(obj : unknown) : obj is Rating 
{
    return typeof obj === 'number' && Number.isInteger(obj) && obj <= 5 && obj >= 1
}

export default function isMovieArray(obj : unknown) : obj is Movie[]
{
    return Array.isArray(obj) && obj.every(isMovie)
}