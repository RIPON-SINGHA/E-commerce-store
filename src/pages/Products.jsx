import { API_BASE_URL } from "../utils/api.js";
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { useSearchParams } from "react-router";
import ProductCardSkeleton from "../components/ProductCardSkeleton.jsx";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams] = useSearchParams();

    const searchCategory = searchParams.get("category");
    const searchQuery = searchParams.get("search");
    console.log(searchCategory)
    
    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            setError(null);

            let queryURL;

            if (searchQuery) {
                queryURL = `${API_BASE_URL}/products/search?q=${encodeURIComponent(searchQuery)}`;
            } else if (searchCategory) {
                queryURL = `${API_BASE_URL}/products/category/${searchCategory}`;
            } else {
                queryURL = `${API_BASE_URL}/products`;
            }

            try {
                const response = await fetch(queryURL);

                if (!response.ok) {
                    throw new Error("Some issues occurred please try again later!");
                }

                const data = await response.json();
                const fetchedProducts = data.products;

                if (!Array.isArray(fetchedProducts)) {
                    throw new Error("Server could not hand the proper data.");
                }

                setProducts(fetchedProducts);
            } catch (err) {
                setError("Couldn't load products. Please try again later.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, [searchCategory, searchQuery]);

    let productPageContent;

    if (loading) {
        productPageContent = (
            <>
                <p className="visually-hidden" role="status">
                    Loading Products
                </p>
                <ul className="product-browse-panel">
                    {Array.from({ length: 10 }).map((_, index) => (
                        <li key={index} className="product-instance">
                            <ProductCardSkeleton />
                        </li>
                    ))}
                </ul>
            </>
        );
    } else if (error) {
        productPageContent = <p>{error}</p>;
    } else if (products.length === 0) {
        productPageContent = <p>No Products found</p>;
    } else {
        productPageContent = (
            <ul className="product-browse-panel">
                {products.map((product) => (
                    <li key={product.id} className="product-instance">
                        <ProductCard product={product} />
                    </li>
                ))}
            </ul>
        );
    }

    let searchedTitle

    if(searchQuery) {
        searchedTitle = `Results for "${searchQuery}"`
    } else if (searchCategory) {
        searchedTitle = "Products: " + searchCategory 
    } else {
        searchedTitle = "Products"
    }

    return (
        <>
            <div className="product-page-header">
                <h1 className="page-title">
                    {searchedTitle}
                </h1>

                <button className="sort-product-btn products-help-btn">Sort</button>
                <button className="filter-products-btn products-help-btn">Filter</button>
            </div>

            {productPageContent}
        </>
    );
}
