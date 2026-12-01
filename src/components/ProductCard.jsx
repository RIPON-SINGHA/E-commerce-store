import { Link } from "react-router"

export default function ProductCard({product}){
    return (
        <article>
            <Link to={`/products/${product.id}`}>
                <img src={product.thumbnail} alt={product.title} loading="lazy"/>
                <h2>{product.title}</h2>
            </Link>

            <p>★{Math.trunc(product.rating * 10) / 10}</p>

            <p>${product.price} on {product.discountPercentage.toFixed(0)}% off</p>

            <button>Add to cart</button>
            <button aria-label="add to wishlish">♡</button>
        </article>
    )
}
