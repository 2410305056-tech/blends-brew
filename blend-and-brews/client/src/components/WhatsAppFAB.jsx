import { FaWhatsapp } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './WhatsAppFAB.css';

export default function WhatsAppFAB() {
    const { items, total } = useCart();

    const getMessage = () => {
        if (items.length === 0) return 'Hi! I want to place an order at Blend & Brews.';
        const itemList = items.map(i => `• ${i.name} x${i.qty} (₹${i.price * i.qty})`).join('%0A');
        return `Hi! I'd like to order:%0A${itemList}%0A%0ATotal: ₹${total}`;
    };

    return (
        <a
            className="whatsapp-fab"
            href={`https://wa.me/919050426493?text=${getMessage()}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
        >
            <FaWhatsapp size={26} />
        </a>
    );
}
