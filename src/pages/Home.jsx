import ProductCard from "../components/ProductCard";
import {getProducts} from "../data/products";

export default function Home() {
  const products = getProducts();

  return (
    <div className="page">
      <div className="home-hero">
        <h1 className="home-title">Bem Vindo(a) ao React Market!</h1>
        <p className="home-subtitle">
          Este Ecommerce é uma prova de conteito (Poc) sobre o uso do React e
          não apresenta produtos reais. Imagens meramente ilustrativas.
        </p>
      </div>
      <div className="container">
        <h2 className="page-title">Produtos disponíveis</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id}/>
          ))}
        </div>
      </div>
    </div>
  );
}
