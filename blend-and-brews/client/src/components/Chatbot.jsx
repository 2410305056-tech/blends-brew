import { useState } from 'react';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';
import './Chatbot.css';

const RESPONSES = {
    greeting: `Hey there! ☕ Welcome to Blend & Brews!\n\nHow can I help you today?\n• ☕ Suggest a coffee\n• 📋 Show menu\n• 🕐 Opening hours\n• 📍 Location`,
    coffee: `Based on your mood, I'd recommend:\n\n😊 Happy → Vanilla Latte\n😌 Relaxed → Cold Brew Classic\n🔥 Energetic → Signature Espresso\n🍫 Indulgent → Café Mocha\n❄️ Chill → Iced Peach Tea\n\nVisit our menu for more! /menu`,
    menu: `Check out our full menu here! 📋\n\n☕ Coffee Selections\n🍽️ Food & Cuisine\n🍰 Pastries & Desserts\n🥤 Fresh Beverages\n\nVisit /menu to see all items & order online!`,
    hours: `🕐 Our Hours:\n\nMon – Fri: 7:00 AM – 10:00 PM\nSaturday: 8:00 AM – 11:00 PM\nSunday: 8:00 AM – 10:00 PM\n\n📍 Premium Location, Bangalore`,
    order: `To place an order:\n\n1. Visit our /menu page\n2. Add items to your cart\n3. Apply any coupon you have\n4. Checkout!\n\nOr WhatsApp us directly! 📱`,
    default: `I'm not sure about that, but I can help with:\n• ☕ Coffee suggestions\n• 📋 Menu info\n• 🕐 Opening hours\n• 🛒 How to order`,
};

function getResponse(msg) {
    const lower = msg.toLowerCase();
    if (/hi|hello|hey|greetings/.test(lower)) return RESPONSES.greeting;
    if (/coffee|recommend|suggest|mood/.test(lower)) return RESPONSES.coffee;
    if (/menu|food|drink|eat/.test(lower)) return RESPONSES.menu;
    if (/hour|time|open|close|when/.test(lower)) return RESPONSES.hours;
    if (/order|buy|cart|checkout/.test(lower)) return RESPONSES.order;
    return RESPONSES.default;
}

export default function Chatbot() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: RESPONSES.greeting },
    ]);
    const [input, setInput] = useState('');

    const send = () => {
        if (!input.trim()) return;
        const userMsg = { type: 'user', text: input };
        const botMsg = { type: 'bot', text: getResponse(input) };
        setMessages(prev => [...prev, userMsg, botMsg]);
        setInput('');
    };

    return (
        <div className="chatbot-wrap">
            {open && (
                <div className="chatbot-panel">
                    <div className="chatbot-header">
                        <div>
                            <div className="chatbot-title">Café Assistant</div>
                            <div className="chatbot-subtitle">Always here to help ☕</div>
                        </div>
                        <button onClick={() => setOpen(false)}><FiX size={18} /></button>
                    </div>
                    <div className="chatbot-messages">
                        {messages.map((m, i) => (
                            <div key={i} className={`chat-msg ${m.type}`}>
                                <div className="chat-bubble">{m.text}</div>
                            </div>
                        ))}
                    </div>
                    <div className="chatbot-input">
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && send()}
                            placeholder="Ask me anything..."
                        />
                        <button onClick={send}><FiSend size={16} /></button>
                    </div>
                </div>
            )}
            <button className="chatbot-fab" onClick={() => setOpen(!open)} aria-label="Chat">
                {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
            </button>
        </div>
    );
}
