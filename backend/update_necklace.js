const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find neck-01
        const product = await Product.findOne({ id: 'neck-01' });
        if (product) {
            console.log('Found product:', product.name);

            // Update to Polki Necklaces and set correct images
            const r = await Product.updateOne(
                { id: 'neck-01' },
                {
                    $set: {
                        name: 'POLKI Necklaces',
                        imageUrl: '/image/polki-necklaces-1.png',
                        hoverImageUrl: '/image/polki-necklaces-2.png',
                        detailImages: ['/image/polki-necklaces-1.png', '/image/polki-necklaces-2.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('neck-01 not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
