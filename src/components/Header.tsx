import HamburgerMenu from "./Hamburger"
import SearchButton from "./SearchButton"

function Header() {
    return (<header>
        <SearchButton />
        <span id="toggle-search" className="icon-search" role="button" aria-label="Toggle search form" aria-pressed="false"><em>onesearch</em></span>

        <HamburgerMenu />
        {/* <!-- TOP MENU --> */}
        <div className="headernav" id="top-menu">
            <div id="nav-container">
                <nav className="mainnav" aria-label="homepage example" aria-hidden="true">
                    <ul>
                        <li data-subnav="#about">about</li>
                        <li><a href="#section1">section one</a></li>
                        <li><a href="#section2">section two</a></li>
                        <li><a href="#section3">section three</a></li>
                        <li data-subnav="#section4">section four</li>
                    </ul>
                </nav>
                <nav className="subnav" data-nav-parent="#about" aria-label="about" aria-hidden="true">
                    <ul>
                        <li className="previous">previous menu</li>
                        <li className="parent-link"><a href="#about">about</a></li>
                        <li><a href="#about-1">about page one</a></li>
                        <li><a href="#about-2">about page two</a></li>
                        <li><a href="#about-3">about page three</a></li>
                        <li><a href="#about-4">about page four</a></li>
                        <li><a href="#about-5">about page five</a></li>
                    </ul>
                </nav>
                <nav className="subnav" data-nav-parent="#section4" aria-label="section four" aria-hidden="true">
                    <ul>
                        <li className="previous">previous menu</li>
                        <li className="parent-link"><a href="#section4">section four</a></li>
                        <li><a href="#section4-1">detail page one</a></li>
                        <li><a href="#section4-2">detail page two</a></li>
                        <li><a href="#section4-3">detail page three</a></li>
                    </ul>
                </nav>
            </div>
            <hr className="separator" />
            <h3>quick links</h3>
            <ul>
                <li><a href="http://inside.chevron.com">inside home</a></li>
                <li><a href="http://whitepages.chevron.com">people finder</a></li>
                <li><a href="http://chaos.chevron.com">chaos</a></li>
            </ul>
            <hr className="separator" />
            <ul>
                <li><a href="https://www.timeanddate.com/worldclock/" target="_blank" rel="noopener">world clock</a></li>
                <li><a href="https://www.wunderground.com/" target="_blank" rel="noopener">weather</a></li>
                <li><a href="https://www.chevron.com/" target="_blank" rel="noopener">chevron.com</a></li>
            </ul>
        </div>

        {/* <!-- HALLMARK & SITE TITLE --> */}
        <div id="sitename">
            <a id="hallmark" href="/"></a>
            <div><a href="/">Loaner Management App</a></div>
        </div>
        {/* <!-- #endregion header --> */}
    </header>

    )
}


export default Header
