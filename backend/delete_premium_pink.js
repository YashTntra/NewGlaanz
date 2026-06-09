const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function findAndDelete() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Search for the product using regex
        const products = await Product.find({ name: /Premium Pink/i });
        if (products.length > 0) {
            console.log('Found product(s):', products.map(p => p.name));
            for (const p of products) {
                console.log(`Deleting ${p.name} with id: ${p.id}`);
                const r = await Product.deleteOne({ _id: p._id });
                console.log('Delete result:', r);
            }
        } else {
            console.log('Premium Pink product not found in DB.');
        }
    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

findAndDelete();
