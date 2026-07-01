import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart();
  const productInCart = cartItems.find((item) => item.id === product.id);
  const productQttyLabel = productInCart ? `(${productInCart.quantity})` : "";
  return (
    <div className="product-card" key={product.id}>
      <img
        className="product-card-image"
        src={product.image}
        alt={product.name}
      />
      <div className="product-card-content">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">R$ {product.price}</p>
        <div className="product-card-actions">
          <Link className="btn btn-secondary" to={`/products/${product.id}`}>
            Ver detalhes
          </Link>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(product.id)}
          >
            Adicionar ao carrinho {productQttyLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
