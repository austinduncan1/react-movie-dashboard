import type { Movie } from "./movie"
import { Link, useParams } from "react-router"
import {Rating as RatingComp} from "./Rating.tsx"
import type {Rating} from "./rating.ts"

interface MovieDetailsPageProps
{
    movies : Movie[],
    toggleWatchedStatus : (id : number) => void,
    updateRating : (id : number, rating? : Rating) => void
}

export default function MovieDetailsPage({movies, toggleWatchedStatus, updateRating} : MovieDetailsPageProps)
{
    const {id : idString} = useParams()
    if (idString)
    {
        const id = Number(idString)
        const currentIndex = movies.findIndex(movie => movie.id === Number(id));
        if (!Number.isInteger(id) || id <= 0)
        {
            return <>
                <p>An ID must be a positive whole number, invalid id: {idString}</p>
                <Link to={`/`}>Return to Watchlist</Link>
            </>
        } else if (currentIndex < 0)
        {
            return <>
                <p>No movie exists with ID: {id}</p>
                <Link to={`/`}>Return to Watchlist</Link>
            </>
        } else 
        {
            const movie : Movie = movies[currentIndex]

            // 2. Calculate circular indices (adding movies.length prevents negative numbers)
            const nextForwardIndex = (currentIndex + 1) % movies.length;
            const nextReverseIndex = (currentIndex - 1 + movies.length) % movies.length;

            // 3. Look up the actual movie objects at those indices to get their IDs
            const nextMovieId = movies[nextForwardIndex]?.id;
            const prevMovieId = movies[nextReverseIndex]?.id;

            return (
                <>
                    <p>{movie.title} ({movie.year})</p>
                    <label>
                        Watched?
                        <input 
                            type="checkbox" 
                            checked={movie.isWatched} 
                            onChange={() => toggleWatchedStatus(movie.id)}
                        />
                    </label>
                    {movie.isWatched && (
                        <RatingComp
                            key={movie.id}
                            movie={movie}
                            updateRating={updateRating}
                        />
                    )}
                    <Link to={`/movies/${prevMovieId}`}>Previous</Link>
                    <Link to={`/movies/${nextMovieId}`}>Next</Link>
                    <Link to={`/`}>Return to Watchlist</Link>
                </>
            );
        }
    }
    
}