const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Polki Statement Set
        const product = await Product.findOne({ id: 'neck-08' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'neck-08' },
                {
                    $set: {
                        detailImages: ['/image/mala 1.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Polki Statement Set not found?');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
