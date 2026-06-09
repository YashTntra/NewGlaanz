const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Remove from Bridal Kundan Layer
        await Product.updateOne(
            { id: 'neck-07' },
            { $set: { detailImages: ['/image/Bridal Kundan Layer.jpg'] } }
        );
        console.log('Fixed Bridal Kundan Layer');

        // Add to Polki Statement Set as second image
        await Product.updateOne(
            { id: 'neck-08' },
            { $set: { detailImages: ['/image/mala 1.png', '/image/POLKI Necklaces.png'] } }
        );
        console.log('Fixed Polki Statement Set');

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
