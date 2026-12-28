/** The order bag: a list of products with quantities. Every function returns a new list. */

export function addToCart(cart, product) {
  return cart.some((item) => item.id === product.id)
    ? changeQuantity(cart, product.id, 1)
    : [...cart, { ...product, quantity: 1 }];
}

/** Items that reach zero leave the bag. */
export function changeQuantity(cart, productId, change) {
  return cart
    .map((item) => (item.id === productId ? { ...item, quantity: item.quantity + change } : item))
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(cart, productId) {
  return cart.filter((item) => item.id !== productId);
}

export const countItems = (cart) => cart.reduce((total, item) => total + item.quantity, 0);

export const totalPrice = (cart) =>
  cart.reduce((total, item) => total + item.price * item.quantity, 0);
