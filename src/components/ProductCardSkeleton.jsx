export default function ProductCardSkeleton() {
    return (
            <article className="product-wrapper" aria-hidden="true">
                <div className="product-image skeleton skeleton-image-box"></div>

                <div className="product-title-row">
                    <div className="product-title skeleton skeleton-title-box"></div>

                    <div className="product-rating skeleton skeleton-rating-box"></div>
                </div>

                <p className="product-cost-benefit">
                    <span className="product-price skeleton skeleton-price-box"></span>
                    <span className="product-discount skeleton skeleton-discount-box"></span>
                </p>

                <div className="add-to-cart-btn skeleton skeleton-cart-btn-box"></div>
            </article>
    );
}
