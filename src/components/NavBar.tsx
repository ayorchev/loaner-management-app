
import { Link } from 'react-router-dom';
function NavBar() {
    return (
        //  <!-- SITE-SPECIFIC NAVIGATION -->
        <nav id="site-specific-nav">
            {/* <!-- #region site-specific navigation --> */}
            <ul>
                {/* <li><a to="#about">about</a>
                <ul>
                    <li><a to="#about-1">about page one</a></li>
                    <li><a to="#about-2">about page two</a></li>
                    <li><a to="#about-3">about page three</a></li>
                    <li><a to="#about-4">about page four</a></li>
                    <li><a to="#about-5">about page five</a></li>
                </ul></li> */}
                <li><Link to="/">Make a Request</Link></li>
                <li><Link to="/admin">Admin</Link>
                    <ul>
                        <li><Link to="#section4-1">Pending Requests</Link></li>
                        <li><Link to="#section4-2">Request History</Link></li>
                        <li><Link to="#section4-3">Inventory Management</Link></li>
                    </ul>
                </li>
                {/* <li><a to="#section4">section four</a>
                <ul>
                    <li><a to="#section4-1">detail page one</a></li>
                    <li><a to="#section4-2">detail page two</a></li>
                    <li><a to="#section4-3">detail page three</a></li>
                </ul></li> */}
            </ul>
            {/* <!-- #endregion site-specific navigation --> */}
        </nav>

    )

}


export default NavBar