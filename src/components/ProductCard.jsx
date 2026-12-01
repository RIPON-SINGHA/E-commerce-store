import { Link } from "react-router";
import wishlistIcon from "../assets/wishlist-icon.svg";
import {formatPrice} from "../utils/priceFormattter.js"

export default function ProductCard({ product }) {
    let productDis = Math.floor(product.discountPercentage);
    return (
        <article className="product-wrapper">
            <Link to={`/products/${product.id}`} className="product-link">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    loading="lazy"
                    className="product-image"
                />
            </Link>
            <div className="product-title-row">
                <Link to={`/products/${product.id}`}>
                    <h2 className="product-title">{product.title}</h2>
                </Link>

                <p className="product-rating">★{Math.trunc(product.rating * 10) / 10}</p>
            </div>

            <p className="product-cost-benefit">
                <span className="product-price">{formatPrice(product.price)} </span>
                {productDis > 0 && (
                    <span className="product-discount">on {productDis}% off</span>
                )}
            </p>
            <button className="add-to-cart-btn" title="add to cart">Add to cart</button>
            <button className="add-to-wishlist-button" aria-label="add to wishlist" title="add to wishlist">
                <img src={wishlistIcon} alt="" height={20} width={20} className="wishlist-icon"/>
            </button>
        </article>
    );
}
