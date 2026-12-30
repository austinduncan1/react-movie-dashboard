// src/movie.ts

export type Movie = {
  id: number,
  title: string,
  year: number,
  isWatched: boolean
}

export type MovieState = 
| {status : 'loading'}
| {status : 'success', movies : Movie[]}
| {status : 'error', message : string};