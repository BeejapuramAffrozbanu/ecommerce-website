function ProductCard({ name, price, addToCart }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100">
        <div className="card-body text-center">
          <h5>{name}</h5>
          <p>₹{price}</p>

          <button
            className="btn btn-primary"
            onClick={() => addToCart({ name, price })}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

