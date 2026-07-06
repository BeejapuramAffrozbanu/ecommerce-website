import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home({ addToCart }) {
  return (
    <div className="container mt-4">
      <h2 className="text-center">Featured Products</h2>

      <div className="row mt-4">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            price={item.price}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;

