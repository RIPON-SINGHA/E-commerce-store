import { Link } from "react-router";
import cartIcon from "../assets/shopping-cart-icon.svg";
import wishlistIcon from "../assets/wishlist-icon.svg";
import logo from "../assets/site-logo+name.svg";
import loginAvatar from "../assets/login-avatar.svg";
import { useState } from "react";
import { useNavigate } from "react-router";
function Header() {
    const [inputText, setInputText] = useState("");
    const navigate = useNavigate()

    const handleSearch = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        navigate(`/products?search=${encodeURIComponent(inputText.trim())}`)
    };

    return (
        <header className="app-header">
            <Link to="/" className="site-logo">
                <img src={logo} alt="site-home" className="logo" />
            </Link>

            <form className="search-form" onSubmit={handleSearch}>
                <label htmlFor="product-search" className="visually-hidden">
                    Search your product
                </label>
                <input
                    type="search"
                    id="product-search"
                    name="product-search-input"
                    placeholder="Search your product"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />

                <button className="submit-query-btn" type="submit">
                    Search
                </button>
            </form>

            <nav className="store-navbar" aria-label="Account">
                <ul className="account-links">
                    <li>
                        <Link to="/cart" className="cart-button">
                            <img src={cartIcon} alt="cart" height={30} width={30} />
                        </Link>
                    </li>

                    <li>
                        <Link to="/wishlist" className="wishlist-btn">
                            <img src={wishlistIcon} alt="wishlist" height={30} width={30} />
                        </Link>
                    </li>

                    <li>
                        <Link to="/login" className="login-btn">
                            <img src={loginAvatar} alt="login" height={30} width={30} />
                            <span>Login</span>
                        </Link>
                    </li>
                </ul>
            </nav>

            <Link to="/orders" className="orders">
                Orders
            </Link>

            <nav className="category-nav" aria-label="Categories">
                <ul className="category-list">
                    <li>
                        <Link to="/products?category=beauty">Beauty</Link>
                    </li>

                    <li>
                        <Link to="/products?category=fragrances">Fragrances</Link>
                    </li>

                    <li>
                        <Link to="/products?category=furniture">Furniture</Link>
                    </li>

                    <li>
                        <Link to="/products?category=groceries">Groceries</Link>
                    </li>

                    <li>
                        <Link to="/products?category=smartphones">Smartphones</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
