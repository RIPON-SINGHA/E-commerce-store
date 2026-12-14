import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "../utils/api.js";
import ShopSection from "../components/ShopSection.jsx";
import ReviewSection from "../components/ReviewSection.jsx";
import ShopSectionSkeleton from "../components/ShopSectionSkeleton.jsx";

export default function ProductDetails() {
    const { productId } = useParams();
    const [product, setProduct] = useState();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getProduct() {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(`${API_BASE_URL}/products/${productId}`);

                if (!response.ok) {
                    throw new Error("Sorry, Product could not loaded. please try again.");
                }

                const fetchedProduct = await response.json();
                setProduct(fetchedProduct);
            } catch (err) {
                setError("Product could not load. please try again.");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        }

        getProduct();
    }, [productId]);

    if (isLoading) return <p>product is loading</p>;
    if (error) return <p>{error}</p>;
    if (!product) return null;

    return (
        <>
            <ShopSection prod={product} />
            <ReviewSection review={product.reviews} rating={product.rating} />
        </>
    );
}
