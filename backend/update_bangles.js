const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Oxidized Tribal Bangles
        const product = await Product.findOne({ id: 'ban-04' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ban-04' },
                {
                    $set: {
                        detailImages: ['/image/Oxidized Tribal Bangles.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Oxidized Tribal Bangles not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
