const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Heritage Drop Earrings (ear-04)
        const heritageResult = await Product.updateOne(
            { id: 'ear-04' },
            {
                $set: {
                    imageUrl: '/image/heritage-drop-earrings-box.jpg',
                    hoverImageUrl: '/image/heritage-drop-earrings.png',
                    detailImages: ['/image/heritage-drop-earrings-box.jpg', '/image/heritage-drop-earrings.png', '/Videos/Heritage Drop Earrings video.mp4']
                }
            }
        );
        console.log('Heritage Drop Earrings Update result:', heritageResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
