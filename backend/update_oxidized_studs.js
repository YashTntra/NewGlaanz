const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Oxidized Tribal Studs
        const product = await Product.findOne({ id: 'ear-03' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ear-03' },
                {
                    $set: {
                        detailImages: ['/image/oxidized-tribal-studs-1.png', '/Videos/Oxidized Tribal Studs video.mp4', '/image/oxidized-tribal-studs-1.png', '/image/oxidized-tribal-studs-1.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Oxidized Tribal Studs not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
