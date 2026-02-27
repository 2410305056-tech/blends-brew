import { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [items, setItems] = useState([]);
    const [open, setOpen] = useState(false);

    const addItem = (item) => {
        setItems(prev => {
            const existing = prev.find(i => i._id === item._id);
            if (existing) return prev.map(i => i._id === item._id ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { ...item, qty: 1 }];
        });
        toast.success(`${item.name} added to cart`);
    };

    const removeItem = (id) => setItems(prev => prev.filter(i => i._id !== id));
    const updateQty = (id, delta) => {
        setItems(prev => prev.map(i => {
            if (i._id !== id) return i;
            const newQty = i.qty + delta;
            return newQty <= 0 ? null : { ...i, qty: newQty };
        }).filter(Boolean));
    };

    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const clear = () => setItems([]);

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQty, total, count, clear, open, setOpen }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
