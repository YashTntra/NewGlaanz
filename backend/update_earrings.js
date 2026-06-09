const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Floral Gold Jhumkis
        const product = await Product.findOne({ id: 'ear-05' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the imageUrl and detailImages
            const r = await Product.updateOne(
                { id: 'ear-05' },
                {
                    $set: {
                        imageUrl: '/image/floral-gold-jhumkis-2.png',
                        hoverImageUrl: '/image/floral-gold-jhumkis-1.png',
                        detailImages: ['/image/floral-gold-jhumkis-2.png', '/image/floral-gold-jhumkis-1.png', '/image/floral-gold-jhumkis-3.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Floral Gold Jhumkis not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
