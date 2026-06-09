const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Bridal Kundan Set
        const product = await Product.findOne({ id: 'kun-01' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the imageUrl
            const r = await Product.updateOne(
                { id: 'kun-01' },
                {
                    $set: {
                        imageUrl: '/image/Bridal Kundan Set 1.png'
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Bridal Kundan Set not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
