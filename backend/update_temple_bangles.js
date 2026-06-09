const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Antique Temple Bangles
        const product = await Product.findOne({ id: 'ban-03' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ban-03' },
                {
                    $set: {
                        imageUrl: '/image/antique-temple-bangles-box.png',
                        detailImages: ['/image/antique-temple-bangles-box.png', '/image/antique-temple-bangles.jpg', '/Videos/antique-temple-bangles-video.mp4']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Antique Temple Bangles not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
