const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Oxidized Tribal Mala (neck-06)
        const malaResult = await Product.updateOne(
            { id: 'neck-06' },
            {
                $set: {
                    imageUrl: '/image/oxidized-tribal-mala-box.png',
                    detailImages: ['/image/oxidized-tribal-mala-box.png', '/image/oxidized-tribal-mala-1.png', '/image/oxidized-tribal-mala-2.png', '/Videos/oxidized-tribal-mala-video.mp4']
                }
            }
        );
        console.log('Mala Update result:', malaResult);

        // Update Bridal Kundan Layer (neck-07)
        const bridalResult = await Product.updateOne(
            { id: 'neck-07' },
            {
                $set: {
                    imageUrl: '/image/bridal-kundan-layer-box.png',
                    detailImages: ['/image/bridal-kundan-layer-box.png', '/image/bridal-kundan-layer.jpg', '/Videos/bridal-kundan-layer-video.mp4']
                }
            }
        );
        console.log('Bridal Kundan Layer Update result:', bridalResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
