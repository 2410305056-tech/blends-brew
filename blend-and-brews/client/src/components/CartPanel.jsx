import { useCart } from '../context/CartContext';
import { FiX, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import './CartPanel.css';

export default function CartPanel() {
    const { items, total, count, open, setOpen, updateQty, removeItem } = useCart();

    if (!open) return null;

    return (
        <>
            <div className="cart-overlay" onClick={() => setOpen(false)} />
            <div className="cart-panel">
                <div className="cart-header">
                    <h3>Your Order ({count})</h3>
                    <button onClick={() => setOpen(false)}><FiX size={20} /></button>
                </div>

                <div className="cart-body">
                    {items.length === 0 ? (
                        <div className="cart-empty">
                            <span className="cart-empty-icon">🛒</span>
                            <p>Your cart is empty</p>
                            <p className="cart-empty-sub">Browse our menu to add items</p>
                        </div>
                    ) : (
                        items.map(item => (
                            <div key={item._id} className="cart-item">
                                <img src={item.image || '/fallback.jpg'} alt={item.name} className="cart-item-img" />
                                <div className="cart-item-info">
                                    <div className="cart-item-name">{item.name}</div>
                                    <div className="cart-item-price">₹{item.price}</div>
                                </div>
                                <div className="cart-item-qty">
                                    <button onClick={() => updateQty(item._id, -1)}><FiMinus size={14} /></button>
                                    <span>{item.qty}</span>
                                    <button onClick={() => updateQty(item._id, 1)}><FiPlus size={14} /></button>
                                </div>
                                <button className="cart-item-remove" onClick={() => removeItem(item._id)}><FiTrash2 size={14} /></button>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total</span>
                            <span>₹{total}</span>
                        </div>
                        <button className="cart-checkout-btn" onClick={() => alert('Order placed! We will contact you shortly.')}>
                            ORDER NOW
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
