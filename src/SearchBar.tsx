interface SearchBarProps 
{
    searchText: string,
    onSearchChange: (search : string) => void
}

export default function SearchBar({searchText, onSearchChange} : SearchBarProps)
{
    function handleChange(event: React.ChangeEvent<HTMLInputElement>)
    {
        onSearchChange(event.target.value)
    }

    return <>
        <label>
            Search:
            <input value={searchText} 
            onChange={handleChange}/>
        </label>
    </>
}