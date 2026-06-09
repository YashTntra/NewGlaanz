const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

const bestsellerIds = [
    'neck-01', 'ear-02', 'kun-03', 'ban-01',
    'neck-02', 'ring-02', 'ear-04', 'ear-01'
];

async function setBestsellers() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Verify some products exist
        const products = await Product.find({ id: { $in: bestsellerIds } });
        console.log(`Found ${products.length} matching products inside DB.`);

        const r = await Product.updateMany(
            { id: { $in: bestsellerIds } },
            { $set: { isBestseller: true } }
        );
        console.log('Update result:', r);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

setBestsellers();
