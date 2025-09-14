import { useState } from "react"

function SearchButton() {
    const [value, setValue] = useState("")
    return (
        
            <div id="search" role="search">
                <form id="search-form" action="https://chevron.sharepoint.com/search/Pages/results.aspx" target="_blank" method="get">
                    <em className="icon-search" aria-hidden="true"></em>
                    <input value={value} onChange={(event) => setValue(event.target.value)} id="search-text" autoComplete="off" type="text" name="k" spellCheck="false" placeholder="search intranet" aria-label="search the intranet" />
                    <button id="search-clear" type="reset" title="clear" aria-label="clear search text">clear</button>
                    <button id="search-button" type="submit" title="search" aria-label="submit search"><em className="icon-arrow-right"></em></button>
                </form>
            </div>

        

    )
}


export default SearchButton