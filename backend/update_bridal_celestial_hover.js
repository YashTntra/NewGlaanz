const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Bridal Kundan Layer (neck-07)
        const bridalResult = await Product.updateOne(
            { id: 'neck-07' },
            {
                $set: {
                    hoverImageUrl: '/image/bridal-kundan-layer.jpg',
                    detailImages: ['/image/bridal-kundan-layer-box.png', '/image/bridal-kundan-layer.jpg', '/Videos/bridal-kundan-layer-video.mp4']
                }
            }
        );
        console.log('Bridal Kundan Layer Update result:', bridalResult);

        // Update Celestial Chandbalis (ear-02)
        const celestialResult = await Product.updateOne(
            { id: 'ear-02' },
            {
                $set: {
                    hoverImageUrl: '/image/celestial-chandbalis-1.png',
                    detailImages: ['/image/celestial-chandbalis-3.png', '/image/celestial-chandbalis-1.png', '/Videos/Celestial Chandbalis video.mp4']
                }
            }
        );
        console.log('Celestial Chandbalis Update result:', celestialResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
