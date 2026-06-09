const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function fixHover() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Unset hoverImageUrl so that ProductCard falls back to detailImages[0]
        const r = await Product.updateOne(
            { id: 'neck-01' },
            { $unset: { hoverImageUrl: "" } }
        );
        console.log('Fix hover result:', r);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

fixHover();
