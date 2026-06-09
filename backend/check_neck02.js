const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function checkProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        const product = await Product.findOne({ id: 'neck-02' }).lean();
        if (product) {
            fs.writeFileSync('neck02_output.json', JSON.stringify(product, null, 2));
            console.log('Dumped neck-02 to neck02_output.json');
        } else {
            console.log('neck-02 not found.');
        }
    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

checkProduct();
