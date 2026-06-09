const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function checkProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const product = await Product.findOne({ id: 'neck-01' });
        fs.writeFileSync('output.json', JSON.stringify(product, null, 2));
    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

checkProduct();
