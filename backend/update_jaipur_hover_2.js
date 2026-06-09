const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Jaipur Meenakari Set (neck-04)
        const jaipurResult = await Product.updateOne(
            { id: 'neck-04' },
            {
                $set: {
                    hoverImageUrl: '/image/jaipur-meenakari-set-2.png',
                    detailImages: ['/image/jaipur-meenakari-set-box.png', '/image/jaipur-meenakari-set-2.png', '/image/jaipur-meenakari-set-1.png', '/Videos/jaipur-meenakari-set-video.mp4']
                }
            }
        );
        console.log('Jaipur Meenakari Set Update result:', jaipurResult);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
