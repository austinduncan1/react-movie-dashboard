import type { Rating as RatingValue } from "./rating"
import type { Movie } from "./movie"
import { isRating } from "./movieValidation"
import { useState } from "react"

export interface RatingProps {
  movie: Movie
  updateRating: (id: number, rating?: RatingValue) => void
}

export function Rating({ movie, updateRating }: RatingProps) {
  const [draftRating, setDraftRating] =
    useState<RatingValue | null>(null)

  if (!movie.isWatched) {
    return null
  }

  return (
    <>
      <p>Rating: {movie.rating ?? "Not yet rated"}</p>

      {draftRating === null ? (
        <button onClick={() => setDraftRating(movie.rating ?? 3)}>
          {movie.rating === undefined ? "Rate this movie" : "Change rating"}
        </button>
      ) : (
        <>
          <label>
            Rating: {draftRating}/5
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={draftRating}
              onChange={e => {
                const value = e.target.valueAsNumber

                if (isRating(value)) {
                  setDraftRating(value)
                }
              }}
            />
          </label>

          <button onClick={() => {
            updateRating(movie.id, draftRating)
            setDraftRating(null)
          }}>
            Save rating
          </button>

          <button onClick={() => setDraftRating(null)}>
            Cancel
          </button>
        </>
      )}

      {movie.rating !== undefined && (
        <button onClick={() => {
          updateRating(movie.id)
          setDraftRating(null)
        }}>
          Remove rating
        </button>
      )}
    </>
  )
}