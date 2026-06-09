const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find ear-03
        const product = await Product.findOne({ id: 'ear-03' });
        if (product) {
            console.log('Found product:', product.name);

            // Update to URL-safe paths and 3 images
            const r = await Product.updateOne(
                { id: 'ear-03' },
                {
                    $set: {
                        imageUrl: '/image/oxidized-tribal-studs-1.png',
                        hoverImageUrl: '/image/oxidized-tribal-studs-2.png',
                        detailImages: ['/image/oxidized-tribal-studs-1.png', '/image/oxidized-tribal-studs-2.png', '/image/oxidized-tribal-studs-3.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('ear-03 not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
