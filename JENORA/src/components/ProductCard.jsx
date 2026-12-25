import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";


export default function ProductCard({ product }){
    const {addToCart, cartItems } = useCart();
    const productToCart = cartItems.find((item) => item.Id === product.id )


    const productQuantityLabel = productToCart ? `{${productToCart.quantity}` : "";
    return(
         <div className="product-card" >
                    <img src={product.image} className="product-card-image" alt={product.name} />
                    <div className="product-image-content">
                        <h3 className="product-card-name">{product.name}</h3>
                        <p className="product-card-price">${product.price}</p>
                        <div>
                            <Link className="btn btn-secondary" to={`/products/${product.id}`}>View Details</Link> < brt />
                            <button className="btn btn-primary" onClick={() => addToCart(product.id)}>Add to Cart {productQuantityLabel}</button>
                        </div>

                    </div>
                </div>
    );
}