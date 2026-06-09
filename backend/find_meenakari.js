const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function findProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Search for products with "Meenakari" in the name
        const products = await Product.find({ name: /Meenakari/i }).lean();
        if (products.length > 0) {
            fs.writeFileSync('meenakari_output.json', JSON.stringify(products, null, 2));
            console.log(`Found ${products.length} products. Dumped to meenakari_output.json`);
        } else {
            // Try "Kundan Studs"
            const products2 = await Product.find({ name: /Kundan Studs/i }).lean();
            fs.writeFileSync('meenakari_output.json', JSON.stringify(products2, null, 2));
            console.log(`Found ${products2.length} Kundan Studs products.`);
        }
    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

findProduct();
