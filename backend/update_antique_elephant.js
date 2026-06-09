const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Antique Elephant Kada
        const product = await Product.findOne({ id: 'kada-01' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'kada-01' },
                {
                    $set: {
                        detailImages: ['/image/Antique Elephant Kada.jpg', '/Videos/Antique Elephant Kada video.mp4']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Antique Elephant Kada not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
