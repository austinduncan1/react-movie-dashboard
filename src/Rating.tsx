import type {Rating} from "./rating"
import type {Movie} from "./movie"
import {isRating} from "./movieValidation"
import { useState } from "react"

export interface RatingProps
{
    movie : Movie,
    updateRating: (id : number, rating : Rating) => void
}

function displaySlider(id : number, updateRating : (id : number, rating : Rating) => void, rating? : Rating)
{
    return <label>
                Rating: 
                <input type="range" min="1" max="5" step="1" onChange={(e) => updateRating(id, (isRating(e.target.valueAsNumber) ? e.target.valueAsNumber : 3))} value={(isRating(rating) ? rating : 3)}/>
            </label>
}

export function Rating({movie, updateRating} : RatingProps)
{
    const [showSlider, setShowSlider] = useState(false)

    if (!movie.isWatched)
    {
        return
    } else if (!isRating(movie.rating) && !showSlider)
    {
        return <button onClick={() => {
                setShowSlider(prev => !prev)
            }}>
            Rate this movie
        </button>
    } else
    {
        return displaySlider(movie.id, updateRating, movie.rating)
    }
}