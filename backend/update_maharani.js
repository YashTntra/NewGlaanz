const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Maharani Polki Ring
        const product = await Product.findOne({ id: 'ring-01' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ring-01' },
                {
                    $set: {
                        detailImages: ['/image/Maharani Polki Ring.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Maharani Polki Ring not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
