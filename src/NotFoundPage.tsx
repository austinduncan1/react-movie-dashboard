import { Link } from "react-router";

export default function NotFoundPage()
{
    return <>
        <h1>Page Not Found</h1>
        <Link to={`/`}>Return to Watchlist</Link>
    </>
}