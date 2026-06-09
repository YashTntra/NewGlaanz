const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Royal Velvet Bangle Mix
        const product = await Product.findOne({ id: 'ban-05' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ban-05' },
                {
                    $set: {
                        imageUrl: '/image/royal-velvet-bangle-mix-box.png',
                        hoverImageUrl: '/image/royal-velvet-bangle-mix.png',
                        detailImages: ['/image/royal-velvet-bangle-mix-box.png', '/image/royal-velvet-bangle-mix.png', '/Videos/royal-velvet-bangle-mix-video.mp4']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Royal Velvet Bangle Mix not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
