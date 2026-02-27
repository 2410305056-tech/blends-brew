require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const Review = require('./models/Review');

const menuItems = [
    // ─── Coffee ───
    { name: 'Signature Espresso', description: 'Double shot, Ethiopian single-origin with rich crema', price: 180, category: 'coffee', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=450&fit=crop', chefRecommended: true, tags: ['hot', 'strong'] },
    { name: 'Luxury Cappuccino', description: 'Silky microfoam with cocoa dust and latte art', price: 220, category: 'coffee', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=450&fit=crop', chefRecommended: true, tags: ['hot', 'classic'] },
    { name: 'Vanilla Latte', description: 'Smooth espresso with steamed milk and Madagascar vanilla', price: 260, category: 'coffee', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=450&fit=crop', tags: ['hot', 'sweet'] },
    { name: 'Caramel Macchiato', description: 'Layered espresso with caramel drizzle and foamed milk', price: 280, category: 'coffee', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&h=450&fit=crop', tags: ['hot', 'sweet'] },
    { name: 'Cold Brew Classic', description: 'Slow-steeped 18-hour cold brew, smooth and bold', price: 240, category: 'coffee', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=450&fit=crop', chefRecommended: true, tags: ['cold', 'strong'] },
    { name: 'Café Mocha', description: 'Rich Belgian chocolate blended with espresso and cream', price: 300, category: 'coffee', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600&h=450&fit=crop', tags: ['hot', 'chocolate'] },

    // ─── Food ───
    { name: 'Truffle Penne Pasta', description: 'Al dente penne with truffle cream sauce and parmesan', price: 420, category: 'food', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&h=450&fit=crop', chefRecommended: true, tags: ['pasta', 'truffle'] },
    { name: 'Grilled Panini', description: 'Artisan sourdough with mozzarella, pesto, and sun-dried tomatoes', price: 320, category: 'food', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&h=450&fit=crop', tags: ['sandwich', 'grilled'] },
    { name: 'Mediterranean Salad', description: 'Fresh greens, feta, olives, cherry tomatoes with balsamic', price: 280, category: 'food', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=450&fit=crop', tags: ['healthy', 'fresh'] },
    { name: 'English Breakfast', description: 'Classic full breakfast with eggs, toast, beans, and sausage', price: 380, category: 'food', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&h=450&fit=crop', tags: ['breakfast', 'hearty'] },
    { name: 'Chicken Caesar Wrap', description: 'Grilled chicken, romaine, parmesan in a herb tortilla', price: 340, category: 'food', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=450&fit=crop', tags: ['wrap', 'chicken'] },

    // ─── Pastries ───
    { name: 'Chocolate Eclair', description: 'French choux pastry filled with cream and chocolate ganache', price: 180, category: 'pastry', image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&h=450&fit=crop', tags: ['chocolate', 'french'] },
    { name: 'New York Cheesecake', description: 'Creamy classic cheesecake with graham cracker crust', price: 260, category: 'pastry', image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600&h=450&fit=crop', chefRecommended: true, tags: ['dessert', 'classic'] },
    { name: 'Butter Croissant', description: 'Flaky French croissant with premium European butter', price: 150, category: 'pastry', image: 'https://images.unsplash.com/photo-1549903072-7e6e0bedb7fb?w=600&h=450&fit=crop', tags: ['breakfast', 'french'] },
    { name: 'Tiramisu', description: 'Italian classic with mascarpone, espresso-soaked ladyfingers', price: 320, category: 'pastry', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=450&fit=crop', chefRecommended: true, tags: ['italian', 'coffee'] },
    { name: 'Belgian Brownie', description: 'Fudgy dark chocolate brownie with walnut chunks', price: 200, category: 'pastry', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=450&fit=crop', tags: ['chocolate', 'nutty'] },

    // ─── Beverages ───
    { name: 'Fresh Orange Juice', description: 'Freshly squeezed premium oranges', price: 180, category: 'beverage', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&h=450&fit=crop', tags: ['fresh', 'healthy'] },
    { name: 'Iced Peach Tea', description: 'Chilled peach-infused black tea with honey', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=450&fit=crop', tags: ['cold', 'tea'] },
    { name: 'Hot Chocolate Supreme', description: 'Belgian chocolate with whipped cream and marshmallows', price: 240, category: 'beverage', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&h=450&fit=crop', tags: ['hot', 'chocolate'] },
    { name: 'Berry Smoothie', description: 'Blueberry, strawberry, banana blended with yogurt', price: 260, category: 'beverage', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=450&fit=crop', tags: ['cold', 'healthy'] },
    { name: 'Classic Lemonade', description: 'Fresh-squeezed lemons with mint and sparkling water', price: 160, category: 'beverage', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&h=450&fit=crop', tags: ['cold', 'refreshing'] },
];

const reviews = [
    { rating: 5, comment: 'Absolutely stunning cafe! The cappuccino is the best I\'ve ever had. Will be coming back every week.' },
    { rating: 5, comment: 'The ambiance is perfect for a quiet afternoon. Their tiramisu is to die for!' },
    { rating: 4, comment: 'Great coffee and amazing pastries. The staff is incredibly friendly and attentive.' },
    { rating: 5, comment: 'A hidden gem in Bangalore! The truffle pasta is absolutely divine.' },
    { rating: 4, comment: 'Beautiful interiors and excellent coffee. Slightly pricey but worth every rupee.' },
    { rating: 5, comment: 'Best cafe experience in the city. The cold brew is smooth perfection.' },
];

async function seed() {
    try {
        await connectDB();
        console.log('🗑️  Clearing existing data...');
        await Promise.all([User.deleteMany({}), MenuItem.deleteMany({}), Review.deleteMany({})]);

        console.log('👤 Creating admin user...');
        const admin = await User.create({
            name: 'Admin', email: 'admin@blendandbrews.com', password: 'admin123', role: 'admin',
        });

        const demoUser = await User.create({
            name: 'Coffee Lover', email: 'user@blendandbrews.com', password: 'user123', role: 'user', loyaltyPoints: 250,
        });

        console.log('☕ Seeding menu items...');
        await MenuItem.insertMany(menuItems);

        console.log('⭐ Seeding reviews...');
        await Review.insertMany(reviews.map(r => ({ ...r, user: demoUser._id })));

        console.log('✅ Database seeded successfully!');
        console.log('   Admin: admin@blendandbrews.com / admin123');
        console.log('   User:  user@blendandbrews.com / user123');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seed failed:', err.message);
        process.exit(1);
    }
}

seed();
