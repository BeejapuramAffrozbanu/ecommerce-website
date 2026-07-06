function Cart({ cart }) {
  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="border p-2 mb-2">
            {item.name} - ₹{item.price}
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;

