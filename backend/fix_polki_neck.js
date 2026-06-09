const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Remove from neck-08 (Polki Statement Set)
        await Product.updateOne(
            { id: 'neck-08' },
            { $set: { detailImages: ['/image/mala 1.png'] } }
        );
        console.log('Fixed neck-08');

        // Add to neck-01 (POLKI Necklaces / Royal Heritage Choker)
        await Product.updateOne(
            { id: 'neck-01' },
            { $set: { detailImages: ['/image/POLKI Necklaces.png'] } }
        );
        console.log('Fixed neck-01');

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
