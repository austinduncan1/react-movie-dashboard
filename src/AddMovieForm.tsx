import { useState } from "react"

interface AddMovieFormProps
{
    onAddMovie : (title : string, year : number) => void
    isMovieUnique : (title : string, year : number) => boolean
}

export function AddMovieForm({onAddMovie, isMovieUnique} : AddMovieFormProps)
{
    const [title, setTitle] = useState('')
    const [year, setYear] = useState('')
    const [error, setError] = useState<string | null>(null)

    function handleFormSubmit(e: React.SubmitEvent<HTMLFormElement>)
    {
        e.preventDefault();

        const sanitizedTitle = title.trim()
        if (!sanitizedTitle)
        {
            setError('Title is required.')
            return
        }

        if (!year.trim())
        {
            setError('Year is required.')
            return
        }

        const yearInt : number = Number(year)
        const futureYearLimit : number = new Date().getFullYear() + 2
        const lowerYearLimit = 1888
        if (!Number.isInteger(yearInt) || (yearInt < lowerYearLimit || yearInt > futureYearLimit))
        {
            setError('Year must be a whole number, between ' + lowerYearLimit + ' and ' + futureYearLimit)
            return
        }

        if (!isMovieUnique(sanitizedTitle, yearInt))
        {
            setError('A movie with this title and year already exists!')
            return
        }

        setError(null)
        onAddMovie(sanitizedTitle, yearInt)
        setTitle('')
        setYear('')
    }

    return <form onSubmit={handleFormSubmit}>
            <label>
                Title:
                <input type="text"
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value)
                            if (error) setError(null)
                        }}/>
            </label>
            <label>
                Year:
                <input type="text"
                        inputMode="numeric"
                        value={year}
                        onChange={(e) => {
                            setYear(e.target.value)
                            if (error) setError(null)
                        }}/>
            </label>
            {error && (
                <p role="alert" style={{ color: 'red', fontSize: '0.875rem' }}>
                    {error}
                </p>
        )}
            <button type="submit">Add Movie</button>
        </form>
}