const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find and update the kun-03
        const product = await Product.findOne({ id: 'kun-03' });
        if (product) {
            console.log('Found product ID:', product.id);

            const r = await Product.updateOne(
                { id: 'kun-03' },
                {
                    $set: {
                        name: 'Meenakari Kundan Studs',
                        imageUrl: '/image/meenakari-kundan-studs-new.jpg'
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Meenakari product not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
