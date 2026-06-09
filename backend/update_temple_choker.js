const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Temple Gold Choker
        const product = await Product.findOne({ id: 'neck-05' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the imageUrl and detailImages
            const r = await Product.updateOne(
                { id: 'neck-05' },
                {
                    $set: {
                        imageUrl: '/image/temple-gold-choker-box.png',
                        detailImages: ['/image/temple-gold-choker-box.png', '/image/temple-gold-choker-1.png', '/image/temple-gold-choker-2.png', '/Videos/temple-gold-choker-video.mp4']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Temple Gold Choker not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
