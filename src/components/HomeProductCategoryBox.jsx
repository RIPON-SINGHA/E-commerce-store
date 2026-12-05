import { Link } from "react-router";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "../utils/api.js";

export default function HomeProductCategoryBox({ slug, name }) {
    const [products, setPorducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getProducts() {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(`${API_BASE_URL}/products/category/${slug}?limit=4`);

                if (!response.ok) {
                    throw new Error("Some issues occured. data couldn't load properly.");
                }

                const data = await response.json();
                const fetchedProducts = data.products;

                if (!Array.isArray(fetchedProducts)) {
                    throw new Error("Server could not hand the proper data");
                }

                setPorducts(fetchedProducts);
            } catch (err) {
                setError(err.message);
                console.error("Some erroes occured. please try again later!");
            } finally {
                setIsLoading(false);
            }
        }

        getProducts();
    }, []);

    let homePageContent;
    if (isLoading) {
        homePageContent = <p>Data is loading</p>;
    } else if (error) {
        homePageContent = <p>{error}</p>;
    } else {
        homePageContent = (
            <section className="product-category-box">
                <h2 className="cat-name">{name}</h2>

                <ul className="product-list">
                    {products.map((product) => (
                        <li className="product-card" key={product.id}>
                            <Link to={`/products/${product.id}`}>
                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="product-poster"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link to={`/products?category=${slug}`}> See all </Link>
            </section>
        );
    }

    return  homePageContent ;
}
