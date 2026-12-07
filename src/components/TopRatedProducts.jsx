import { Link } from "react-router";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "../utils/api";

export default function TopRatedProducts() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getTopRatedProducts() {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(
                    `${API_BASE_URL}/products?sortBy=rating&order=desc&limit=15`
                );

                if (!response.ok) {
                    throw new Error("Some issues occurred. data couldn't load properly.");
                }

                const data = await response.json();
                const topRatedProducts = data.products;

                if (!Array.isArray(topRatedProducts)) {
                    throw new Error("Server could not handle the proper data");
                }

                setProducts(topRatedProducts);
            } catch (err) {
                setError("some issues occurred. please try again later");
                console.log(err.message);
            } finally {
                setIsLoading(false);
            }
        }

        getTopRatedProducts();
    }, []);

    let topRatedSectionContent;

    if (isLoading) {
        topRatedSectionContent = <p>Data is loading</p>;
    } else if (error) {
        topRatedSectionContent = <p>{error}</p>;
    } else {
        topRatedSectionContent = (
            <ul className="top-rated-product-wrapper">
                <h2 className="top-rated-product-heading">Top rated products</h2>
                <div className="top-rated-product-list-container">
                    {products.map((prod) => (
                        <li key={prod.id} className="top-rated-product-card">
                            <Link to={`/products/${prod.id}`} className="product-link">
                                <img
                                    src={prod.thumbnail}
                                    alt={prod.title}
                                    className="top-rated-product-poster"
                                    loading="lazy"
                                />
                            </Link>
                        </li>
                    ))}
                </div>
            </ul>
        );
    }

    return topRatedSectionContent;
}
