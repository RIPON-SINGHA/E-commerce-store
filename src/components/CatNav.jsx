import { useState, useEffect } from "react";
import { Link } from "react-router";
import { API_BASE_URL } from "../utils/api";

export default function CatNav() {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getCategories() {
            setError(null);
            setIsLoading(true);

            try {
                const response = await fetch(`${API_BASE_URL}/products/categories`);

                if (!response.ok) {
                    throw new Error(
                        "Some issues occurred while fetching categories. Please try again later."
                    );
                }

                const allCategories = await response.json();

                if (!Array.isArray(allCategories)) {
                    throw new Error("Categories could not be fetched. Please refresh the page.");
                }

                setCategories(allCategories);
                
            } catch (err) {
                setError("Some issues occurred while fetching categories. Please try again later.");
                console.log(err.message);
            } finally {
                setIsLoading(false);
            }
        }

        getCategories();
    }, []);

    return (
        <nav className="category-nav" aria-label="Categories">
            {isLoading && <p className="category-status">Loading categories...</p>}

            {error && <p className="category-error">Failed to load categories.</p>}

            {!isLoading && !error && categories.length > 0 && (
                <ul className="category-list">
                    {categories.map((cat) => (
                        <li key={cat.slug}>
                            <Link to={`/products?category=${encodeURIComponent(cat.slug)}`}>
                                {cat.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    );
}
