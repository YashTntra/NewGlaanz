const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Classic Jhumka Shine
        const product = await Product.findOne({ id: 'ear-01' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ear-01' },
                {
                    $set: {
                        detailImages: ['/image/classic-jhumka-shine-1.jpg', '/Videos/Classic Jhumka Shine video.mp4', '/image/classic-jhumka-shine-3.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Classic Jhumka Shine not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
