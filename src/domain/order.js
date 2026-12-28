import { totalPrice } from "./cart.js";

const WHATSAPP_NUMBER = "256701168170";

export const formatPrice = (amount) => `UGX ${new Intl.NumberFormat("en-US").format(amount)}`;

export const whatsAppLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const productQuestion = (product) =>
  product
    ? `Hello, I want this bag: ${product.name}.`
    : "Hello, I want to order a bag from 2FM BAGSTORE.";

export function orderMessage(cart, customerName) {
  const name = customerName.trim();
  const greeting = name
    ? `Hello 2FM BAGSTORE, this is ${name}. I want to place this order:`
    : "Hello 2FM BAGSTORE, I want to place this order:";
  const lines = cart.map(
    (item) => `- ${item.name} x${item.quantity} (${formatPrice(item.price * item.quantity)})`
  );

  return `${greeting}\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(
    totalPrice(cart)
  )}\n\nPlease confirm availability and delivery details.`;
}
