import { Children } from "react";

export default function Layout (){
    return (
        <header>
            <nav>
                <a className="nav-link" href="/">home</a>
                <a className="nav-link" href="/create">Create</a>
            </nav>
        </header>

        <main>
            {Children}
        </main>
    )
}