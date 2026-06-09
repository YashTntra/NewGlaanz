const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProduct() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update ear-01
        const result = await Product.updateOne(
            { id: 'ear-01' },
            { 
                $set: { 
                    imageUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914218/classic-jhumka-shine-3_kaxvsc.png',
                    detailImages: [
                        'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914218/classic-jhumka-shine-3_kaxvsc.png', 
                        '/image/classic-jhumka-shine-1.jpg', 
                        '/Videos/Classic Jhumka Shine video.mp4'
                    ]
                } 
            }
        );

        console.log(`Updated ear-01 matched: ${result.matchedCount}, modified: ${result.modifiedCount}`);

    } catch (err) {
        console.error('Error updating DB:', err);
    } finally {
        process.exit(0);
    }
}

updateProduct();
