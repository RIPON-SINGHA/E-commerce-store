export default function ShopSectionSkeleton() {
    return (
        <section>
            <div className="shop-section skeleton skeleton-shop-section">
                <div className="product-media skeleton skeleton-product-media"></div>
                <div className="product-image-list skeleton skeleton-product-image-list"></div>
            </div>

            <div className="product-info skeleton skeleton-product-info">
                <div className="product-title-desc skeleton"></div>
                <div className="product-value-info skeleton skeleton-product-value-info"></div>
                <div className="prodcut-more-details skeleton skeleton-product-more-details"></div>
                <div className="shop-section-buttons skeleton skeleton-shop-section-button"></div>
                <div className="shop-section-buttons skeleton skeleton-shop-section-button"></div>
            </div>
        </section>
    )
}