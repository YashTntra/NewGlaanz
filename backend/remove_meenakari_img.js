const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function removeImages() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Remove both the bad YouTube imageUrl and the detailImages for kun-03
        const r = await Product.updateOne(
            { id: 'kun-03' },
            {
                $unset: { detailImages: '', hoverImageUrl: '' },
            }
        );
        console.log('Update result:', r);
        console.log('Detail image removed from Meenakari Kundan Studs.');

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

removeImages();
