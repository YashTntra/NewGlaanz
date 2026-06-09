const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function fixHover() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Remove the stale hoverImageUrl from neck-02
        const r = await Product.updateOne(
            { id: 'neck-02' },
            { $unset: { hoverImageUrl: '' } }
        );
        console.log('Update result:', r);
        console.log('hoverImageUrl removed from Antique Peacock Rani Haar. Hover will now use detailImages[0].');

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

fixHover();
