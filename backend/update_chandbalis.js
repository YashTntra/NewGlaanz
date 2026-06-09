const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find ear-02
        const product = await Product.findOne({ id: 'ear-02' });
        if (product) {
            console.log('Found product:', product.name);

            // Update to URL-safe paths and 3 images
            const r = await Product.updateOne(
                { id: 'ear-02' },
                {
                    $set: {
                        imageUrl: '/image/celestial-chandbalis-1.png',
                        hoverImageUrl: '/image/celestial-chandbalis-1.png',
                        detailImages: ['/image/celestial-chandbalis-1.png', '/image/celestial-chandbalis-3.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('ear-02 not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
