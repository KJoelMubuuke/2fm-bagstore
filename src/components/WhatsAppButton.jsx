import { MessageCircle } from "lucide-react";
import { whatsAppLink } from "../domain/order";

function WhatsAppButton({ totalItems }) {
  const message = "Hello 2FM BAGSTORE, I need help choosing a bag.";

  return (
    <a
      className="floating-whatsapp"
      href={whatsAppLink(message)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={24} />
      {totalItems > 0 ? <span className="wa-count">{totalItems}</span> : null}
    </a>
  );
}

export default WhatsAppButton;
