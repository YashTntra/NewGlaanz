const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Sparkling AD Band
        const product = await Product.findOne({ id: 'ring-02' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ring-02' },
                {
                    $set: {
                        detailImages: ['/Videos/Sparkling AD Band video.mp4', '/image/Sparkling AD Band 1.png', '/image/Sparkling AD Band 2.png', '/image/Sparkling AD Band 3.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Sparkling AD Band not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
