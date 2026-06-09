const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Floral Gold Jhumkis (ear-05)
        const floralResult = await Product.updateOne(
            { id: 'ear-05' },
            {
                $set: {
                    hoverImageUrl: '/image/floral-gold-jhumkis-1.png'
                }
            }
        );
        console.log('Floral Gold Jhumkis Update result:', floralResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
