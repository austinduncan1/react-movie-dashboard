// src/movie.ts
import type { Rating } from "./rating";

export type Movie = {
  id: number,
  title: string,
  year: number,
  isWatched: boolean
  rating?: Rating
}

export type MovieState = 
| {status : 'loading'}
| {status : 'success', movies : Movie[]}
| {status : 'error', message : string};