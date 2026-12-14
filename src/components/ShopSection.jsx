import { useState } from "react";
import { useNavigate } from "react-router";
import { formatPrice } from "../utils/priceFormattter.js";

export default function ShopSection({ prod }) {
    const [mainImage, setMainImage] = useState(prod.images?.[0] ?? prod.thumbnail);
    const details = [
        { label: "Brand", value: prod.brand },
        { label: "Availability", value: prod.availabilityStatus },
        { label: "Warranty", value: prod.warrantyInformation },
        { label: "Shipping", value: prod.shippingInformation },
        { label: "Return policy", value: prod.returnPolicy },
        { label: "Weight", value: prod.weight },
    ].filter((detail) => detail.value);

    const navigate = useNavigate();

    function handleBuyClick(path) {
        navigate(`/${path}`);
    }

    const discount = Math.round(prod.discountPercentage);


    const dimensionsText = prod.dimensions
        ? `${prod.dimensions.width}W × ${prod.dimensions.height}H × ${prod.dimensions.depth}D`
        : undefined;

    return (
        <section className="shop-section">
            <div className="product-media">
                <img src={mainImage} alt={prod.title} className="product-main-image" />
                <ul className="product-image-list">
                    {prod.images?.map((pic, idx) => (
                        <li className="product-other-images" key={idx}>
                            <button
                                className="image-button"
                                onClick={() => setMainImage(pic)}
                                aria-label={`show image ${idx + 1}`}
                                type="button"
                                aria-pressed={pic === mainImage}
                            >
                                <img src={pic} alt="" className="product-browse-image" />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="product-info">
                <h1 className="product-hero-title">{prod.title}</h1>
                <p className="product-description">{prod.description}</p>

                <div className="product-value-info">
                    <span className="product-price">{formatPrice(prod.price)}</span>
                    {discount > 0 && (
                        <span className="product-discount-rate">{`${discount}% off`}</span>
                    )}
                </div>

                <div className="product-more-details">
                    {details.length > 0 && (
                        <dl className="product-info-list">
                            {details.map((detail) => (
                                <div key={detail.label} className="product-info-wrapper">
                                    <dt className="info-label">{detail.label}</dt>
                                    <dd className="info-value">{detail.value}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </div>

                {dimensionsText && (
                    <div className="product-dimension">
                        <dt className="dimension-title">Dimensions:</dt>
                        <dd className="dimension-value">{dimensionsText}</dd>
                    </div>
                )}


                <div className="shop-section-action">
                    <button
                        className="shop-section-buttons"
                        onClick={() => handleBuyClick("Checkout")}
                    >
                        Buy Now
                    </button>
                    <button
                        className="shop-section-buttons"
                        onClick={() => alert(`${prod.title} added to cart`)}
                    >
                        Add to cart
                    </button>
                </div>
            </div>
        </section>
    );
}
