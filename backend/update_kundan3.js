const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Kundan Choker
        const product = await Product.findOne({ id: 'kun-02' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'kun-02' },
                {
                    $set: {
                        detailImages: ['/image/Kundan Cocktail Choker 2.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Kundan Cocktail Choker not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
