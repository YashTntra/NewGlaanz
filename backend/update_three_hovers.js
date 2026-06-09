const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update Classic Jhumka Shine (ear-01)
        const jhumkaResult = await Product.updateOne(
            { id: 'ear-01' },
            {
                $set: {
                    hoverImageUrl: '/image/classic-jhumka-shine-1.jpg',
                    detailImages: ['/image/classic-jhumka-shine-3.png', '/image/classic-jhumka-shine-1.jpg', '/Videos/Classic Jhumka Shine video.mp4']
                }
            }
        );
        console.log('Classic Jhumka Shine Update result:', jhumkaResult);

        // Update Antique Temple Bangles (ban-03)
        const banglesResult = await Product.updateOne(
            { id: 'ban-03' },
            {
                $set: {
                    hoverImageUrl: '/image/antique-temple-bangles.jpg'
                }
            }
        );
        console.log('Antique Temple Bangles Update result:', banglesResult);

        // Update Jaipur Meenakari Set (neck-04)
        const jaipurResult = await Product.updateOne(
            { id: 'neck-04' },
            {
                $set: {
                    hoverImageUrl: '/image/jaipur-meenakari-set-1.png',
                    detailImages: ['/image/jaipur-meenakari-set-box.png', '/image/jaipur-meenakari-set-1.png', '/image/jaipur-meenakari-set-2.png', '/Videos/jaipur-meenakari-set-video.mp4']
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
