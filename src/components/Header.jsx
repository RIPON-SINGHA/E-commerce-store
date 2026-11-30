import { Link } from "react-router";
import cartIcon from "../assets/shopping-cart-icon.svg";
import wishlistIcon from "../assets/wishlist-icon.svg";
import logo from "../assets/site-logo+name.svg";

function Header() {
    return (
        <header className="app-header" >
            <Link to="/" grid-area="site-logo">
                <img src={logo} alt="site-logo" />
            </Link>

            <form grid-area="search">
                <label htmlFor="product-search" className="visually-hidden">
                    Search your product
                </label>
                <input
                    type="search"
                    id="product-search"
                    name="product-search-input"
                    placeholder="Search your product"
                />

                <button className="submit-query-btn" type="submit">
                    Search
                </button>
            </form>

            <nav className="store-navbar" aria-label="Account" grid-area="account">
                <ul>
                    <li>
                        <Link to="/cart">
                            <img src={cartIcon} alt="cart" height={30} width={30} />
                        </Link>
                    </li>

                    <li>
                        <Link to="/wishlist">
                            <img src={wishlistIcon} alt="wishlist" height={30} width={30} />
                        </Link>
                    </li>

                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                </ul>
            </nav>

            <Link to="/orders" grid-area="orders">Orders</Link>

            <nav className="category-nav" aria-label="Categories" grid-area="categories">
                <ul className="category-list">
                    <li>
                        <Link to="/products?category=beauty">Beauty</Link>
                    </li>

                    <li>
                        <Link to="/products?category=frangrance">Frangrance</Link>
                    </li>

                    <li>
                        <Link to="/products?category=furniture">Furniture</Link>
                    </li>

                    <li>
                        <Link to="/products?category=groceries">Groceries</Link>
                    </li>

                    <li>
                        <Link to="/products?category=electronics">Electronics</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
