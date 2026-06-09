const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Antique Peacock Rani Haar
        const product = await Product.findOne({ id: 'neck-02' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the imageUrl and detailImages
            const r = await Product.updateOne(
                { id: 'neck-02' },
                {
                    $set: {
                        imageUrl: '/image/Antique Peacock Rani Haar 1.png',
                        detailImages: ['/image/Antique Peacock Rani Haar 2.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Antique Peacock Rani Haar not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
