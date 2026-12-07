import ProductCatBox from "../components/HomeProductCategoryBox.jsx";
import TopRatedProduct from "../components/TopRatedProducts.jsx"
import { useState, useEffect } from "react";
export default function Home() {
    const chosenCategory = [
        { slug: "beauty", name: "Beauty" },
        { slug: "furniture", name: "Furniture" },
        { slug: "home-decoration", name: "Home Decoration" },
        { slug: "laptops", name: "Laptops" },
        { slug: "mens-shirts", name: "Mens Shirts" },
        { slug: "skin-care", name: "Skin Care" },
    ];
    return (
        <>
            <section className="top-rated-product-section">
                <TopRatedProduct/>
            </section>

            <div className="home-page-grid">
                {chosenCategory.map((cat) => (
                    <ProductCatBox key={cat.slug} slug={cat.slug} name={cat.name} />
                ))}
            </div>
        </>
    );
}
