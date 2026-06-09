const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Gajra Gold Bangles Set
        const product = await Product.findOne({ id: 'ban-01' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ban-01' },
                {
                    $set: {
                        detailImages: ['/image/Gajra Gold Bangles Set 2.png', '/Videos/Gajra Gold Bangles Set video.mp4']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Gajra Gold Bangles Set not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
