const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Maharani Polki Ring (ring-01)
        const ringResult = await Product.updateOne(
            { id: 'ring-01' },
            {
                $set: {
                    hoverImageUrl: '/image/maharani-polki-ring.png'
                }
            }
        );
        console.log('Maharani Polki Ring Update result:', ringResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
