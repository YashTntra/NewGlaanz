const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Polki Statement Set (neck-08)
        const polkiResult = await Product.updateOne(
            { id: 'neck-08' },
            {
                $set: {
                    imageUrl: '/image/polki-statement-set-box.png',
                    hoverImageUrl: '/image/polki-statement-set-2.png',
                    detailImages: ['/image/polki-statement-set-box.png', '/image/polki-statement-set-2.png', '/Videos/polki-statement-set-video.mp4']
                }
            }
        );
        console.log('Polki Statement Set Update result:', polkiResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
