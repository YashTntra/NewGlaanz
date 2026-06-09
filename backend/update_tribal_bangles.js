const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Oxidized Tribal Bangles (ban-04)
        const tribalBanglesResult = await Product.updateOne(
            { id: 'ban-04' },
            {
                $set: {
                    imageUrl: '/image/oxidized-tribal-bangles-box.png',
                    hoverImageUrl: '/image/oxidized-tribal-bangles.png',
                    detailImages: ['/image/oxidized-tribal-bangles-box.png', '/image/oxidized-tribal-bangles.png', '/Videos/Oxidized Tribal Bangles video.mp4']
                }
            }
        );
        console.log('Oxidized Tribal Bangles Update result:', tribalBanglesResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
