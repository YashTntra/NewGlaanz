const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateVideo() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update ring-02 detailImages array
        // Replace '/Videos/Sparkling AD Band video.mp4' with the cloudinary link
        const product = await Product.findOne({ id: 'ring-02' });
        if (product && product._doc.detailImages) {
            let doc = product._doc;
            let changed = false;
            for (let i = 0; i < doc.detailImages.length; i++) {
                if (doc.detailImages[i] === '/Videos/Sparkling AD Band video.mp4') {
                    doc.detailImages[i] = 'https://res.cloudinary.com/dhdmipppx/video/upload/v1780925331/Sparkling_AD_Band_video_de0hw6.mp4';
                    changed = true;
                }
            }
            if (changed) {
                await Product.updateOne({ _id: product._id }, { $set: doc });
                console.log('Successfully updated video in DB');
            } else {
                console.log('No replacement needed in DB');
            }
        }
    } catch (err) {
        console.error('Error updating DB:', err);
    } finally {
        process.exit(0);
    }
}

updateVideo();
