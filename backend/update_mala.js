const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Oxidized Tribal Mala
        const product = await Product.findOne({ id: 'neck-06' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the imageUrl and detailImages
            const r = await Product.updateOne(
                { id: 'neck-06' },
                {
                    $set: {
                        imageUrl: '/image/Oxidized Tribal Mala 1.png',
                        detailImages: ['/image/Oxidized Tribal Mala 2.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Oxidized Tribal Mala not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
