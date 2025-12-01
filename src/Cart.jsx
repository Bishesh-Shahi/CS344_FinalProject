const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
// Defines the Cart component, which displays items added to the cart and calculates the total.
// It takes 'cart' (an array of items) and 'checkout' (a function to handle checkout) as props.
export default function Cart({ cart, checkout }) {
  let total = 0;
  // Calculates the total price of all items in the cart.
  for (let i = 0; i < cart.length; i++) {
    const current = cart[i];
    // Adds the price of the selected size for each pizza to the total.
    total += current.pizza.sizes[current.size];
  }
  return (
    <div className="cart">
      <h2>Cart</h2>
      {/* Renders a list of items currently in the cart. */}
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            <span className="size">{item.size}</span> –
            <span className="type">{item.pizza.name}</span> –
            <span className="price">{item.price}</span>
          </li>
        ))}
      </ul>
      {/* Displays the calculated total price, formatted as currency. */}
      <p>Total: {intl.format(total)}</p>
      {/* Checkout button, which triggers the 'checkout' function when clicked. */}
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}
