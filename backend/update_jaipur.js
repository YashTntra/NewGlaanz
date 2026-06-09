const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Jaipur Meenakari Set
        const product = await Product.findOne({ id: 'neck-04' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the imageUrl and detailImages
            const r = await Product.updateOne(
                { id: 'neck-04' },
                {
                    $set: {
                        imageUrl: '/image/Jaipur Meenakari Set 1.png',
                        detailImages: ['/image/Jaipur Meenakari Set 2.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Jaipur Meenakari Set not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
