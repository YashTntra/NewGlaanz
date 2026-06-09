const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const products = [
    { id: 'neck-01', name: 'POLKI Necklaces', category: 'Necklaces', price: 4599, description: 'Inspired by Rajputana royalty.', imageUrl: '/image/polki-necklaces-1.png', hoverImageUrl: '/image/polki-necklaces-2.png', detailImages: ['/image/polki-necklaces-1.png', '/image/polki-necklaces-2.png'] },
    { id: 'neck-02', name: 'Antique Peacock Rani Haar', category: 'Necklaces', price: 3200, description: 'Traditional long necklace featuring exquisite peacock motifs and an antique gold matte finish.', imageUrl: '/image/victorian-emerald-string-2.png', hoverImageUrl: '/image/victorian-emerald-string-2.png' },
    { id: 'neck-03', name: 'Victorian Emerald String', category: 'Necklaces', price: 2850, description: 'Deep green emerald cut.', imageUrl: '/image/polki-necklaces-1.png' },
    { id: 'neck-04', name: 'Jaipur Meenakari Set', category: 'Necklaces', price: 3100, description: 'Hand-painted enamel work.', imageUrl: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800' },
    { id: 'neck-05', name: 'Temple Gold Choker', category: 'Necklaces', price: 2900, description: 'Divine antique finish.', imageUrl: 'https://images.unsplash.com/photo-1629114266200-c16449519985?auto=format&fit=crop&q=80&w=800' },
    { id: 'neck-06', name: 'Oxidized Tribal Mala', category: 'Necklaces', price: 1800, description: 'Bohemian Jaipur vibes.', imageUrl: '/image/oxidized-tribal-studs-1.png', hoverImageUrl: '/image/oxidized-tribal-studs-1.png', detailImages: ['/image/oxidized-tribal-studs-1.png', '/image/oxidized-tribal-studs-1.png'] },
    { id: 'neck-08', name: 'Polki Statement Set', category: 'Necklaces', price: 4200, description: 'Heritage uncut stones.', imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800' },
    { id: 'neck-09', name: 'Festive Gold String', category: 'Necklaces', price: 2400, description: 'Elegant daily grace.', imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800' },
    { id: 'ear-01', name: 'Classic Jhumka Shine', category: 'Temple', price: 1250, description: 'Gold plated bells.', imageUrl: '/image/classic-jhumka-shine-1.jpg', hoverImageUrl: '/image/classic-jhumka-shine-1.jpg', detailImages: ['/image/classic-jhumka-shine-1.jpg', '/image/classic-jhumka-shine-3.png'] },
    { id: 'ear-02', name: 'Celestial Chandbalis', category: 'American Diamond', price: 1899, description: 'Moon shaped brilliance.', imageUrl: '/image/celestial-chandbalis-1.png', hoverImageUrl: '/image/celestial-chandbalis-1.png', detailImages: ['/image/celestial-chandbalis-1.png', '/image/celestial-chandbalis-3.png'] },
    { id: 'ear-03', name: 'Oxidized Tribal Studs', category: 'Oxidized', price: 450, description: 'Minimalist tribal work.', imageUrl: '/image/oxidized-tribal-studs-1.png', hoverImageUrl: '/image/oxidized-tribal-studs-2.png', detailImages: ['/image/oxidized-tribal-studs-1.png', '/image/oxidized-tribal-studs-2.png', '/image/oxidized-tribal-studs-3.png'] },
    { id: 'ear-04', name: 'Heritage Drop Earrings', category: 'Kundan', price: 1400, description: 'Regal kundan drops.', imageUrl: 'https://images.unsplash.com/photo-1629114266200-c16449519985?auto=format&fit=crop&q=80&w=800' },
    { id: 'ear-05', name: 'Floral Gold Jhumkis', category: 'Bangles', price: 950, description: 'Daily wear charm.', imageUrl: '/image/floral-gold-jhumkis-2.png', hoverImageUrl: '/image/floral-gold-jhumkis-1.png', detailImages: ['/image/floral-gold-jhumkis-2.png', '/image/floral-gold-jhumkis-1.png', '/image/floral-gold-jhumkis-3.png'] },
    { id: 'kun-01', name: 'Bridal Kundan Set', category: 'Kundan', price: 6200, description: 'Complete bridal look.', imageUrl: '/image/polki-necklaces-1.png' },
    { id: 'kun-02', name: 'Kundan Cocktail Choker', category: 'Kundan', price: 2999, description: 'Modern kundan style.', imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800' },
    { id: 'kun-03', name: 'Meenakari Kundan Haar', category: 'Kundan', price: 4800, description: 'A reversible masterpiece featuring hand-painted Meenakari enamel on one side and premium Kundan work on the other.', imageUrl: '/image/oxidized-tribal-mala-2.png' },
    { id: 'ring-01', name: 'Maharani Polki Ring', category: 'Rings', price: 1100, description: 'Oversized statement.', imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800' },
    { id: 'ring-02', name: 'Sparkling AD Band', category: 'Rings', price: 650, description: 'Sleek everyday band.', imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800' },
    { id: 'ban-01', name: 'Gajra Gold Bangles Set', category: 'Bangles', price: 1100, description: 'Micro-plated gold.', imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800' },
    { id: 'ban-02', name: 'Designer AD Kada Set', category: 'Bangles', price: 2100, description: 'Party wear sparkle.', imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a8a0a?auto=format&fit=crop&q=80&w=800' },
    { id: 'ban-03', name: 'Antique Temple Bangles', category: 'Bangles', price: 1800, description: 'Antique matte finish.', imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800' },
    { id: 'ban-04', name: 'Oxidized Tribal Bangles', category: 'Bangles', price: 750, description: 'Daily wear oxidized.', imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a8a0a?auto=format&fit=crop&q=80&w=800' },
    { id: 'ban-05', name: 'Royal Velvet Bangle Mix', category: 'Bangles', price: 1450, description: 'Traditional mix.', imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800' },
    { id: 'kada-01', name: 'Antique Elephant Kada', category: 'Bangles', price: 1450, description: 'Elephant head motif.', imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a8a0a?auto=format&fit=crop&q=80&w=800' }
];

const users = [
    { name: 'Admin User', email: 'admin@glaanz.com', password: 'password123', isAdmin: true },
    { name: 'Test User', email: 'user@glaanz.com', password: 'password123', isAdmin: false }
];

const importData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        await User.insertMany(users);
        await Product.insertMany(products);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
