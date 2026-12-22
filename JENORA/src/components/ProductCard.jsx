import { Link } from "react-router-dom";
export default function ProductCard({ product }){
    return(
         <div className="product-card" >
                    <img src={product.image} className="product-card-image" alt={product.name} />
                    <div className="product-image-content">
                        <h3 className="product-card-name">{product.name}</h3>
                        <p className="product-card-price">${product.price}</p>
                        <div>
                            <Link className="btn btn-secondary">View Details</Link> < brt />
                            <button className="btn btn-primary">Add to Cart</button>
                        </div>

                    </div>
                </div>
    );
}