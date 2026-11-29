import { Link } from "react-router";

function Header() {
    return (
        <header className="app-header">
            <Link to="/">E-commerce store</Link>
            <nav className="store-navbar">
                <ul>
                    <li>
                        <Link to="/cart">Cart</Link>
                    </li>
                    <li>
                        <Link to="/orders">My Orders</Link>
                    </li>

                    <li>
                        <Link to="/login">Login / Sign up</Link>
                    </li>

                    <li>
                        <Link to="/wishlist">Wishlist</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;