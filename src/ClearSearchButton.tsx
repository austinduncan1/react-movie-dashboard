interface ClearSearchButtonProps {
    onClick : (search : string) => void
}

export default function ClearSearchButton({onClick} : ClearSearchButtonProps)
{
    function handleClick()
    {
        onClick('')
    }

    return <button type="button" onClick={handleClick}>Clear Search</button>
}