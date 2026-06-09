const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Find the Celestial Chandbalis
        const product = await Product.findOne({ id: 'ear-02' });
        if (product) {
            console.log('Found product:', product.name);

            // Update the detailImages
            const r = await Product.updateOne(
                { id: 'ear-02' },
                {
                    $set: {
                        detailImages: ['/image/celestial-chandbalis-3.png', '/Videos/Celestial Chandbalis video.mp4', '/image/celestial-chandbalis-1.png']
                    }
                }
            );
            console.log('Update result:', r);
        } else {
            console.log('Celestial Chandbalis not found in DB.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
